import Link from "next/link";
import { ArrowUpRight, BookOpen, Github, Instagram, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const BUILD_UPDATED_DATE = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Tokyo",
}).format(new Date());

export default function Footer() {
  return (
    <footer className="mt-14 border-t-2 border-[#0e0e0e] bg-[#0e0e0e] text-[#f7f6f2] md:mt-20">
      <div className="container py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#a7aab3]">
              PORTFOLIO — {PROFILE.nameJa}
            </p>
            <Link
              href="/"
              className="font-display mt-3 block text-3xl font-bold uppercase tracking-[-0.03em] text-[#f7f6f2] transition-opacity hover:opacity-80 sm:text-4xl"
            >
              {PROFILE.nameEn}
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#c2c5cc]">
              {PROFILE.role} / {PROFILE.universityShort}
            </p>
          </div>

          <div className="md:col-span-6 md:flex md:flex-col md:items-end">
            <nav
              aria-label="フッターナビゲーション"
              className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-[#e0e2e6]"
            >
              <Link
                href="/works"
                className="inline-flex min-h-[44px] items-center px-1 transition-colors hover:text-white"
              >
                Works
              </Link>
              <Link
                href="/about"
                className="inline-flex min-h-[44px] items-center px-1 transition-colors hover:text-white"
              >
                About
              </Link>
              <Link
                href="/skills"
                className="inline-flex min-h-[44px] items-center px-1 transition-colors hover:text-white"
              >
                Skills
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center px-1 transition-colors hover:text-white"
              >
                Contact
              </Link>
            </nav>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs uppercase tracking-[0.12em] text-[#c2c5cc]">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-[44px] items-center gap-1.5 px-1 transition-colors hover:text-white"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Mail</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 px-1 transition-colors hover:text-white"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={PROFILE.zennUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 px-1 transition-colors hover:text-white"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Zenn</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={PROFILE.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 px-1 transition-colors hover:text-white"
              >
                <span>X</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 px-1 transition-colors hover:text-white"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>Instagram</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-6 font-mono-label text-[11px] uppercase tracking-[0.14em] text-[#a7aab3] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {PROFILE.nameEn}. ALL RIGHTS RESERVED.</p>
          <p>LAST UPDATED: {BUILD_UPDATED_DATE} · NEXT.JS &amp; TYPESCRIPT</p>
        </div>
      </div>
    </footer>
  );
}
