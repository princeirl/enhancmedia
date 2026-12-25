import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HideOnLocal } from "@/components/local/HideOnLocal";
import { Logo } from "@/components/Logo";
import { RevealObserver } from "@/components/RevealObserver";
import { JsonLd, PreviewBanner } from "@/components/ui";
import { industries, navigation, services, shared, site, siteUrl, whatsappUrl } from "@/lib/content";

// Fonts are downloaded at build time and served from our own origin.
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${site.name} | ${site.tagline}`,
  description: site.description,
  applicationName: site.name,
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#111111",
  width: "device-width",
  initialScale: 1,
};

// Menu items come from content/navigation.json; "auto" fills a menu with every service or industry.
const nav = navigation.header.items.map((item) => ({
  href: item.href,
  label: item.label,
  allLabel: item.allLabel ?? undefined,
  children:
    item.auto === "services"
      ? services.map((s) => ({ href: `/services/${s.slug}`, label: s.title }))
      : item.auto === "industries"
        ? industries.map((s) => ({ href: `/industries/${s.slug}`, label: s.title }))
        : item.children.length
          ? item.children
          : undefined,
}));
const h = navigation.header;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks that JS is running, so scroll-reveal may hide content until it is in view. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": `${siteUrl}/#organization`,
            name: site.name,
            alternateName: site.otherNames,
            ...(site.brand.logoOnLight ? { logo: `${siteUrl}${site.brand.logoOnLight}` } : {}),
            url: siteUrl,
            description: site.description,
            slogan: site.tagline,
            founder: { "@type": "Person", name: site.founder },
            ...(site.contact.city ? { address: { "@type": "PostalAddress", addressLocality: site.contact.city.split(",")[0], addressCountry: "IN" } } : {}),
            ...(site.contact.email ? { email: site.contact.email } : {}),
            ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
            ...(site.social.length ? { sameAs: site.social.map((s) => s.url) } : {}),
          }}
        />
        <PreviewBanner />
        <HideOnLocal><Header
          nav={nav}
          logo={<Logo />}
          text={{ cta: h.cta, mobileButtons: h.mobileButtons, openMenu: h.openMenu, closeMenu: h.closeMenu, skip: shared.labels.skipToContent, homeLabel: `${site.name} — ${shared.labels.home.toLowerCase()}`, hindi: h.hindi, english: h.english }}
        /></HideOnLocal>
        <main id="main">{children}</main>
        <HideOnLocal>
          <Footer />
        </HideOnLocal>
        <HideOnLocal also="/contact">
          {whatsappUrl && (
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label={h.whatsapp} className="fixed bottom-4 right-4 z-30 flex h-[52px] min-w-[52px] items-center justify-center gap-2.5 rounded-full border-2 border-white bg-[#157347] sm:px-5 font-semibold text-white shadow-[0_6px_20px_rgba(0,0,0,0.3)] lg:hidden">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden><path d="M4 4h16v12H10l-5 4v-4H4z" /></svg>
              <span className="hidden sm:inline">{h.whatsapp}</span>
            </a>
          )}
        </HideOnLocal>
        <RevealObserver />
      </body>
    </html>
  );
}
