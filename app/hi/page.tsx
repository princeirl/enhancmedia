import { HomeView } from "@/components/HomeView";
import { page, team } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

const h = page("hindi");

export const metadata = pageMeta({ ...h.seo, path: "/hi", languages: true, locale: "hi_IN" });

/** The home page in Hindi. Its text is in content/pages/hindi.json. */
export default function HindiHome() {
  const people = team().slice(0, h.leadership.count).map((p) => {
    const t = h.leadership.people.find((x) => x.person === p.slug);
    return t ? { ...p, name: t.name, role: t.role, summary: t.summary } : p;
  });
  return (
    <div lang="hi">
      <HomeView h={h} services={h.services.items} audiences={h.audiences.items} people={people} cta={h.cta} />
    </div>
  );
}
