"use client";

import type { LocalText } from "@/lib/content";

type Props = { name: string; slug: string; offer: string | null; rows: string[]; theme: string; url: string; t: LocalText["qr"]; powered: string };

/** A5 table card: white background and little ink, so any print shop will take it. */
export function QrCard({ name, slug, offer, rows, theme, url, t, powered }: Props) {
  const n = rows.length + 8;
  const d = rows.map((r, y) => [...r].map((c, x) => (c === "1" ? `M${x + 4} ${y + 4}h1v1h-1z` : "")).join("")).join("");

  function download() {
    const c = document.createElement("canvas");
    c.width = 1240;
    c.height = 1748;
    const g = c.getContext("2d");
    if (!g) return;
    const accent = getComputedStyle(document.querySelector(".lb-qr")!).getPropertyValue("--print").trim();
    g.fillStyle = "#fff";
    g.fillRect(0, 0, 1240, 1748);
    g.strokeStyle = accent;
    g.lineWidth = 8;
    g.strokeRect(44, 44, 1152, 1660);
    g.textAlign = "center";
    const line = (s: string, y: number, size: number, colour: string) => {
      g.fillStyle = colour;
      do g.font = `800 ${size}px "LB Display", sans-serif`;
      while (g.measureText(s).width > 1060 && --size > 20);
      g.fillText(s, 620, y);
    };
    line(name, 185, 104, "#1c1410");
    line(t.scan, 275, 54, accent);
    const m = Math.floor(1000 / n);
    const o = Math.round((1240 - m * n) / 2);
    g.fillStyle = "#000";
    rows.forEach((r, y) => [...r].forEach((q, x) => q === "1" && g.fillRect(o + (x + 4) * m, 320 + (y + 4) * m, m, m)));
    if (offer) {
      line(offer, 1430, 66, "#1c1410");
      line(t.offer, 1510, 46, accent);
    }
    line(powered, 1650, 34, "#6a5a52");
    c.toBlob((blob) => {
      if (!blob) return;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `${slug}-qr.png`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    });
  }

  return (
    <div className="lb-qr" data-theme={theme}>
      <div className="lb-qr-bar">
        <button type="button" className="solid" onClick={() => window.print()}>{t.print}</button>
        <button type="button" onClick={download}>{t.download}</button>
        <p>{t.help}</p>
      </div>
      <div className="lb-card">
        <h1>{name}</h1>
        <p className="accent">{t.scan}</p>
        <svg viewBox={`0 0 ${n} ${n}`} role="img" aria-label={url} shapeRendering="crispEdges"><path d={d} fill="#000" /></svg>
        {offer && (<><p className="big">{offer}</p><p className="accent">{t.offer}</p></>)}
        <small>{powered}</small>
      </div>
    </div>
  );
}
