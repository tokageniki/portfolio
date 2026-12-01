import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Code2, FileText, Palette } from "lucide-react";
import type { ReactNode } from "react";
import { WORK_CATEGORIES, type WorkCategorySummary } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Works",
  description: "Web・AI開発、デザイン・研究資料、イラスト・動画習作のカテゴリ一覧。",
};

const CATEGORY_ICON: Record<WorkCategorySummary["slug"], ReactNode> = {
  web: <Code2 className="h-5 w-5" />,
  design: <FileText className="h-5 w-5" />,
  learning: <Palette className="h-5 w-5" />,
};

export default function WorksIndex() {
  return (
    <main className="container py-12 md:py-16">
      <header className="border-b-2 border-[#0e0e0e] pb-6">
        <div className="flex items-center gap-3">
          <span className="swiss-index">01</span>
          <span className="swiss-kicker">WORKS ARCHIVE</span>
        </div>
        <h1 className="font-display mt-3 text-4xl font-bold tracking-[-0.035em] text-[#0e0e0e] sm:text-5xl">
          制作物カテゴリ
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#52555c] sm:text-base">
          プログラミング・AI 開発から、企画スライド・研究資料、イラストや動画の学習過程まで、分野ごとに整理しています。
        </p>
      </header>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {WORK_CATEGORIES.map((category) => (
          <Link
            key={category.href}
            href={category.href}
            className="swiss-panel swiss-panel-interactive group relative flex flex-col justify-between p-7"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-300 ease-out group-hover:scale-x-100"
            />
            <div>
              <div className="flex items-center justify-between border-b border-[#0e0e0e]/10 pb-4">
                <span className="swiss-index">{category.number}</span>
                <span className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#52555c]">
                  {category.countLabel}
                </span>
              </div>

              <div className="mt-5 flex h-10 w-10 items-center justify-center border border-[#0e0e0e] bg-[#0e0e0e] text-[#f7f6f2] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)]">
                {CATEGORY_ICON[category.slug]}
              </div>

              <p className="font-mono-label mt-5 text-[10px] uppercase tracking-[0.16em] text-[#767a83]">
                {category.subtitle}
              </p>
              <h2 className="font-display mt-1.5 text-2xl font-bold tracking-[-0.02em] text-[#0e0e0e]">
                {category.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#52555c]">
                {category.description}
              </p>
            </div>

            <div className="mt-8 inline-flex items-center gap-2 border-t border-[#0e0e0e]/10 pt-4 text-sm font-semibold text-[#0e0e0e] transition-colors group-hover:text-[var(--accent)]">
              <span>一覧を見る</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
