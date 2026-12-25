import Link from "next/link";
import { CtaBand, PageHero } from "@/components/ui";
import { industries, page } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

const c = page("industries");

export const metadata = pageMeta({ ...c.seo, path: "/industries" });

export default function Industries() {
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
          <ul className="grid gap-px bg-line md:grid-cols-2">
            {industries.map((ind) => (
              <li key={ind.slug} className="reveal bg-white">
                <Link href={`/industries/${ind.slug}`} className="group flex h-full flex-col p-5 transition-colors duration-500 hover:bg-paper md:p-12">
                  <h2 className="font-heading text-2xl md:text-3xl font-semibold tracking-tight text-ink">{ind.title}</h2>
                  <p className="mt-4 max-w-md flex-1 leading-relaxed text-muted">{ind.short}</p>
                  <span className="mt-6 md:mt-10 inline-flex items-center gap-3 text-[0.95rem] font-semibold text-ink">
                    {c.itemLink}
                    <span className="h-px w-5 bg-gold transition-all duration-500 group-hover:w-10" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
            <li className="reveal bg-ink">
              <Link href={c.other.link.href} className="group flex h-full flex-col p-5 text-white md:p-12">
                <span className="eyebrow text-gold">{c.other.eyebrow}</span>
                <h2 className="mt-5 md:mt-8 font-heading text-2xl md:text-3xl font-semibold tracking-tight">{c.other.heading}</h2>
                <p className="mt-4 max-w-md flex-1 leading-relaxed text-mist">{c.other.text}</p>
                <span className="mt-6 md:mt-10 inline-flex items-center gap-3 text-[0.95rem] font-semibold">
                  {c.other.link.label}
                  <span className="h-px w-5 bg-gold transition-all duration-500 group-hover:w-10" aria-hidden />
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
