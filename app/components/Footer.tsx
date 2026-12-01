import Link from "next/link";
import { Github, Instagram, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-[#0a0c0f]/80">
      <div className="container py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <Link
              href="/"
              className="font-display text-base font-semibold tracking-tight text-[#f3f1ec]"
            >
              {PROFILE.nameEn}
            </Link>
            <p className="mt-1.5 text-sm text-[#9aa1ad]">{PROFILE.role}</p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm text-[#9aa1ad]">
            <Link href="/works" className="transition-colors hover:text-[#f3f1ec]">
              Works
            </Link>
            <Link href="/about" className="transition-colors hover:text-[#f3f1ec]">
              About
            </Link>
            <Link href="/skills" className="transition-colors hover:text-[#f3f1ec]">
              Skills
            </Link>
            <Link href="/contact" className="transition-colors hover:text-[#f3f1ec]">
              Contact
            </Link>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-[#9aa1ad] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {PROFILE.nameEn}. All rights reserved.</p>

          <div className="flex items-center gap-5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#f3f1ec]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Mail</span>
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#f3f1ec]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#f3f1ec]"
            >
              <Instagram className="h-3.5 w-3.5" />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
