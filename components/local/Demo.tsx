"use client";

import { useEffect, useRef, useState } from "react";
import type { LocalText } from "@/lib/content";

// The sample Birthday Club and owner view, shown only on a page marked "Demo page".
// Everything stays in the visitor's browser and is gone when the page closes.

type Text = LocalText["demo"];
export type Member = { name: string; phone: string; day: number; month: number; code: string; bill: number; isNew?: boolean; noPermission?: boolean };
type Shared = { business: string; members: Member[]; setMembers: (m: Member[]) => void };

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (m, k: string) => (k in v ? String(v[k]) : m));
const today = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };
const addDays = (n: number) => { const t = today(); return new Date(t.getFullYear(), t.getMonth(), t.getDate() + n); };
const show = (d: Date) => `${d.getDate()} ${MONTHS[d.getMonth()]}`;
const rupees = (n: number) => n.toLocaleString("en-IN");
// The same code the real sheet makes: BD and the last four digits of the number.
const codeFor = (phone: string) => `BD${phone.slice(-4)}`;
const firstName = (n: string) => n.split(" ")[0];

export function sampleMembers(): Member[] {
  const rows: [string, string, number, number][] = [
    ["Riya Srivastava", "98XXX X0210", 5, 0], ["Aman Kesarwani", "97XXX X3884", 0, 0],
    ["Neha Tripathi", "99XXX X7145", 74, 0], ["Saif Ahmad", "88XXX X1672", 121, 0],
    ["Pooja Yadav", "70XXX X2539", 33, 0], ["Vikas Gupta", "94XXX X8301", -9, 1480], ["Anjali Mishra", "63XXX X4927", -17, 960],
  ];
  return rows.map(([name, phone, off, bill]) => { const d = addDays(off); return { name, phone, day: d.getDate(), month: d.getMonth(), code: codeFor(phone), bill }; });
}

export function DemoForm({ business, members, setMembers, onOwner, t, button }: Shared & { onOwner: () => void; t: Text; button: string }) {
  const [error, setError] = useState("");
  const [joined, setJoined] = useState<Member | null>(null);
  const ticket = useRef<HTMLDivElement>(null);
  useEffect(() => { if (joined) ticket.current?.scrollIntoView({ block: "center" }); }, [joined]);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const get = (id: string) => f.elements.namedItem(id) as HTMLInputElement;
    const fail = (id: string, m: string) => { setError(m); get(id).focus(); };
    const name = get("name").value.trim();
    const phone = get("phone").value.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
    const day = Number(get("day").value);
    const month = get("month").value === "" ? -1 : Number(get("month").value);
    if (!name) return fail("name", t.errName);
    if (!/^[6-9]\d{9}$/.test(phone)) return fail("phone", t.errPhone);
    if (!day || month < 0 || new Date(2024, month, day).getMonth() !== month) return fail("day", t.errBirthday);
    // Like the real Google Form: one tick is enough to join, both are needed to get messages.
    const ticks = [get("consent").checked, get("adult").checked];
    if (!ticks.includes(true)) return fail("consent", t.errConsent);
    if (members.some((m) => m.phone === phone)) return fail("phone", t.errRepeat);
    const m: Member = { name, phone, day, month, code: codeFor(phone), bill: 0, isNew: true, noPermission: ticks.includes(false) };
    setMembers([...members, m]);
    setError("");
    setJoined(m);
  }

  if (joined)
    return (
      <div className="lb-ticket" ref={ticket} role="status">
        <h3>{fill(t.joined, { name: firstName(joined.name) })}</h3>
        <p>{joined.noPermission ? t.noPermissionNote : t.codeNote}</p>
        <div className="lb-actions"><button type="button" className="solid" onClick={onOwner}>{t.seeOwner}</button><button type="button" onClick={() => setJoined(null)}>{t.another}</button></div>
      </div>
    );
  return (
    <form className="lb-form" onSubmit={submit} noValidate>
      <label htmlFor="lb-name">{t.nameLabel}</label><input id="lb-name" name="name" autoComplete="name" maxLength={40} />
      <label htmlFor="lb-phone">{t.phoneLabel}</label><input id="lb-phone" name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder={t.phoneHint} maxLength={16} />
      <label htmlFor="lb-day">{t.birthdayLabel}</label>
      <div className="two">
        <select id="lb-day" name="day" aria-label={t.dayLabel} defaultValue=""><option value="">{t.dayLabel}</option>{Array.from({ length: 31 }, (_, i) => <option key={i}>{i + 1}</option>)}</select>
        <select name="month" aria-label={t.monthLabel} defaultValue=""><option value="">{t.monthLabel}</option>{MONTHS.map((m, i) => <option key={m} value={i}>{m}</option>)}</select>
      </div>
      <label className="ok"><input type="checkbox" name="consent" /><span>{fill(t.consent, { business })}</span></label>
      <label className="ok"><input type="checkbox" name="adult" /><span>{t.adult}</span></label>
      <p className="err" role="alert">{error}</p>
      <button className="solid wide">{button}</button>
      <p className="lb-note">{t.formNote}</p>
    </form>
  );
}

