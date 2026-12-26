"use client";

import { useEffect, useRef, useState } from "react";
import type { LocalBusiness, LocalText } from "@/lib/content";
import { DemoForm, OwnerView, sampleMembers, type Member } from "./Demo";
import { Party, sampleParty } from "./Party";
import { Sign } from "./Sign";

const digits = (s: string) => s.replace(/\D/g, "");

export function LocalPage({ b, t }: { b: LocalBusiness; t: LocalText }) {
  const [owner, setOwner] = useState(false);
  const [cat, setCat] = useState<string | null>(null);
  const [members, setMembers] = useState<Member[]>([]);
  const [parties, setParties] = useState<string[]>([]);
  const first = useRef(true);

  // Sample dates are relative to today, so they are made in the browser, not at build time.
  useEffect(() => { if (b.demo) setMembers(sampleMembers()); }, [b.demo]);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [owner]);

  const hasClub = b.demo || !!b.offer.formUrl;
  const hasParty = b.party.length > 0 && (b.demo || !!b.whatsapp);
  const foods: Record<string, string> = { veg: t.vegLabel, egg: t.eggLabel, nonveg: t.nonvegLabel };
  const visit = b.address || b.hours || b.phone || b.whatsapp || b.mapUrl;

  return (
    <div className="lb-page" data-theme={b.theme}>
      {b.demo && (
        <div className="lb-top">
          <span>{t.demo.bar}</span>
          <div>
            <button type="button" aria-pressed={!owner} onClick={() => setOwner(false)}>{t.demo.customerTab}</button>
            <button type="button" aria-pressed={owner} onClick={() => setOwner(true)}>{t.demo.ownerTab}</button>
          </div>
        </div>
      )}
      {owner ? (
        <OwnerView business={b.name} members={members} setMembers={setMembers} t={t.demo} party={hasParty ? { heading: t.party.ownerHeading, note: t.party.ownerNote, messages: [...parties, sampleParty(b, t.party)] } : null} />
      ) : (
        <>
          {b.cover ? <img className="lb-cover" src={b.cover} alt={b.name} /> : <Sign b={b} />}
          <section className="lb-intro lb-band">
            <div className="lb-in">
              {b.logo && <img src={b.logo} alt={b.name} className="lb-logo" />}
              <div className="grow">
                {b.cover && <p className="lb-name">{b.name}{b.localName ? ` · ${b.localName}` : ""}</p>}
                <h1>{b.tagline}</h1>
                <p>{b.intro}</p>
              </div>
              {(hasClub || hasParty) && (
                <div className="lb-actions">
                  {hasClub && <a className="btn solid" href="#club">{b.offer.title}</a>}
                  {hasParty && <a className="btn" href="#party">{t.party.introButton}</a>}
                </div>
              )}
            </div>
          </section>

          {b.menu.length > 0 && (
            <section className="lb-band">
              <div className="lb-in">
                <h2>{t.menuHeading}</h2>
                {b.menu.length > 1 && (
                  <div className="lb-cats">
                    {[null, ...b.menu.map((m) => m.name)].map((c) => (
                      <button type="button" key={c ?? ""} aria-pressed={cat === c} onClick={() => setCat(c)}>{c ?? t.allCategories}</button>
                    ))}
                  </div>
                )}
                {b.menu.filter((m) => !cat || m.name === cat).map((m) => (
                  <div key={m.name} className="lb-group">
                    <h3>{m.name}</h3>
                    <div className="lb-menu">
                      {m.items.map((x, i) => (
                        <div className="lb-dish" key={x.name + i} data-off={x.soldOut || undefined}>
                          <i role="img" aria-label={foods[x.food]} data-food={x.food} />
                          <div><b>{x.name}</b>{x.note && <small>{x.note}</small>}{x.soldOut && <small>{t.unavailable}</small>}</div>
                          <strong>₹{x.price}</strong>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
                {b.menuNote && <p className="lb-note">{b.menuNote}</p>}
              </div>
            </section>
          )}

          {hasParty && <Party b={b} t={t.party} onDemo={(m) => setParties([m, ...parties])} onOwner={() => setOwner(true)} />}

          {hasClub && (
            <section className="lb-club lb-band" id="club">
              <div className="lb-in">
                <div>
                  <h2>{t.clubHeading}</h2>
                  <ul>{b.offer.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
                {b.demo ? (
                  <DemoForm business={b.name} members={members} setMembers={setMembers} onOwner={() => setOwner(true)} t={t.demo} button={t.joinButton} />
                ) : (
                  <div className="lb-form">
                    <a className="btn solid wide" href={b.offer.formUrl!} target="_blank" rel="noopener noreferrer">{t.joinButton}</a>
                    <p className="lb-note">{t.joinNote}</p>
                  </div>
                )}
              </div>
            </section>
          )}

          {visit && (
            <section className="lb-band">
              <div className="lb-in">
                <h2>{t.visitHeading}</h2>
                <dl>
                  {b.address && <><dt>{t.addressLabel}</dt><dd>{b.address}</dd></>}
                  {b.hours && <><dt>{t.hoursLabel}</dt><dd>{b.hours}</dd></>}
                </dl>
                <div className="lb-actions">
                  {b.phone && <a className="btn" href={`tel:${b.phone.replace(/[^+\d]/g, "")}`}>{t.callButton}</a>}
                  {b.whatsapp && <a className="btn" href={`https://wa.me/${digits(b.whatsapp)}`} target="_blank" rel="noopener noreferrer">{t.whatsappButton}</a>}
                  {b.mapUrl && <a className="btn" href={b.mapUrl} target="_blank" rel="noopener noreferrer">{t.mapButton}</a>}
                </div>
              </div>
            </section>
          )}

          {b.showClub && t.foodClub.url && (
            <section className="lb-band lb-line">
              <div className="lb-in"><p>{t.foodClub.text}</p><a className="btn" href={t.foodClub.url}>{t.foodClub.label}</a></div>
            </section>
          )}
        </>
      )}
      <footer className="lb-foot"><a href="/services/local-business-growth">{t.poweredBy}</a><a href="/privacy-policy">{t.privacyLabel}</a></footer>
    </div>
  );
}
