import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import GiftBoxWrapper from "@/components/gift/GiftBoxWrapper";
import AuthIndicator from "@/components/ui/AuthIndicator";
import SiteFooter, { type FooterLink } from "@/components/ui/SiteFooter";
import { OwnerNameProvider } from "@/components/ui/OwnerName";
import { getOwner, getSocialLinks } from "@/lib/page-data";
import { site } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.titles.home,
  description: site.descriptions.home,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    title: site.titles.home,
    description: site.descriptions.home,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: site.titles.home,
    description: site.descriptions.home,
  },
};

const withProtocol = (url: string) => (/^https?:\/\//i.test(url) ? url : "https://" + url);

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // The footer and the search-engine description of the owner come from the dashboard data.
  const owner = await getOwner().catch(() => null);
  const socials = owner ? await getSocialLinks(owner.id).catch(() => []) : [];
  const name = owner?.name || site.name;

  const hasGithub = socials.some(s => /github/i.test(s.platform_name) || /github\.com/i.test(s.url));
  const links: FooterLink[] = [
    ...(site.email ? [{ label: "Email", href: `mailto:${site.email}` }] : []),
    ...(site.calendarUrl ? [{ label: "Book a call", href: site.calendarUrl, external: true }] : []),
    ...socials.map(s => ({ label: s.platform_name, href: withProtocol(s.url), external: true })),
    ...(!hasGithub && site.githubUrl ? [{ label: "GitHub", href: site.githubUrl, external: true }] : []),
    ...(site.resumeUrl ? [{ label: "Résumé", href: site.resumeUrl, external: true }] : []),
    { label: "Contact", href: "/connect" },
  ];

  const sameAs = [...socials.map(s => withProtocol(s.url)), ...(!hasGithub && site.githubUrl ? [site.githubUrl] : [])];
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    url: site.url,
    jobTitle: "AI Automation Specialist & Full-Stack Developer",
    ...(owner?.profile_image_url ? { image: owner.profile_image_url } : {}),
    ...(site.email ? { email: site.email } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };

  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans" style={{ background: 'var(--color-bg)', color: 'var(--color-text-primary)' }}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          // Escaping "<" keeps any text from closing the script tag early.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
        />
        <OwnerNameProvider value={owner?.name || ""}>
          {children}
          <SiteFooter name={name} links={links} />
        </OwnerNameProvider>
        <GiftBoxWrapper />
        <AuthIndicator />
      </body>
    </html>
  );
}
