import { HomeView } from "@/components/HomeView";
import { JsonLd } from "@/components/ui";
import { industries, page, services, site, siteUrl, team, work } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

const h = page("home");

export const metadata = pageMeta({ ...h.seo, path: "/", languages: true });

export default function Home() {
  return (
    <>
    {/* Tells Google the name to show for this website. */}
    <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: site.name, alternateName: site.otherNames, url: `${siteUrl}/`, publisher: { "@id": `${siteUrl}/#organization` } }} />
    <HomeView
      h={h}
      services={services.map((s) => ({ ...s, includes: s.offerings.map((o) => o.title).join(", ") }))}
      audiences={industries}
      people={team().slice(0, h.leadership.count)}
      work={{ heading: h.work.heading, link: h.work.link, projects: work().slice(0, h.work.count) }}
    />
    </>
  );
}