function plan(m: Member, business: string, t: Text): { why: string; text: string } | null {
  const now = today();
  let next = new Date(now.getFullYear(), m.month, m.day);
  if (next < now) next = new Date(now.getFullYear() + 1, m.month, m.day);
  const gap = Math.round((next.getTime() - now.getTime()) / 864e5);
  const v = { name: firstName(m.name), business, code: m.code, date: show(next) };
  if (gap === 0) return { why: t.whyToday, text: fill(t.msgToday, v) };
  if (m.isNew) return { why: gap > 7 ? fill(t.whyNew, { date: show(addDays(gap - 7)) }) : fill(t.whySoon, { days: gap }), text: fill(t.msgSoon, v) };
  if (gap <= 7) return { why: fill(t.whySoon, { days: gap }), text: fill(t.msgSoon, v) };
  return null;
}

export function OwnerView({ business, members, setMembers, t, party }: Shared & { t: Text; party: { heading: string; note: string; messages: string[] } | null }) {
  const [sent, setSent] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState<Record<string, string>>({});
  const [note, setNote] = useState(t.redeemHint);
  const due = members.flatMap((m) => { const p = m.bill || m.noPermission ? null : plan(m, business, t); return p ? [{ m, p }] : []; });
  due.sort((a, b) => Number(!!b.m.isNew) - Number(!!a.m.isNew));
  const used = members.filter((m) => m.bill);
  // Sample results for the two monthly offers.
  const offers = [{ text: t.offer1, code: t.offer1Code, used: 3, sale: 1140 }, { text: t.offer2, code: t.offer2Code, used: 2, sale: 1080 }];
  const figures: [string | number, string][] = [
    [members.length, t.figMembers], [due.filter((d) => !sent[d.m.code]).length, t.figPending], [used.length + offers.reduce((s, o) => s + o.used, 0), t.figUsed], [`₹${rupees(used.reduce((s, m) => s + m.bill, 0) + offers.reduce((s, o) => s + o.sale, 0))}`, t.figSales],
  ];

  async function copy(code: string, text: string) {
    let label = t.copied;
    try { await navigator.clipboard.writeText(text); } catch { label = t.copyFailed; }
    setCopied({ ...copied, [code]: label });
  }
  function redeem(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const get = (id: string) => (f.elements.namedItem(id) as HTMLInputElement).value;
    let code = get("code").toUpperCase().replace(/\s/g, "");
    if (/^\d{4}$/.test(code)) code = `BD${code}`;
    const m = members.find((x) => x.code === code && !x.noPermission);
    const bill = Math.round(Number(get("bill").replace(/[^\d.]/g, "")));
    if (!m) return setNote(t.badCode);
    if (m.bill) return setNote(t.usedCode);
    if (!(bill > 0)) return setNote(t.badBill);
    setMembers(members.map((x) => (x === m ? { ...x, bill } : x)));
    f.reset();
    setNote(fill(t.redeemed, { name: m.name, bill: rupees(bill) }));
  }

  return (
    <>
      <section className="lb-band lb-deep"><div className="lb-in"><h1>{t.ownerHeading}</h1><p>{show(today())} {today().getFullYear()}, {business}</p><p>{t.sheetNote}</p>
        <div className="lb-figs">{figures.map(([n, l]) => <div key={l}><b>{n}</b>{l}</div>)}</div></div></section>
      <section className="lb-band"><div className="lb-in"><h2>{t.messagesHeading}</h2><p className="lb-note">{t.messagesNote}</p>
        <div className="lb-msgs">{due.map(({ m, p }) => (
          <article key={m.code} data-new={m.isNew || undefined}>
            <h3>{m.name}</h3><span className="lb-note">{p.why}</span><q>{p.text}</q>
            <div className="lb-actions">
              {m.isNew && <a className="btn solid" target="_blank" rel="noopener noreferrer" href={`https://wa.me/91${m.phone}?text=${encodeURIComponent(p.text)}`}>{t.openWhatsapp}</a>}
              <button type="button" onClick={() => copy(m.code, p.text)}>{copied[m.code] ?? t.copy}</button>
              <button type="button" aria-pressed={!!sent[m.code]} onClick={() => setSent({ ...sent, [m.code]: !sent[m.code] })}>{sent[m.code] ? `${t.sent} ✓` : t.notSent}</button>
            </div>
          </article>))}</div></div></section>
      {party && (
        <section className="lb-band lb-line"><div className="lb-in"><h2>{party.heading}</h2><p className="lb-note">{party.note}</p>
          <div className="lb-msgs">{party.messages.map((m, i) => <article key={party.messages.length - i} data-new={i < party.messages.length - 1 || undefined}><q>{m}</q></article>)}</div></div></section>
      )}
      <section className="lb-band lb-intro"><div className="lb-in block"><h2>{t.redeemHeading}</h2>
        <form className="lb-redeem" onSubmit={redeem} noValidate>
          <div><label htmlFor="lb-code">{t.codeLabel}</label><input id="lb-code" name="code" autoComplete="off" /></div>
          <div><label htmlFor="lb-bill">{t.billLabel}</label><input id="lb-bill" name="bill" inputMode="numeric" /></div>
          <button className="solid">{t.redeemButton}</button>
        </form><p role="status"><b>{note}</b></p></div></section>
      <section className="lb-band"><div className="lb-in"><h2>{t.offersHeading}</h2><p className="lb-note">{t.offersNote}</p>
        <table><thead><tr><th>{t.colOffer}</th><th>{t.colCode}</th><th>{t.colUsed}</th><th>{t.colSale}</th></tr></thead>
          <tbody>{offers.map((o) => (
            <tr key={o.code}><td data-l={t.colOffer}><b>{o.text}</b></td><td data-l={t.colCode}>{o.code}</td><td data-l={t.colUsed}>{o.used}</td><td data-l={t.colSale}>₹{rupees(o.sale)}</td></tr>))}</tbody></table></div></section>
      <section className="lb-band"><div className="lb-in"><h2>{t.listHeading}</h2>
        <table><thead><tr><th>{t.colName}</th><th>{t.colPhone}</th><th>{t.colBirthday}</th><th>{t.colCode}</th></tr></thead>
          <tbody>{[...members].reverse().map((m) => (
            <tr key={m.code}><td data-l={t.colName}><b>{m.name}</b></td><td data-l={t.colPhone}>{m.phone}</td><td data-l={t.colBirthday}>{m.day} {MONTHS[m.month]}</td>
              <td data-l={t.colCode}>{m.noPermission ? t.noPermission : m.code}{m.bill ? ` (₹${rupees(m.bill)})` : ""}</td></tr>))}</tbody></table></div></section>
    </>
  );
}
