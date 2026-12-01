import Link from "next/link";
import { ArrowUpRight, Github, Instagram, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="mt-24 border-t-2 border-[#0e0e0e] bg-[#0e0e0e] text-[#f7f6f2]">
      <div className="container py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#9b9ea6]">
              PORTFOLIO — {PROFILE.nameJa}
            </p>
            <Link
              href="/"
              className="font-display mt-3 block text-3xl font-bold uppercase tracking-[-0.03em] text-[#f7f6f2] transition-opacity hover:opacity-80 sm:text-4xl"
            >
              {PROFILE.nameEn}
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#b2b5bc]">
              {PROFILE.role} / {PROFILE.universityShort}
            </p>
          </div>

          <div className="md:col-span-5 md:flex md:flex-col md:items-end">
            <nav
              aria-label="フッターナビゲーション"
              className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#d4d6db]"
            >
              <Link href="/works" className="transition-colors hover:text-white">
                Works
              </Link>
              <Link href="/about" className="transition-colors hover:text-white">
                About
              </Link>
              <Link href="/skills" className="transition-colors hover:text-white">
                Skills
              </Link>
              <Link href="/contact" className="transition-colors hover:text-white">
                Contact
              </Link>
            </nav>

            <div className="mt-6 flex flex-wrap items-center gap-5 text-xs uppercase tracking-[0.12em] text-[#b2b5bc]">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Mail</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>Instagram</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/15 pt-6 font-mono-label text-[11px] uppercase tracking-[0.14em] text-[#8d9098] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {PROFILE.nameEn}. ALL RIGHTS RESERVED.</p>
          <p>BUILT WITH NEXT.JS &amp; TYPESCRIPT</p>
        </div>
      </div>
    </footer>
  );
}
