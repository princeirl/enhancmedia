import Link from "next/link";
import { ArticleCard, ButtonLink, CtaBand, DraftMark, Portrait, ProjectCard, SectionHeading } from "@/components/ui";
import { industries, insights, page, services, team, work } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

const h = page("home");

export const metadata = pageMeta({ ...h.seo, path: "/" });

/** A phone frame around a real screenshot. */
function Phone({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`mx-auto w-full max-w-[290px] rounded-[2.4rem] border border-white/15 bg-[#050505] p-2.5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.75)] ${className}`}>
      <img src={src} alt={alt} width={780} height={1500} className="block h-auto w-full rounded-[1.9rem]" />
    </div>
  );
}

export default function Home() {
  const projects = work().slice(0, h.work.count);
  const articles = insights().slice(0, h.insights.count);
  const people = team();

  return (
    <>
      {/* Opening */}
      <section className="overflow-hidden bg-ink text-white">
        <div className="container-x grid items-center gap-14 pb-16 pt-14 md:pt-20 lg:min-h-[calc(100svh-84px)] lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:py-16">
          <div>
            <h1 className="display text-[2.9rem] sm:text-6xl xl:text-[5.2rem]">
              {h.hero.headline.map((line, i) => (
                <span key={line} className="rise-in block" style={{ ["--d" as string]: `${i * 90}ms` }}>
                  {i === h.hero.headline.length - 1 ? <span className="text-gold">{line}</span> : line}
                </span>
              ))}
            </h1>
            <p className="rise-in mt-8 max-w-xl text-lg leading-relaxed text-[#cfcfcc] md:text-xl" style={{ ["--d" as string]: "220ms" }}>
              {h.hero.text}
            </p>
            <div className="rise-in mt-10 flex flex-col gap-4 sm:flex-row" style={{ ["--d" as string]: "320ms" }}>
              <ButtonLink href={h.hero.primary.href} tone="light">{h.hero.primary.label}</ButtonLink>
              <ButtonLink href={h.hero.secondary.href} tone="light" variant="outline">{h.hero.secondary.label}</ButtonLink>
            </div>
          </div>
          {h.hero.image && (
            <div className="rise-in" style={{ ["--d" as string]: "260ms" }}>
              <Phone src={h.hero.image} alt={h.hero.imageAlt} />
              <p className="mt-5 text-center text-[0.95rem] text-mist">
                {h.hero.imageLink ? <Link href={h.hero.imageLink} className="underline decoration-gold underline-offset-4 hover:text-white">{h.hero.imageNote}</Link> : h.hero.imageNote}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* What we do */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-x">
          <SectionHeading title={h.services.heading} lead={h.services.text} />
          <ul className="mt-12 grid gap-px border border-line bg-line md:mt-16 md:grid-cols-2">
            {services.map((s) => (
              <li key={s.slug} className="reveal bg-white">
                <Link href={`/services/${s.slug}`} className="group flex h-full flex-col p-7 transition-colors duration-300 hover:bg-paper md:p-10">
                  <h3 className="font-heading text-[1.7rem] font-semibold leading-tight text-ink md:text-[2rem]">{s.title}</h3>
                  <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted">{s.short}</p>
                  <p className="mt-5 flex-1 leading-relaxed text-charcoal">{s.offerings.map((o) => o.title).join(", ")}</p>
                  <span className="mt-8 inline-flex items-center gap-3 font-semibold text-ink">
                    {h.services.itemLink}
                    <span className="h-px w-6 bg-gold transition-all duration-500 group-hover:w-12" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* See it working */}
      <section className="bg-gold py-20 text-ink md:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <div>
            <h2 className="display text-[2.1rem] sm:text-5xl lg:text-[3.6rem]">{h.demo.heading}</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed">{h.demo.text}</p>
            <ul className="mt-10 max-w-xl divide-y divide-ink/25 border-y border-ink/25">
              {h.demo.steps.map((s) => (
                <li key={s.title} className="py-5">
                  <p className="font-heading text-xl font-semibold">{s.title}</p>
                  <p className="mt-1 leading-relaxed">{s.text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-10"><ButtonLink href={h.demo.button.href}>{h.demo.button.label}</ButtonLink></div>
          </div>
          {h.demo.image && (
            <div>
              <Phone src={h.demo.image} alt={h.demo.imageAlt} />
              <p className="mt-5 text-center text-[0.95rem]">{h.demo.imageNote}</p>
            </div>
          )}
        </div>
      </section>

      {/* Our work: only genuine, approved projects (placeholders in preview) */}
      {projects.length > 0 && (
        <section className="bg-paper py-20 md:py-28">
          <div className="container-x">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading title={h.work.heading} />
              <ButtonLink href={h.work.link.href} variant="text" className="self-start md:self-auto">{h.work.link.label}</ButtonLink>
            </div>
            <div className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-2">
              {projects.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
            </div>
          </div>
        </section>
      )}

      {/* Who we work with */}
      <section className="bg-paper py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
          <SectionHeading title={h.audiences.heading} lead={h.audiences.text} />
          <ul className="border-t border-ink">
            {industries.map((ind) => (
              <li key={ind.slug} className="border-b border-line">
                <Link href={`/industries/${ind.slug}`} className="group grid items-center gap-x-8 gap-y-1 py-6 sm:grid-cols-[minmax(0,1fr)_auto]">
                  <span>
                    <span className="block font-heading text-2xl font-semibold text-ink">{ind.title}</span>
                    <span className="mt-1.5 block leading-relaxed text-muted">{ind.short}</span>
                  </span>
                  <span className="hidden text-2xl text-gold-ink transition-transform duration-300 group-hover:translate-x-1.5 sm:block" aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why work with us */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-x">
          <SectionHeading title={h.why.heading} />
          <ul className="mt-12 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-12">
            {h.why.points.map((p) => (
              <li key={p.title} className="reveal border-t-2 border-ink pt-6">
                <h3 className="font-heading text-2xl font-semibold leading-snug text-ink">{p.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Articles: only when published (drafts in preview) */}
      {articles.length > 0 && (
        <section className="bg-paper py-20 md:py-28">
          <div className="container-x">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading title={h.insights.heading} />
              <ButtonLink href={h.insights.link.href} variant="text" className="self-start md:self-auto">{h.insights.link.label}</ButtonLink>
            </div>
            <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-3">
              {articles.map((a, i) => <ArticleCard key={a.slug} article={a} index={i} />)}
            </div>
          </div>
        </section>
      )}

      {/* Leadership */}
      <section className="bg-paper py-20 md:py-28">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading title={h.leadership.heading} />
            <ButtonLink href={h.leadership.link.href} variant="text" className="self-start md:self-auto">{h.leadership.link.label}</ButtonLink>
          </div>
          <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {people.map((p) => (
              <li key={p.slug} className="reveal group">
                <Portrait person={p} />
                <h3 className="mt-5 font-heading text-xl font-semibold text-ink">{p.name}</h3>
                <p className="mt-1 font-semibold text-gold-ink">{p.role}</p>
                <DraftMark item={p} />
                {p.summary && <p className="mt-3 leading-relaxed text-muted">{p.summary}</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
