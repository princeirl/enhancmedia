import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { QrCard, type Card } from "@/components/local/QrCard";
import { getLocalBusiness, localBusinesses, page, siteUrl } from "@/lib/content";

type Params = { slug: string };

export const dynamicParams = false;
export function generateStaticParams(): Params[] {
  const list = localBusinesses().map((b) => ({ slug: b.slug }));
  return list.length ? list : [{ slug: "unavailable" }];
}
export const metadata = { title: "QR card", robots: { index: false } };

export default async function Page({ params }: { params: Promise<Params> }) {
  const b = getLocalBusiness((await params).slug);
  if (!b) notFound();
  const t = page("local").qr;
  const base = `${siteUrl}/local/${b.slug}`;
  const make = (url: string) => {
    const { modules } = QRCode.create(url, { errorCorrectionLevel: "Q" });
    return { url, rows: Array.from({ length: modules.size }, (_, y) => Array.from({ length: modules.size }, (_, x) => (modules.get(y, x) ? "1" : "0")).join("")) };
  };
  const club = b.demo || !!b.offer.formUrl;
  const cards: Card[] = [{ file: `${b.slug}-qr`, scan: t.scan, big: club ? b.offer.title : null, small: club ? t.offer : null, ...make(base) }];
  if (b.party.length && (b.demo || b.whatsapp))
    cards.push({ file: `${b.slug}-party-qr`, scan: t.party, big: t.partyFrom.replace("{price}", b.party[0].price), small: null, ...make(`${base}#party`) });
  return <QrCard name={b.name} cards={cards} theme={b.theme} t={t} powered={page("local").poweredBy} />;
}
