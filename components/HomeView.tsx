import Link from "next/link";
import { SlideRow } from "@/components/SlideRow";
import { Avatar, ButtonLink, CtaBand, DraftMark, ProjectCard, SectionHeading } from "@/components/ui";
import type { Link as LinkText, page, Person, Project } from "@/lib/content";

type Home = ReturnType<typeof page<"home">>;
type Tile = { slug: string; title: string; short: string; includes?: string };
type Props = {
  h: Pick<Home, "hero" | "demo" | "why" | "leadership"> & { services: { heading: string; text: string; itemLink: string }; audiences: { heading: string; text: string } };
  services: Tile[];
  audiences: Tile[];
  people: Person[];
  work?: { heading: string; link: LinkText; projects: Project[] };
  cta?: { title: string; text: string; primary: LinkText };
};

/** A phone frame around a real screenshot. */
function Phone({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`mx-auto w-full max-w-[250px] rounded-[2.1rem] border lg:max-w-[290px] lg:rounded-[2.4rem] border-white/15 bg-[#050505] p-2 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.75)] ${className}`}>
      <img src={src} alt={alt} width={780} height={1500} className="block h-auto w-full rounded-[1.65rem] lg:rounded-[1.9rem]" />
    </div>
  );
}

/** The home page, in whichever language its text is given. */
export function HomeView({ h, services, audiences, people, work, cta }: Props) {
  return (
    <>
      {/* Opening */}
      <section className="overflow-hidden bg-ink text-white">
        <div className={`container-x grid items-center gap-9 pt-9 md:gap-14 md:pt-20 lg:min-h-[min(calc(100svh-84px),820px)] lg:py-16 ${h.hero.image ? "pb-0 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]" : "pb-14 md:pb-24"}`}>
          <div>
            <h1 className="display text-[clamp(2rem,10.6vw,2.9rem)] sm:text-6xl xl:text-[5.2rem]">
              {h.hero.headline.map((line, i) => (
                <span key={line} className="rise-in block" style={{ ["--d" as string]: `${i * 90}ms` }}>
                  {i === h.hero.headline.length - 1 ? <span className="text-gold">{line}</span> : line}
                </span>
              ))}
            </h1>
            <p className="rise-in mt-4 max-w-xl text-base leading-relaxed text-[#cfcfcc] md:mt-8 md:text-xl" style={{ ["--d" as string]: "220ms" }}>
              {h.hero.text}
            </p>
            <div className="rise-in mt-6 flex flex-wrap gap-3 md:mt-10 md:gap-4" style={{ ["--d" as string]: "320ms" }}>
              <ButtonLink href={h.hero.primary.href} tone="light" className="whitespace-nowrap max-md:flex-1 max-md:px-4">{h.hero.primary.label}</ButtonLink>
              <ButtonLink href={h.hero.secondary.href} tone="light" variant="outline" className="whitespace-nowrap max-md:flex-1 max-md:px-4">{h.hero.secondary.label}</ButtonLink>
            </div>
          </div>
          {h.hero.image && (
            <div className="rise-in flex flex-col-reverse gap-5 lg:block" style={{ ["--d" as string]: "260ms" }}>
              {/* On a phone screen only the top of the picture shows, rising from the edge of the section. */}
              <div className="max-h-[300px] overflow-hidden lg:max-h-none lg:overflow-visible"><Phone src={h.hero.image} alt={h.hero.imageAlt} /></div>
              <p className="text-center text-[0.95rem] text-mist lg:mt-5">
                {h.hero.imageLink ? <Link href={h.hero.imageLink} className="underline decoration-gold underline-offset-4 hover:text-white">{h.hero.imageNote}</Link> : h.hero.imageNote}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* What we do */}
      <section id="services" className="scroll-mt-20 bg-white py-12 md:py-28">
        <div className="container-x">
          <SectionHeading title={h.services.heading} lead={h.services.text} />
          <ul className="mt-6 grid gap-px border border-line bg-line md:mt-16 md:grid-cols-2">
            {services.map((s) => (
              <li key={s.slug} className="reveal bg-white">
                <Link href={`/services/${s.slug}`} className="group flex h-full flex-col p-5 transition-colors duration-300 hover:bg-paper md:p-10">
                  <h3 className="font-heading text-[1.3rem] font-semibold leading-tight text-ink md:text-[2rem]">{s.title}</h3>
                  <p className="mt-2 max-w-lg leading-relaxed text-muted md:mt-4 md:text-lg">{s.short}</p>
                  <p className="mt-5 hidden flex-1 leading-relaxed text-charcoal md:block">{s.includes}</p>
                  <span className="mt-3 inline-flex items-center gap-3 text-[0.95rem] font-semibold md:mt-8 md:text-base text-ink">
                    {h.services.itemLink}
                    <span className="h-px w-6 bg-gold transition-all duration-500 group-hover:w-12" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* See it working: switched on or off in the admin panel */}
      {h.demo.show && <section className="bg-gold py-20 text-ink md:py-28">
        <div className="container-x grid items-center gap-9 lg:gap-14 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <div>
            <h2 className="display text-[1.8rem] sm:text-5xl lg:text-[3.6rem]">{h.demo.heading}</h2>
            <p className="mt-3 max-w-xl leading-relaxed md:mt-6 md:text-lg">{h.demo.text}</p>
            <ul className="mt-5 max-w-xl divide-y md:mt-10 divide-ink/25 border-y border-ink/25">
              {h.demo.steps.map((s) => (
                <li key={s.title} className="py-3.5 md:py-5">
                  <p className="font-heading text-lg font-semibold md:text-xl">{s.title}</p>
                  <p className="mt-0.5 text-[0.95rem] leading-relaxed md:mt-1 md:text-base">{s.text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-6 md:mt-10"><ButtonLink href={h.demo.button.href}>{h.demo.button.label}</ButtonLink></div>
          </div>
          {h.demo.image && (
            <div>
              <div className="max-h-[340px] overflow-hidden rounded-b-3xl lg:max-h-none lg:overflow-visible"><Phone src={h.demo.image} alt={h.demo.imageAlt} /></div>
              <p className="mt-3 text-center lg:mt-5 text-[0.95rem]">{h.demo.imageNote}</p>
            </div>
          )}
        </div>
      </section>}

      {/* Our work: only genuine, approved projects (placeholders in preview) */}
      {!!work?.projects.length && (
        <section className="bg-paper py-12 md:py-28">
          <div className="container-x">
            <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end md:gap-6">
              <SectionHeading title={work.heading} />
              <ButtonLink href={work.link.href} variant="text" className="shrink-0 self-start md:self-auto">{work.link.label}</ButtonLink>
            </div>
            <div className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-2">
              {work.projects.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
            </div>
          </div>
        </section>
      )}

      {/* Who we work with */}
      <section className="bg-paper py-12 md:py-28">
        <div className="container-x grid gap-6 md:gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
          <SectionHeading title={h.audiences.heading} lead={h.audiences.text} />
          <ul className="border-t border-ink">
            {audiences.map((ind) => (
              <li key={ind.slug} className="border-b border-line">
                <Link href={`/industries/${ind.slug}`} className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 py-3.5 md:gap-x-8 md:py-6 sm:grid-cols-[minmax(0,1fr)_auto]">
                  <span>
                    <span className="block font-heading text-lg font-semibold text-ink md:text-2xl">{ind.title}</span>
                    <span className="mt-0.5 block text-[0.95rem] leading-snug text-muted md:mt-1.5 md:text-base md:leading-relaxed">{ind.short}</span>
                  </span>
                  <span className="text-xl text-gold-ink transition-transform duration-300 group-hover:translate-x-1.5 md:text-2xl" aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why work with us */}
      <section className="bg-white py-12 md:py-28">
        <div className="container-x">
          <SectionHeading title={h.why.heading} />
          <ul className="mt-6 grid gap-5 md:mt-16 md:grid-cols-3 md:gap-12">
            {h.why.points.map((p) => (
              <li key={p.title} className="reveal border-t border-ink pt-4 md:border-t-2 md:pt-6">
                <h3 className="font-heading text-lg font-semibold leading-snug md:text-2xl text-ink">{p.title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted md:mt-3 md:text-lg">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-paper py-12 md:py-28">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end md:gap-6">
            <SectionHeading title={h.leadership.heading} />
            <ButtonLink href={h.leadership.link.href} variant="text" className="shrink-0 self-start md:self-auto">{h.leadership.link.label}</ButtonLink>
          </div>
          <SlideRow previous={h.leadership.previous} next={h.leadership.next} label={h.leadership.heading}>
            {people.map((p) => (
              <li key={p.slug} className="w-[calc((100%-1.75rem)/3)] shrink-0 snap-start sm:w-[calc((100%-4rem)/3)]">
                <Link href={h.leadership.link.href} className="block" draggable={false}>
                  <Avatar person={p} className="w-20 sm:w-36" />
                  <h3 className="mt-3 font-heading text-base font-semibold leading-snug text-ink sm:mt-5 sm:text-xl">{p.name}</h3>
                  <p className="mt-1 text-[0.8rem] font-semibold leading-snug text-gold-ink sm:text-base">{p.role}</p>
                </Link>
                <DraftMark item={p} />
                {p.summary && <p className="mt-3 hidden max-w-sm leading-relaxed text-muted md:block">{p.summary}</p>}
              </li>
            ))}
          </SlideRow>
        </div>
      </section>

      <CtaBand {...cta} />
    </>
  );
}
