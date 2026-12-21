import type { Metadata } from "next";
import "@fontsource-variable/noto-sans-jp";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { PROFILE } from "@/data/portfolio";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.CF_PAGES_URL ??
  "https://portfolio.nagata-kzk.workers.dev";

const siteDescription =
  "長田一輝（Kazuki Nagata）のポートフォリオ。千葉工業大学 認知情報科学科2年。KDOTソフトウェアエンジニア・インターンとしてTypeScript / Next.jsを中心に問い合わせAI返信案生成機能やCI・運用改善を担当。チーム開発（CIT LINK）や個人開発（カードゲーム盤面）の実績を掲載しています。";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.nameJa,
  url: siteUrl,
  sameAs: [
    PROFILE.githubUrl,
    PROFILE.githubSubUrl,
    PROFILE.zennUrl,
    PROFILE.xUrl,
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "千葉工業大学",
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${PROFILE.nameJa} (${PROFILE.nameEn}) — Portfolio`,
    template: `%s | ${PROFILE.nameJa} — Portfolio`,
  },
  description: siteDescription,
  openGraph: {
    title: `${PROFILE.nameJa} (${PROFILE.nameEn}) — Portfolio`,
    description: siteDescription,
    type: "website",
    locale: "ja_JP",
    url: siteUrl,
    images: [
      {
        url: "/ogp.png",
        width: 1200,
        height: 630,
        alt: `${PROFILE.nameJa} (${PROFILE.nameEn}) Portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.nameJa} (${PROFILE.nameEn}) — Portfolio`,
    description: siteDescription,
    images: ["/ogp.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="flex min-h-screen flex-col bg-[var(--paper)] text-[var(--ink)] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
