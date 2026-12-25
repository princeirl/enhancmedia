import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { QrCard } from "@/components/local/QrCard";
import { getLocalBusiness, localBusinesses, page, siteUrl } from "@/lib/content";

type Params = { slug: string };

export const dynamicParams = false;
export function generateStaticParams(): Params[] {
  const list = localBusinesses().map((b) => ({ slug: b.slug }));
  return list.length ? list : [{ slug: "unavailable" }];
}
export const metadata = { title: "QR card", robots: { index: false } };

export default async function Page({ params }: { params: Promise<Params> }) {
  const b = getLocalBusiness((await params).slug);
  if (!b) notFound();
  const url = `${siteUrl}/local/${b.slug}`;
  const { modules } = QRCode.create(url, { errorCorrectionLevel: "Q" });
  const rows = Array.from({ length: modules.size }, (_, y) =>
    Array.from({ length: modules.size }, (_, x) => (modules.get(y, x) ? "1" : "0")).join(""),
  );
  const club = b.demo || !!b.offer.formUrl;
  return <QrCard name={b.name} slug={b.slug} offer={club ? b.offer.title : null} rows={rows} theme={b.theme} url={url} t={page("local").qr} powered={page("local").poweredBy} />;
}
