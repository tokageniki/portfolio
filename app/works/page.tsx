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
  web: <Code2 className="h-5 w-5 text-[#dfa35c]" />,
  design: <FileText className="h-5 w-5 text-[#dfa35c]" />,
  learning: <Palette className="h-5 w-5 text-[#dfa35c]" />,
};

export default function WorksIndex() {
  return (
    <main className="container py-14 md:py-20">
      <p className="section-kicker">Works</p>
      <h1 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        制作物カテゴリ
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#9aa1ad] sm:text-base">
        プログラミング・AI 開発から、企画スライド・研究資料、イラストや動画の学習過程まで、分野ごとにまとめています。
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {WORK_CATEGORIES.map((category) => (
          <Link
            key={category.href}
            href={category.href}
            className="surface-card surface-card-interactive group flex flex-col justify-between p-6"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                  {CATEGORY_ICON[category.slug]}
                </div>
                <span className="font-mono-label text-xs text-[#9aa1ad]">
                  {category.countLabel}
                </span>
              </div>

              <p className="font-mono-label mt-5 text-[11px] uppercase tracking-wider text-[#9aa1ad]">
                {category.subtitle}
              </p>
              <h2 className="font-display mt-1.5 text-xl font-semibold text-[#f3f1ec]">
                {category.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#c8cdd6]">
                {category.description}
              </p>
            </div>

            <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#dfa35c]">
              <span>一覧を見る</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
