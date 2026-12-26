"use client";

import type { LocalText } from "@/lib/content";

export type Card = { file: string; scan: string; big: string | null; small: string | null; rows: string[]; url: string };
type Props = { name: string; cards: Card[]; theme: string; t: LocalText["qr"]; powered: string };

/** A5 table cards: white background and little ink, so any print shop will take them. */
export function QrCard({ name, cards, theme, t, powered }: Props) {
  const size = (rows: string[]) => rows.length + 8;
  const path = (rows: string[]) => rows.map((r, y) => [...r].map((c, x) => (c === "1" ? `M${x + 4} ${y + 4}h1v1h-1z` : "")).join("")).join("");

  function download({ file, scan, big, small, rows }: Card) {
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
    line(scan, 275, 54, accent);
    const m = Math.floor(1000 / size(rows));
    const o = Math.round((1240 - m * size(rows)) / 2);
    g.fillStyle = "#000";
    rows.forEach((r, y) => [...r].forEach((q, x) => q === "1" && g.fillRect(o + (x + 4) * m, 320 + (y + 4) * m, m, m)));
    if (big) line(big, 1430, 66, "#1c1410");
    if (small) line(small, 1510, 46, accent);
    line(powered, 1650, 34, "#6a5a52");
    c.toBlob((blob) => {
      if (!blob) return;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `${file}.png`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    });
  }

  return (
    <div className="lb-qr" data-theme={theme}>
      <div className="lb-qr-bar">
        <button type="button" className="solid" onClick={() => window.print()}>{t.print}</button>
        <p>{t.help}</p>
      </div>
      {cards.map((c) => (
        <div key={c.file} className="lb-qr-one">
          <button type="button" onClick={() => download(c)}>{t.download}</button>
          <div className="lb-card">
            <h1>{name}</h1>
            <p className="accent">{c.scan}</p>
            <svg viewBox={`0 0 ${size(c.rows)} ${size(c.rows)}`} role="img" aria-label={c.url} shapeRendering="crispEdges"><path d={path(c.rows)} fill="#000" /></svg>
            {c.big && <p className="big">{c.big}</p>}
            {c.small && <p className="accent">{c.small}</p>}
            <small>{powered}</small>
          </div>
        </div>
      ))}
    </div>
  );
}
