import type { Metadata } from "next";
import { ArrowUpRight, Github, Instagram, Mail } from "lucide-react";
import CopyEmailButton from "../components/CopyEmailButton";
import { PROFILE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Contact",
  description: "インターン・共同開発・制作のご相談などのお問い合わせ先。",
};

export default function Contact() {
  return (
    <main className="container py-12 md:py-16">
      <header className="border-b-2 border-[#0e0e0e] pb-6">
        <div className="flex items-center gap-3">
          <span className="swiss-index">04</span>
          <span className="swiss-kicker">CONTACT</span>
        </div>
        <h1 className="font-display mt-3 text-4xl font-bold tracking-[-0.035em] text-[#0e0e0e] sm:text-5xl">
          お問い合わせ
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#52555c] sm:text-base">
          {PROFILE.nowStatus}
        </p>
      </header>

      <div className="mt-10 grid gap-8 md:grid-cols-12">
        <section className="border-2 border-[#0e0e0e] bg-white p-7 sm:p-9 md:col-span-7">
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-[var(--accent)]" />
            <span className="swiss-kicker">DIRECT EMAIL</span>
          </div>
          <h2 className="font-mono-label mt-4 break-all text-xl font-semibold text-[#0e0e0e] sm:text-2xl">
            {PROFILE.email}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#52555c]">
            Web フロントエンドの実務インターン、個人開発プロジェクトの共同制作、UI デザインのご相談など、お気軽にメールにてご連絡ください。通常 1〜2 日以内に返信いたします。
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${PROFILE.email}`} className="btn-primary">
              <Mail className="h-4 w-4" />
              <span>メールアプリを開く</span>
            </a>
            <CopyEmailButton email={PROFILE.email} />
          </div>
        </section>

        <section className="flex flex-col gap-4 md:col-span-5">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="swiss-panel swiss-panel-interactive group flex items-center justify-between p-6"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center border border-[#0e0e0e] bg-[#0e0e0e] text-[#f7f6f2] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)]">
                <Github className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-[#0e0e0e]">
                  GitHub
                </p>
                <p className="font-mono-label text-xs text-[#52555c]">
                  @{PROFILE.githubHandle}
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[#0e0e0e] transition-colors group-hover:text-[var(--accent)]" />
          </a>

          <a
            href={PROFILE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="swiss-panel swiss-panel-interactive group flex items-center justify-between p-6"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center border border-[#0e0e0e] bg-[#0e0e0e] text-[#f7f6f2] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)]">
                <Instagram className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-[#0e0e0e]">
                  Instagram
                </p>
                <p className="font-mono-label text-xs text-[#52555c]">
                  {PROFILE.instagramHandle}
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[#0e0e0e] transition-colors group-hover:text-[var(--accent)]" />
          </a>

          <div className="border border-[#0e0e0e]/15 bg-[#0e0e0e] p-6 text-[#f7f6f2]">
            <p className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">
              OPEN FOR
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#d4d6db]">
              <li>— Web フロントエンド実務インターン</li>
              <li>— 個人・学生プロジェクトの共同開発</li>
              <li>— UI 改善・プロトタイプ制作の相談</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
