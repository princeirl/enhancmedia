import { Avatar, CtaBand, DraftMark, PageHero } from "@/components/ui";
import { page, shared, team } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

const c = page("leadership");

export const metadata = pageMeta({ ...c.seo, path: "/leadership" });

export default function Leadership() {
  const people = team();
  return (
    <>
      <PageHero
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        lead={c.hero.lead}
        art={c.hero.art}
      />
      <section className="bg-white py-9 md:py-28">
        <div className="container-x">
          <ul className="grid gap-y-7 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-16 lg:grid-cols-3">
            {people.map((p, i) => (
              <li key={p.slug} className="reveal group max-sm:flex max-sm:gap-4" style={{ ["--reveal-delay" as string]: `${i * 100}ms` }}>
                <Avatar person={p} className="w-20 shrink-0 self-start sm:w-40" />
                <div className="sm:mt-5">
                  <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                    <h2 className="font-heading text-lg font-semibold text-ink sm:text-2xl">{p.name}</h2>
                    <DraftMark item={p} />
                  </div>
                  <p className="mt-0.5 text-[0.95rem] font-semibold text-gold-ink sm:mt-2">{p.role}</p>
                  {(p.summary || p.bio) && (
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-muted sm:mt-4 sm:text-base">{p.summary ?? p.bio}</p>
                  )}
                  {p.linkedin && (
                    <a
                      href={p.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-block text-[0.95rem] font-semibold text-ink link-draw"
                    >
                      {c.profileLink} <span className="sr-only">— {p.name} {shared.labels.opensInNewTab}</span>
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
