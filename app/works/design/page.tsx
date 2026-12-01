import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FileText } from "lucide-react";
import { DESIGN_WORKS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Design & Presentation",
  description: "企画スライド、カードゲーム設計、自己分析レポート、認知科学×AI研究資料。",
};

export default function DesignWorks() {
  return (
    <main className="container py-14 md:py-20">
      <Link
        href="/works"
        className="inline-flex items-center gap-1.5 text-sm text-[#9aa1ad] transition-colors hover:text-[#f3f1ec]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Works 一覧に戻る</span>
      </Link>

      <p className="section-kicker mt-6">Works / 02</p>
      <h1 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
        Design &amp; Presentation
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#9aa1ad] sm:text-base">
        体験設計・企画提案・研究発表のために制作したスライドおよびドキュメント資料（PDF）です。
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {DESIGN_WORKS.map((item) => (
          <article
            key={item.id}
            className="surface-card surface-card-interactive flex flex-col justify-between p-6"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono-label text-xs tracking-wider text-[#9aa1ad]">
                  {item.category}
                </span>
                <FileText className="h-4 w-4 text-[#dfa35c]" />
              </div>
              <h2 className="font-display mt-3 text-xl font-semibold text-[#f3f1ec]">
                {item.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#c8cdd6]">
                {item.description}
              </p>
            </div>

            <div className="mt-6 border-t border-white/10 pt-4">
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-[#f3f1ec] transition-colors hover:text-[#dfa35c]"
              >
                <span>PDF資料を見る</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
