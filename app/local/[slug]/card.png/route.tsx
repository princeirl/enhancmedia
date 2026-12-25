import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getLocalBusiness, localBusinesses } from "@/lib/content";

export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() {
  const list = localBusinesses().map((b) => ({ slug: b.slug }));
  return list.length ? list : [{ slug: "unavailable" }];
}

/** The same colour pairs as app/local/local.css. */
const COLOURS: Record<string, [board: string, deep: string]> = {
  station: ["#ffd01f", "#7b1626"],
  forest: ["#f3e9c6", "#1f5136"],
  coffee: ["#ecc994", "#4a2a18"],
  ocean: ["#bfe3f2", "#0f4569"],
  rose: ["#ffc9d6", "#6d1f4a"],
  ink: ["#e2c07a", "#1a1a1a"],
};

/** The font holds Latin letters only, so text in another script is left out. */
const latin = (s: string | null | undefined) => (s && /^[\u0020-\u024f\u2013-\u2026]+$/.test(s) ? s : "");

/** The picture shown when a business's link is shared on WhatsApp and elsewhere, made once at build time. */
export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const b = getLocalBusiness(slug);
  const [board, deep] = COLOURS[b?.theme ?? ""] ?? COLOURS.station;
  const name = latin(b?.name) || slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  const size = name.length > 26 ? 76 : name.length > 16 ? 100 : 132;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: deep, fontFamily: "Baloo", padding: "50px 70px", textAlign: "center" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", background: board, color: "#1c1410", border: "10px solid #1c1410", borderRadius: 28, padding: "24px 56px", fontSize: size, lineHeight: 1.1, maxWidth: 1060 }}>
          {name}
        </div>
        <div style={{ display: "flex", color: "#ffffff", fontSize: 50, lineHeight: 1.2, marginTop: 40, maxWidth: 1000 }}>{latin(b?.tagline)}</div>
      </div>
    ),
    { width: 1200, height: 630, fonts: [{ name: "Baloo", data: readFileSync(join(process.cwd(), "assets/baloo-2-latin-800.ttf")), weight: 800 }] },
  );
}
