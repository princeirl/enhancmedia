import type { LocalBusiness } from "@/lib/content";

/** The opening picture when a business has no cover photo: its name on a sign, with two cups of chai. */
export function Sign({ b }: { b: LocalBusiness }) {
  const size = (s: string, max: number, room: number) => Math.min(max, Math.floor(room / Math.max(1, s.length)));
  const two = !!b.localName;
  const en = b.name.toUpperCase();
  return (
    <svg className="lb-sign" viewBox="0 0 720 460" preserveAspectRatio="xMidYMid slice" role="img" aria-label={[b.name, b.localName].filter(Boolean).join(", ")}>
      <defs>
        <linearGradient id="lb-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f08a4b" /><stop offset="1" stopColor="#ffd9a0" /></linearGradient>
        <linearGradient id="lb-clay" x1="0" x2="1"><stop offset="0" stopColor="#d9793f" /><stop offset="1" stopColor="#a94e22" /></linearGradient>
        <g id="lb-cup">
          <path d="M0 0h64l-9 70q-1 6-7 6H16q-6 0-7-6z" fill="url(#lb-clay)" /><path d="M44 0h20l-9 70q-1 6-7 6h-8z" fill="#8c3c18" opacity=".45" />
          <path d="M4 22h56M6 32h52" stroke="#8c3c18" strokeWidth="2.5" /><ellipse cx="32" cy="0" rx="32" ry="8" fill="#e59058" /><ellipse cx="32" cy="1" rx="26" ry="5.5" fill="#8a4a20" />
          <path d="M22-11q-6-6 0-11t0-10M40-11q-6-6 0-11t0-10" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".75" />
        </g>
      </defs>
      <path fill="url(#lb-sky)" d="M0 0h720v460H0z" /><circle cx="596" cy="120" r="44" fill="#fff0c4" />
      <path d="M0 190q90-46 190-14t210-14 320 12v90H0z" fill="#d9824f" />
      <path className="deep" d="M-10 172h740v136H-10z" /><path fill="#000" opacity=".28" d="M-10 172h740v14H-10zM-10 288h740v20H-10z" /><path className="board" d="M-10 262h740v7H-10z" />
      <path fill="#ffe9b0" d="M14 202h54v42H14zM84 202h54v42H84zM582 202h54v42h-54zM652 202h54v42h-54z" />
      <path fill="#c9b8a8" d="M0 308h720v152H0z" /><path className="board" d="M0 308h720v9H0z" /><path fill="#a99688" d="M0 340h720v120H0z" />
      <path fill="#3a2c26" d="M196 232h14v104h-14zM510 232h14v104h-14z" />
      <rect x="158" y="118" width="404" height="128" rx="8" fill="#1c1410" /><rect className="board" x="164" y="124" width="392" height="116" rx="5" />
      {two && <text x="360" y="176" textAnchor="middle" fontSize={size(b.localName!, 50, 620)}>{b.localName}</text>}
      <text x="360" y={two ? 224 : 198} textAnchor="middle" fontSize={size(en, two ? 40 : 54, 545)}>{en}</text>
      <path d="M250 357h220v10H250z" fill="#5b3a26" /><use href="#lb-cup" x="280" y="283" /><use href="#lb-cup" x="376" y="283" />
    </svg>
  );
}
