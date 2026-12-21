import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { WEB_WORKS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Web / Programming",
  description:
    "CIT LINK、カードゲーム盤面、対話的AIシステム、音声対話、リアルタイム顔検出などの開発プロジェクト。",
};

export default function WebWorks() {
  return (
    <main className="container pb-6 pt-10 md:pb-10 md:pt-14">
      <Link
        href="/works"
        className="inline-flex min-h-[44px] items-center gap-1.5 font-mono-label text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)] transition-colors hover:text-[#0e0e0e]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>BACK TO WORKS</span>
      </Link>

      <header className="mt-4 border-b-2 border-[#0e0e0e] pb-6">
        <div className="flex items-center gap-3">
          <span className="swiss-index">01 / 01</span>
          <span className="swiss-kicker">WEB / PROGRAMMING</span>
        </div>
        <h1 className="font-display mt-3 text-4xl font-bold tracking-[-0.035em] text-[#0e0e0e] sm:text-5xl">
          Web / Programming
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
          チーム開発・個人開発の Web アプリ、対話的 AI・音声インタラクション・コンピュータビジョンの制作物です。
        </p>
      </header>

      <div className="mt-8 divide-y divide-[#0e0e0e]/15 border border-[#0e0e0e]/15 bg-white">
        {WEB_WORKS.map((work) => (
          <article
            key={work.id}
            className="group grid gap-6 p-6 transition-colors hover:bg-[#f7f6f2]/75 sm:p-8 md:grid-cols-12"
          >
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <span className="swiss-index">{work.number}</span>
                <span className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  {work.category}
                </span>
              </div>

              {work.thumbnail && (
                <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden border border-[#0e0e0e]/15 bg-[#0e0e0e]/5">
                  <Image
                    src={work.thumbnail}
                    alt={work.thumbnailAlt ?? work.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 440px"
                    className="object-cover object-top"
                  />
                </div>
              )}

              <h2 className="font-display mt-4 text-xl font-bold tracking-[-0.02em] text-[#0e0e0e] sm:text-2xl">
                {work.title}
              </h2>

              {(work.period || work.scale) && (
                <p className="mt-2 font-mono-label text-[11px] text-[var(--ink-subtle)]">
                  {[work.period, work.scale].filter(Boolean).join(" · ")}
                </p>
              )}

              <p className="mt-1.5 font-mono-label text-[11px] text-[var(--ink-muted)]">
                ROLE: {work.role}
              </p>

              {work.links.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-3">
                  {work.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary min-h-[44px] !px-4 !py-2 !text-xs"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="md:col-span-7">
              <p className="text-sm leading-7 text-[#2b2e33] sm:text-base">
                {work.detailText ?? work.summary}
              </p>

              {(work.outcomeDetail || work.outcome) && (
                <p className="mt-4 border-l-2 border-[var(--accent)] bg-[#f7f6f2] px-4 py-2.5 text-sm leading-relaxed text-[#0e0e0e]">
                  {work.outcomeDetail ?? work.outcome}
                </p>
              )}

              <ul className="mt-4 space-y-2 border-l-2 border-[#0e0e0e]/20 pl-4 text-sm text-[var(--ink-muted)] transition-colors group-hover:border-[var(--accent)]">
                {work.highlights.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {work.tech.map((tag) => (
                  <span key={tag} className="swiss-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
