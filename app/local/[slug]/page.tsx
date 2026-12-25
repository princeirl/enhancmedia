import { notFound } from "next/navigation";
import { LocalPage } from "@/components/local/LocalPage";
import { getLocalBusiness, isPreview, localBusinesses, page } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

type Params = { slug: string };

export const dynamicParams = false;
export function generateStaticParams(): Params[] {
  const list = localBusinesses().map((b) => ({ slug: b.slug }));
  // A static export needs at least one path; this one renders the "not found" page.
  return list.length ? list : [{ slug: "unavailable" }];
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const b = getLocalBusiness((await params).slug);
  if (!b) return { title: "Not found", robots: { index: false } };
  return {
    ...pageMeta({ title: b.name, description: `${b.tagline}. ${b.intro}`, path: `/local/${b.slug}`, image: `/local/${b.slug}/card.png`, imageAlt: b.name, exactTitle: true }),
    robots: b.showInGoogle && !isPreview ? undefined : { index: false },
  };
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const b = getLocalBusiness((await params).slug);
  if (!b) notFound();
  return <LocalPage b={b} t={page("local")} />;
}
