import Link from "next/link";
import { ButtonLink, CtaBand, DraftMark, PageHero, PlaceholderTag, Portrait, SectionHeading } from "@/components/ui";
import { fill, isPreview, page, services, site, team } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

const c = page("about");

export const metadata = pageMeta({ ...c.seo, path: "/about" });

export default function About() {
  const founder = team().find((p) => p.slug === c.founder.person);
  return (
    <>
      <PageHero
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        lead={c.hero.lead}
        art={c.hero.art}
      />

      <section className="bg-white py-14 md:py-32">
        <div className="container-x grid gap-7 md:gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={c.whoWeAre.eyebrow} title={c.whoWeAre.heading} />
          </div>
          <div className="space-y-4 md:space-y-6 text-base md:text-lg leading-relaxed text-muted lg:col-span-6 lg:col-start-7">
            {c.whoWeAre.paragraphs.map((para, i) => (
              <p key={i} className="reveal">{para}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper py-14 md:py-32">
        <div className="container-x"><div className="grid gap-px bg-line md:grid-cols-3">
          {c.pillars.map((p, i) => (
            <div key={p.label} className="reveal bg-paper py-4 md:p-10" style={{ ["--reveal-delay" as string]: `${i * 100}ms` }}>
              <p className="eyebrow text-gold-ink">{p.label}</p>
              <p className="mt-2 md:mt-6 font-heading text-lg font-medium leading-snug text-ink md:text-2xl">{p.text}</p>
            </div>
          ))}
        </div></div>
      </section>

      <section className="bg-ink py-14 text-white md:py-32">
        <div className="container-x">
          <SectionHeading tone="light" eyebrow={c.difference.eyebrow} title={c.difference.heading} className="max-w-3xl" />
          <ul className="mt-7 md:mt-16 grid gap-x-10 gap-y-6 md:gap-y-12 md:grid-cols-2">
            {c.difference.items.map((d, i) => (
              <li key={d.title} className="reveal border-t border-line-dark pt-6">
                <h3 className="font-heading text-xl md:text-2xl font-semibold">{d.title}</h3>
                <p className="mt-3 max-w-lg leading-relaxed text-mist">{d.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-14 md:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading eyebrow={c.expertise.eyebrow} title={c.expertise.heading} className="max-w-2xl" />
            <div className="reveal"><ButtonLink href={c.expertise.link.href} variant="text">{c.expertise.link.label}</ButtonLink></div>
          </div>
          <ul className="mt-7 md:mt-14 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <li key={s.slug} className="reveal border-b border-line sm:odd:border-r lg:border-r lg:[&:nth-child(4n)]:border-r-0">
                <Link href={`/services/${s.slug}`} className="group block py-3.5 transition-colors md:p-6 hover:bg-paper">
                  <span className="font-heading text-base md:text-lg font-semibold text-ink">{s.title}</span>
                  <span className="mt-2 block text-[0.95rem] font-semibold text-gold-ink">
                    {c.expertise.itemLink}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {founder && (
        <section className="border-t border-line bg-paper py-14 md:py-32">
          <div className="container-x grid items-center gap-7 md:gap-14 md:grid-cols-12">
            <div className="reveal group md:col-span-5">
              <Portrait person={founder} className="max-md:!aspect-square" />
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <p className="eyebrow reveal text-gold-ink">{c.founder.eyebrow}</p>
              <h2 className="display reveal mt-6 text-[1.75rem] text-ink md:text-5xl">{founder.name}</h2>
              {founder.role !== c.founder.eyebrow && (
                <p className="reveal mt-3 text-[0.95rem] font-semibold text-gold-ink">{founder.role}</p>
              )}
              {founder.bio ? (
                <p className="reveal mt-5 md:mt-8 text-base md:text-lg leading-relaxed text-muted">{founder.bio}</p>
              ) : (
                <p className="reveal mt-5 md:mt-8 text-base md:text-lg leading-relaxed text-muted">
                  {fill(c.founder.fallbackBio, { site: site.name, name: founder.name, role: founder.role })}
                </p>
              )}
              {isPreview && !founder.bio && (
                <div className="mt-6"><PlaceholderTag>Founder biography pending</PlaceholderTag></div>
              )}
              <DraftMark item={founder} />
              <div className="reveal mt-6 md:mt-10"><ButtonLink href={c.founder.link.href} variant="text">{c.founder.link.label}</ButtonLink></div>
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
