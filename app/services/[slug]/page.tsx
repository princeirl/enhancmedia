import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, CtaBand, FaqList, JsonLd, PageHero, ButtonLink, ProjectCard, SectionHeading } from "@/components/ui";
import { fill, getService, industries, page, services, siteUrl, site, workForService } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

type Params = { slug: string };

const c = page("service-detail");

export const dynamicParams = false;
export function generateStaticParams(): Params[] {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMeta({ title: s.seoTitle ?? s.title, description: s.short, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const index = services.findIndex((x) => x.slug === s.slug);
  const next = services[(index + 1) % services.length];
  const related = industries.filter((i) => i.services.includes(s.slug));
  const projects = workForService(s.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: s.title,
              description: s.intro,
              provider: { "@type": "Organization", name: site.name, url: siteUrl },
              areaServed: c.areaServed,
              url: `${siteUrl}/services/${s.slug}`,
            },
            {
              "@type": "FAQPage",
              mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            },
          ],
        }}
      />
      <Breadcrumbs items={[{ href: "/services", label: page("services").hero.eyebrow }, { href: `/services/${s.slug}`, label: s.title }]} />
      <PageHero eyebrow={fill(c.eyebrow, { number: String(index + 1).padStart(2, "0"), title: s.title })} title={s.headline} lead={s.intro} art={index}>
        <div className="flex flex-wrap gap-3 md:gap-4">
          <ButtonLink href={c.primary.href} className="whitespace-nowrap max-md:flex-1 max-md:px-4">{c.primary.label}</ButtonLink>
          {s.demo ? (
            <ButtonLink href={s.demo.href} variant="outline" className="whitespace-nowrap max-md:flex-1 max-md:px-4">{s.demo.label}</ButtonLink>
          ) : (
            <ButtonLink href={c.secondary.href} variant="outline" className="whitespace-nowrap max-md:flex-1 max-md:px-4">{c.secondary.label}</ButtonLink>
          )}
        </div>
      </PageHero>

      {/* Problems we address */}
      <section className="bg-white py-14 md:py-32">
        <div className="container-x grid gap-7 md:gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={c.problems.eyebrow} title={c.problems.heading} />
          </div>
          <ul className="lg:col-span-6 lg:col-start-7">
            {s.problems.map((p, i) => (
              <li key={p} className="reveal flex gap-6 border-b border-line py-4 md:py-6 first:border-t">
                <span className="mt-3 h-px w-5 shrink-0 bg-gold" aria-hidden />
                <span className="text-base md:text-lg leading-relaxed text-charcoal">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What we offer */}
      <section className="bg-ink py-14 text-white md:py-32">
        <div className="container-x">
          <SectionHeading tone="light" eyebrow={c.offerings.eyebrow} title={fill(c.offerings.heading, { title: s.title })} className="max-w-3xl" />
          <ul className="mt-7 md:mt-16 grid border-l border-t border-line-dark sm:grid-cols-2 lg:grid-cols-3">
            {s.offerings.map((o) => (
              <li key={o.title} className="reveal border-b border-r border-line-dark p-5 md:p-9">
                <span className="hidden h-px w-8 bg-gold md:block" aria-hidden />
                <h3 className="md:mt-6 font-heading text-lg md:text-xl font-semibold">{o.title}</h3>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-mist md:mt-3">{o.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Commitments (political communications) */}
      {s.commitments && (
        <section className="border-b border-line bg-paper py-12 md:py-24">
          <div className="container-x grid gap-6 md:gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading eyebrow={c.commitments.eyebrow} title={c.commitments.heading} />
            </div>
            <ul className="grid gap-4 lg:col-span-7 lg:col-start-6">
              {s.commitments.map((c) => (
                <li key={c} className="reveal flex gap-4 border-l-2 border-gold bg-white px-6 py-5 leading-relaxed text-charcoal">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Our process */}
      <section className="bg-white py-14 md:py-32">
        <div className="container-x">
          <SectionHeading eyebrow={c.process.eyebrow} title={c.process.heading} className="max-w-3xl" />
          <ol className="mt-7 md:mt-16 grid gap-6 md:grid-cols-4 md:gap-8">
            {s.process.map((p, i) => (
              <li key={p.title} className="reveal border-t-2 border-ink pt-6" style={{ ["--reveal-delay" as string]: `${i * 100}ms` }}>
                <p className="text-[0.95rem] font-semibold text-gold-ink">{c.process.stepLabel} {String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-heading text-xl md:text-2xl font-semibold text-ink">{p.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Relevant work */}
      {projects.length > 0 && (
        <section className="border-t border-line bg-paper py-14 md:py-32">
          <div className="container-x">
            <SectionHeading eyebrow={c.work.eyebrow} title={c.work.heading} />
            <div className="mt-7 md:mt-14 grid gap-x-8 gap-y-9 md:gap-y-14 md:grid-cols-2">
              {projects.slice(0, 2).map((p, i) => (
                <ProjectCard key={p.slug} project={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      <section className="border-t border-line bg-white py-14 md:py-32">
        <div className="container-x grid gap-7 md:gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={c.faqs.eyebrow} title={c.faqs.heading} />
          </div>
          <div className="reveal lg:col-span-8">
            <FaqList items={s.faqs} />
          </div>
        </div>
      </section>

      {/* Related industries & next service */}
      <section className="border-t border-line bg-paper">
        <div className="container-x grid md:grid-cols-2">
          <div className="border-b border-line py-9 md:py-14 md:border-b-0 md:border-r md:pr-12">
            <p className="eyebrow text-gold-ink">{c.relatedLabel}</p>
            <ul className="mt-6 flex flex-wrap gap-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/industries/${r.slug}`} className="inline-block border border-line bg-white px-4 py-2 text-sm transition-colors hover:border-ink">
                    {r.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Link href={`/services/${next.slug}`} className="group py-9 md:py-14 md:pl-12">
            <p className="eyebrow text-gold-ink">{c.nextLabel}</p>
            <p className="mt-5 flex items-center justify-between gap-6 font-heading text-2xl md:text-3xl font-semibold text-ink">
              {next.title}
              <span className="text-gold transition-transform duration-500 group-hover:translate-x-2" aria-hidden>→</span>
            </p>
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
