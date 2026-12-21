import type { Metadata } from "next";
import { ArrowUpRight, BookOpen, Github, Instagram, Mail } from "lucide-react";
import CopyEmailButton from "../components/CopyEmailButton";
import { AVAILABILITY_CONDITIONS, PROFILE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Contact",
  description: "開発・共同制作・技術的なご相談などのお問い合わせ先とリンク一覧。",
};

export default function Contact() {
  return (
    <main className="container pb-6 pt-10 md:pb-10 md:pt-14">
      <header className="border-b-2 border-[#0e0e0e] pb-6">
        <div className="flex items-center gap-3">
          <span className="swiss-index">04</span>
          <span className="swiss-kicker">CONTACT</span>
        </div>
        <h1 className="font-display mt-3 text-4xl font-bold tracking-[-0.035em] text-[#0e0e0e] sm:text-5xl">
          お問い合わせ
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
          {PROFILE.nowStatus}
        </p>
      </header>

      <div className="mt-10 grid gap-8 md:grid-cols-12">
        <div className="space-y-6 md:col-span-7">
          <section className="border-2 border-[#0e0e0e] bg-white p-7 sm:p-9">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-[var(--accent)]" />
              <span className="swiss-kicker">DIRECT EMAIL</span>
            </div>
            <h2 className="font-mono-label mt-4 break-all text-xl font-semibold text-[#0e0e0e] sm:text-2xl">
              {PROFILE.email}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)]">
              TypeScript / Next.js を使った Web 開発、生成 AI 機能の試作、共同開発や UI 改善のご相談など、お気軽にメールにてご連絡ください。
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="btn-primary min-h-[44px]"
              >
                <Mail className="h-4 w-4" />
                <span>メールアプリを開く</span>
              </a>
              <CopyEmailButton email={PROFILE.email} />
            </div>
          </section>

          <section className="swiss-panel p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0e0e0e]/15 pb-3">
              <div>
                <p className="swiss-kicker">AVAILABILITY</p>
                <h2 className="font-display mt-1.5 text-xl font-bold tracking-[-0.02em] text-[#0e0e0e]">
                  稼働条件・ご相談について
                </h2>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap border border-[#0e0e0e]/20 bg-[#f7f6f2] px-3 py-1 font-mono-label text-[11px] font-semibold text-[#0e0e0e]">
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 bg-[var(--accent)]"
                />
                <span>{PROFILE.availabilityShort}</span>
              </span>
            </div>

            <dl className="mt-4 divide-y divide-[#0e0e0e]/15">
              {AVAILABILITY_CONDITIONS.map((row) => (
                <div
                  key={row.label}
                  className="grid gap-1 py-3.5 sm:grid-cols-[9rem_1fr] sm:items-baseline sm:gap-4"
                >
                  <dt className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
                    {row.label}
                  </dt>
                  <dd className="text-sm font-medium text-[#0e0e0e]">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs leading-relaxed text-[var(--ink-subtle)]">
              ※ 時期・稼働日数・リモート可否などの具体的な条件は、プロジェクト内容に応じて個別にご相談ください。
            </p>
          </section>
        </div>

        <section className="flex flex-col gap-3.5 md:col-span-5">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="swiss-panel swiss-panel-interactive group flex min-h-[76px] items-center justify-between p-5"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#0e0e0e] bg-[#0e0e0e] text-[#f7f6f2] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)]">
                <Github className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-[#0e0e0e]">
                  GitHub（メイン）
                </p>
                <p className="font-mono-label text-xs text-[var(--ink-muted)]">
                  @{PROFILE.githubHandle}
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[#0e0e0e] transition-colors group-hover:text-[var(--accent)]" />
          </a>

          <a
            href={PROFILE.githubSubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="swiss-panel swiss-panel-interactive group flex min-h-[76px] items-center justify-between p-5"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#0e0e0e] bg-[#0e0e0e] text-[#f7f6f2] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)]">
                <Github className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-[#0e0e0e]">
                  GitHub（ポートフォリオ・過去制作）
                </p>
                <p className="font-mono-label text-xs text-[var(--ink-muted)]">
                  @{PROFILE.githubSubHandle}
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[#0e0e0e] transition-colors group-hover:text-[var(--accent)]" />
          </a>

          <a
            href={PROFILE.zennUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="swiss-panel swiss-panel-interactive group flex min-h-[76px] items-center justify-between p-5"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#0e0e0e] bg-[#0e0e0e] text-[#f7f6f2] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)]">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-[#0e0e0e]">
                  Zenn
                </p>
                <p className="font-mono-label text-xs text-[var(--ink-muted)]">
                  {PROFILE.zennHandle}
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[#0e0e0e] transition-colors group-hover:text-[var(--accent)]" />
          </a>

          <a
            href={PROFILE.xUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="swiss-panel swiss-panel-interactive group flex min-h-[76px] items-center justify-between p-5"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#0e0e0e] bg-[#0e0e0e] font-display text-base font-bold text-[#f7f6f2] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)]">
                X
              </div>
              <div>
                <p className="font-display text-sm font-bold text-[#0e0e0e]">
                  X（Twitter）
                </p>
                <p className="font-mono-label text-xs text-[var(--ink-muted)]">
                  {PROFILE.xHandle}
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[#0e0e0e] transition-colors group-hover:text-[var(--accent)]" />
          </a>

          <a
            href={PROFILE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="swiss-panel swiss-panel-interactive group flex min-h-[76px] items-center justify-between p-5"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#0e0e0e] bg-[#0e0e0e] text-[#f7f6f2] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)]">
                <Instagram className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-[#0e0e0e]">
                  Instagram
                </p>
                <p className="font-mono-label text-xs text-[var(--ink-muted)]">
                  {PROFILE.instagramHandle}
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[#0e0e0e] transition-colors group-hover:text-[var(--accent)]" />
          </a>
        </section>
      </div>
    </main>
  );
}
