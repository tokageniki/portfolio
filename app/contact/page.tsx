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
    <main className="container py-14 md:py-20">
      <p className="section-kicker">Contact</p>
      <h1 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        お問い合わせ
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#c8cdd6] sm:text-base">
        {PROFILE.nowStatus}
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-12">
        <section className="surface-card p-6 sm:p-8 md:col-span-7">
          <div className="flex items-center gap-2.5 text-[#dfa35c]">
            <Mail className="h-5 w-5" />
            <span className="font-mono-label text-xs uppercase tracking-wider">
              Direct Email
            </span>
          </div>
          <h2 className="font-display mt-3 text-2xl font-semibold text-[#f3f1ec]">
            {PROFILE.email}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#9aa1ad]">
            Web フロントエンドの実務インターン、個人開発プロジェクトの共同制作、UI デザインのご相談など、お気軽にメールにてご連絡ください。
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#f3f1ec] px-5 py-2.5 text-sm font-semibold text-[#0c0e11] transition-colors hover:bg-white"
            >
              <Mail className="h-4 w-4" />
              <span>メールアプリを開く</span>
            </a>
            <CopyEmailButton email={PROFILE.email} />
          </div>
        </section>

        <section className="space-y-4 md:col-span-5">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="surface-card surface-card-interactive flex items-center justify-between p-6"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#f3f1ec]">
                <Github className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#f3f1ec]">GitHub</p>
                <p className="font-mono-label text-xs text-[#9aa1ad]">
                  @{PROFILE.githubHandle}
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[#9aa1ad]" />
          </a>

          <a
            href={PROFILE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="surface-card surface-card-interactive flex items-center justify-between p-6"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#f3f1ec]">
                <Instagram className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#f3f1ec]">Instagram</p>
                <p className="font-mono-label text-xs text-[#9aa1ad]">
                  {PROFILE.instagramHandle}
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[#9aa1ad]" />
          </a>
        </section>
      </div>
    </main>
  );
}
