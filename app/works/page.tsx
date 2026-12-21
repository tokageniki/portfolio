import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Code2, FileText, Palette } from "lucide-react";
import type { ReactNode } from "react";
import {
  WEB_WORKS,
  WORK_CATEGORIES,
  type WorkCategorySummary,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Works",
  description:
    "Web・AI開発、デザイン・研究資料、イラスト・動画習作のカテゴリ一覧と主要制作物。",
};

const CATEGORY_ICON: Record<WorkCategorySummary["slug"], ReactNode> = {
  web: <Code2 className="h-5 w-5" />,
  design: <FileText className="h-5 w-5" />,
  learning: <Palette className="h-5 w-5" />,
};

export default function WorksIndex() {
  const featured = WEB_WORKS.filter((w) => w.featured);

  return (
    <main className="container pb-6 pt-10 md:pb-10 md:pt-14">
      <header className="border-b-2 border-[#0e0e0e] pb-6">
        <div className="flex items-center gap-3">
          <span className="swiss-index">01</span>
          <span className="swiss-kicker">WORKS ARCHIVE</span>
        </div>
        <h1 className="font-display mt-3 text-4xl font-bold tracking-[-0.035em] text-[#0e0e0e] sm:text-5xl">
          制作物カテゴリ
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
          チーム開発・個人開発の Web アプリや AI 実装から、企画スライド・研究資料、イラストや動画の学習過程まで、分野ごとに整理しています。
        </p>
      </header>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {WORK_CATEGORIES.map((category) => (
          <Link
            key={category.href}
            href={category.href}
            className="swiss-panel swiss-panel-interactive group relative flex flex-col justify-between p-6 sm:p-7"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-300 ease-out group-hover:scale-x-100"
            />
            <div>
              <div className="flex items-center justify-between border-b border-[#0e0e0e]/10 pb-4">
                <span className="swiss-index">{category.number}</span>
                <span className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  {category.countLabel}
                </span>
              </div>

              <div className="mt-5 flex h-10 w-10 items-center justify-center border border-[#0e0e0e] bg-[#0e0e0e] text-[#f7f6f2] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)]">
                {CATEGORY_ICON[category.slug]}
              </div>

              <p className="font-mono-label mt-5 text-[11px] uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                {category.subtitle}
              </p>
              <h2 className="font-display mt-1.5 text-2xl font-bold tracking-[-0.02em] text-[#0e0e0e]">
                {category.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                {category.description}
              </p>
            </div>

            <div className="mt-6 inline-flex min-h-[44px] items-center gap-2 border-t border-[#0e0e0e]/10 pt-3 text-sm font-semibold text-[#0e0e0e] transition-colors group-hover:text-[var(--accent)]">
              <span>一覧を見る</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>

      {/* Featured highlights preview to give immediate access & balanced page density */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#0e0e0e] pb-4">
          <div>
            <span className="swiss-kicker">FEATURED HIGHLIGHTS</span>
            <h2 className="font-display mt-1.5 text-2xl font-bold tracking-[-0.02em] text-[#0e0e0e]">
              主な制作物ピックアップ
            </h2>
          </div>
          <Link
            href="/works/web"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#0e0e0e] transition-colors hover:text-[var(--accent)]"
          >
            <span>Web / Programming をすべて見る</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {featured.map((work) => (
            <article
              key={work.id}
              className="swiss-panel flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-[#0e0e0e]/10 pb-3">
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
                      sizes="(max-width: 768px) 100vw, 540px"
                      className="object-cover object-top"
                    />
                  </div>
                )}

                <h3 className="font-display mt-4 text-xl font-bold tracking-[-0.02em] text-[#0e0e0e]">
                  {work.title}
                </h3>
                {(work.period || work.scale) && (
                  <p className="mt-1.5 font-mono-label text-[11px] text-[var(--ink-subtle)]">
                    {[work.period, work.scale].filter(Boolean).join(" · ")}
                  </p>
                )}
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {work.summary}
                </p>
                {work.outcome && (
                  <p className="mt-3 border-l-2 border-[var(--accent)] bg-[#f7f6f2] px-3 py-2 text-xs leading-relaxed text-[#2b2e33]">
                    {work.outcome}
                  </p>
                )}
              </div>

              {work.links.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-4 border-t border-[#0e0e0e]/10 pt-3">
                  {work.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold text-[#0e0e0e] transition-colors hover:text-[var(--accent)]"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
