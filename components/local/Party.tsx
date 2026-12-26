"use client";

import { useEffect, useRef, useState } from "react";
import type { LocalBusiness, LocalText } from "@/lib/content";

// Party packages and an enquiry form. Nothing is saved on the website: the enquiry is written
// for the customer, who sends it from their own WhatsApp to the business.

type Text = LocalText["party"];
const fill = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (m, k: string) => v[k] ?? m);
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const show = (d: Date) => d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
const inDays = (n: number) => { const t = new Date(); return new Date(t.getFullYear(), t.getMonth(), t.getDate() + n); };

/** One made-up enquiry for the owner view of a demo page. */
export function sampleParty(b: LocalBusiness, t: Text) {
  const p = b.party[1] ?? b.party[0];
  return fill(t.message, { business: b.name, package: p.name, price: p.price, occasion: t.occasions[0], date: show(inDays(9)), time: t.times[1], people: p.people, name: "Kavya Singh" });
}

export function Party({ b, t, onDemo, onOwner }: { b: LocalBusiness; t: Text; onDemo: (message: string) => void; onOwner: () => void }) {
  const [pick, setPick] = useState(b.party[0].name);
  const [error, setError] = useState("");
  const [dates, setDates] = useState({ min: "", max: "" });
  const [sent, setSent] = useState("");
  const done = useRef<HTMLDivElement>(null);
  useEffect(() => setDates({ min: iso(inDays(1)), max: iso(inDays(365)) }), []);
  useEffect(() => { if (sent) done.current?.scrollIntoView({ block: "center" }); }, [sent]);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const get = (id: string) => f.elements.namedItem(id) as HTMLInputElement;
    const fail = (id: string, m: string) => { setError(m); get(id).focus(); };
    const date = get("p-date").value;
    const people = Number(get("p-people").value);
    const name = get("p-name").value.trim();
    if (!date || date < iso(inDays(1)) || date > iso(inDays(365))) return fail("p-date", t.errDate);
    if (!Number.isInteger(people) || people < 1 || people > 500) return fail("p-people", t.errPeople);
    if (!name) return fail("p-name", t.errName);
    setError("");
    const p = b.party.find((x) => x.name === pick)!;
    const message = fill(t.message, { business: b.name, package: p.name, price: p.price, occasion: get("p-occasion").value, date: show(new Date(`${date}T00:00`)), time: get("p-time").value, people: String(people), name });
    if (b.demo) { onDemo(message); setSent(message); return; }
    window.location.href = `https://wa.me/${b.whatsapp!.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
  }

  return (
    <section className="lb-band lb-party" id="party">
      <div className="lb-in">
        <h2>{t.heading}</h2>
        <p className="lead">{t.intro}</p>
        {sent ? (
          <div className="lb-ticket" ref={done} role="status">
            <h3>{t.demoDone}</h3>
            <q>{sent}</q>
            <div className="lb-actions"><button type="button" className="solid" onClick={onOwner}>{t.seeOwner}</button><button type="button" onClick={() => setSent("")}>{t.again}</button></div>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <fieldset className="lb-packs">
              <legend>{t.packageLabel}</legend>
              {b.party.map((p) => (
                <label key={p.name}>
                  <input type="radio" name="p-package" checked={pick === p.name} onChange={() => setPick(p.name)} />
                  <span className="top"><b>{p.name}</b><strong>₹{p.price}</strong></span>
                  <span className="who">{fill(t.upTo, { people: p.people })}</span>
                  <ul>{p.includes.map((x) => <li key={x}>{x}</li>)}</ul>
                </label>
              ))}
            </fieldset>
            <div className="lb-ask">
              <div><label htmlFor="p-date">{t.dateLabel}</label><input id="p-date" name="p-date" type="date" min={dates.min} max={dates.max} /></div>
              <div><label htmlFor="p-time">{t.timeLabel}</label><select id="p-time" name="p-time" defaultValue={t.times[1]}>{t.times.map((x) => <option key={x}>{x}</option>)}</select></div>
              <div><label htmlFor="p-people">{t.peopleLabel}</label><input id="p-people" name="p-people" type="number" inputMode="numeric" min={1} max={500} /></div>
              <div><label htmlFor="p-occasion">{t.occasionLabel}</label><select id="p-occasion" name="p-occasion">{t.occasions.map((x) => <option key={x}>{x}</option>)}</select></div>
              <div><label htmlFor="p-name">{t.nameLabel}</label><input id="p-name" name="p-name" autoComplete="name" maxLength={40} /></div>
              <button className="solid">{t.button}</button>
            </div>
            <p className="err" role="alert">{error}</p>
            <p className="lb-note">{t.note}</p>
          </form>
        )}
      </div>
    </section>
  );
}
