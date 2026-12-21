import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FileText } from "lucide-react";
import { DESIGN_WORKS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Design & Presentation",
  description:
    "企画スライド、カードゲーム設計、自己分析レポート、認知科学×AI研究資料。",
};

export default function DesignWorks() {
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
          <span className="swiss-index">01 / 02</span>
          <span className="swiss-kicker">DESIGN &amp; PRESENTATION</span>
        </div>
        <h1 className="font-display mt-3 text-4xl font-bold tracking-[-0.035em] text-[#0e0e0e] sm:text-5xl">
          Design &amp; Presentation
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
          体験設計・企画提案・研究発表のために制作したスライドおよびドキュメント資料（PDF）です。
        </p>
      </header>

      <div className="mt-8 divide-y divide-[#0e0e0e]/15 border border-[#0e0e0e]/15 bg-white">
        {DESIGN_WORKS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid gap-4 p-6 transition-colors hover:bg-[#0e0e0e] hover:text-[#f7f6f2] sm:grid-cols-12 sm:items-center sm:p-7"
          >
            <div className="flex items-center gap-3 sm:col-span-3">
              <span className="swiss-index">{item.number}</span>
              <span className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)] group-hover:text-[#c2c5cc]">
                {item.category}
              </span>
            </div>

            <div className="sm:col-span-6">
              <h2 className="font-display text-xl font-bold tracking-[-0.02em]">
                {item.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)] group-hover:text-[#d4d6db]">
                {item.description}
              </p>
            </div>

            <div className="sm:col-span-3 sm:text-right">
              <span className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em]">
                <FileText className="h-4 w-4 text-[var(--accent)]" />
                <span>PDF資料を見る</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </main>
  );
}
