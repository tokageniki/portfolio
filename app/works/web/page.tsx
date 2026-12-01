import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { WEB_WORKS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Web / Programming",
  description: "Webサイト制作、対話的AIシステム、音声対話、リアルタイム顔検出などの開発プロジェクト。",
};

export default function WebWorks() {
  return (
    <main className="container py-14 md:py-20">
      <Link
        href="/works"
        className="inline-flex items-center gap-1.5 text-sm text-[#9aa1ad] transition-colors hover:text-[#f3f1ec]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Works 一覧に戻る</span>
      </Link>

      <p className="section-kicker mt-6">Works / 01</p>
      <h1 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
        Web / Programming
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#9aa1ad] sm:text-base">
        フロントエンド実装・対話的 AI・音声インタラクション・コンピュータビジョンの制作物です。
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {WEB_WORKS.map((work) => (
          <article
            key={work.id}
            className="surface-card surface-card-interactive flex flex-col justify-between p-6"
          >
            <div>
              <p className="font-mono-label text-xs tracking-wider text-[#9aa1ad]">
                {work.category}
              </p>
              <h2 className="font-display mt-2 text-xl font-semibold text-[#f3f1ec]">
                {work.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#c8cdd6]">
                {work.summary}
              </p>

              <ul className="mt-4 space-y-1.5 text-sm text-[#9aa1ad]">
                {work.highlights.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#dfa35c]"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <div className="flex flex-wrap gap-1.5">
                {work.tech.map((tag) => (
                  <span key={tag} className="tag-chip">
                    {tag}
                  </span>
                ))}
              </div>

              {work.links.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-4 border-t border-white/10 pt-4">
                  {work.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-[#f3f1ec] transition-colors hover:text-[#dfa35c]"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
