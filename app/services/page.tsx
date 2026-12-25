import Link from "next/link";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { page, services, shared } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

const c = page("services");

export const metadata = pageMeta({ ...c.seo, path: "/services" });

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        lead={c.hero.lead}
        art={c.hero.art}
      />

      <section className="bg-white py-12 md:py-28">
        <div className="container-x">
          <ol className="border-t border-ink">
            {services.map((s) => (
              <li key={s.slug} className="reveal border-b border-line">
                <Link href={`/services/${s.slug}`} className="group grid gap-6 py-8 md:grid-cols-12 md:gap-8 md:py-14">
                  <div className="md:col-span-6">
                    <h2 className="font-heading text-2xl font-semibold tracking-tight text-ink transition-transform duration-500 group-hover:translate-x-2 md:text-4xl">
                      {s.title}
                    </h2>
                    <p className="mt-4 max-w-md leading-relaxed text-muted">{s.short}</p>
                  </div>
                  <ul className="hidden content-start md:grid gap-x-6 gap-y-2 text-[0.92rem] text-charcoal sm:grid-cols-2 md:col-span-5">
                    {s.offerings.map((o) => (
                      <li key={o.title} className="flex gap-3">
                        <span className="mt-[0.6em] h-px w-3 shrink-0 bg-gold" aria-hidden />
                        {o.title}
                      </li>
                    ))}
                  </ul>
                  <span className="text-[0.95rem] font-semibold text-ink md:col-span-1 md:text-right">
                    <span className="link-draw">{c.itemLink}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line bg-paper py-14 md:py-32">
        <div className="container-x">
          <SectionHeading eyebrow={c.method.eyebrow} title={c.method.heading} className="max-w-3xl" />
          <ol className="mt-7 md:mt-14 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-5">
            {shared.approach.map((st, i) => (
              <li key={st.title} className="reveal bg-paper py-4 md:p-7">
                <p className="text-[0.7rem] font-semibold tracking-[0.2em] text-gold-ink">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-heading text-lg md:text-xl font-semibold uppercase tracking-[0.04em] text-ink">{st.title}</h3>
                <p className="mt-1.5 text-[0.92rem] leading-relaxed text-muted">{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
