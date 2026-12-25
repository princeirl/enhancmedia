import { HomeView } from "@/components/HomeView";
import { industries, page, services, team, work } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

const h = page("home");

export const metadata = pageMeta({ ...h.seo, path: "/", languages: true });

export default function Home() {
  return (
    <HomeView
      h={h}
      services={services.map((s) => ({ ...s, includes: s.offerings.map((o) => o.title).join(", ") }))}
      audiences={industries}
      people={team().slice(0, h.leadership.count)}
      work={{ heading: h.work.heading, link: h.work.link, projects: work().slice(0, h.work.count) }}
    />
  );
}
