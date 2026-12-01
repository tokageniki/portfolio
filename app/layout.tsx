import type { Metadata } from "next";
import { JetBrains_Mono, Noto_Sans_JP, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Background from "./components/Background";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { PROFILE } from "@/data/portfolio";

const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-sans-jp",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${PROFILE.nameJa} (${PROFILE.nameEn}) — Portfolio`,
    template: `%s | ${PROFILE.nameJa} — Portfolio`,
  },
  description: PROFILE.role,
  openGraph: {
    title: `${PROFILE.nameJa} (${PROFILE.nameEn}) — Portfolio`,
    description: PROFILE.subTagline,
    type: "website",
    locale: "ja_JP",
    images: [
      {
        url: "/bg-hero.jpg",
        alt: `${PROFILE.nameEn} Portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.nameJa} — Portfolio`,
    description: PROFILE.subTagline,
    images: ["/bg-hero.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${notoSansJp.variable} ${plusJakartaSans.variable} ${jetBrainsMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--foreground)] antialiased">
        <Background />
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
