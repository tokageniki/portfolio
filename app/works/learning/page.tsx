import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ILLUSTRATION_WORKS, VIDEO_WORKS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Learning / Creative",
  description: "イラストやアニメーションの学習過程・習作ギャラリー。",
};

export default function LearningWorks() {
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
          <span className="swiss-index">01 / 03</span>
          <span className="swiss-kicker">LEARNING / CREATIVE</span>
        </div>
        <h1 className="font-display mt-3 text-4xl font-bold tracking-[-0.035em] text-[#0e0e0e] sm:text-5xl">
          Learning / Creative
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
          イラストやアニメーション制作の学習過程・ビジュアル習作の記録です。
        </p>
      </header>

      <section className="mt-10">
        <div className="flex items-baseline justify-between border-b border-[#0e0e0e]/15 pb-3">
          <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#0e0e0e]">
            イラスト学習の記録
          </h2>
          <span className="font-mono-label text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            {String(ILLUSTRATION_WORKS.length).padStart(2, "0")} WORKS
          </span>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ILLUSTRATION_WORKS.map((item, index) => (
            <article
              key={item.id}
              className="swiss-panel swiss-panel-interactive overflow-hidden"
            >
              <a
                href={encodeURI(item.src)}
                target="_blank"
                rel="noopener noreferrer"
                className="group block border-b border-[#0e0e0e]/15 bg-[#0e0e0e]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              </a>
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <span className="swiss-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <a
                    href={encodeURI(item.src)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1 font-mono-label text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0e0e0e] transition-colors hover:text-[var(--accent)]"
                  >
                    <span>ORIGINAL</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
                <h3 className="font-display mt-1 text-lg font-bold text-[#0e0e0e]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <div className="flex items-baseline justify-between border-b border-[#0e0e0e]/15 pb-3">
          <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#0e0e0e]">
            動画・アニメーション習作
          </h2>
          <span className="font-mono-label text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            {String(VIDEO_WORKS.length).padStart(2, "0")} VIDEOS
          </span>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {VIDEO_WORKS.map((item, index) => (
            <article key={item.id} className="swiss-panel overflow-hidden">
              <div className="border-b border-[#0e0e0e]/15 bg-[#0e0e0e]">
                <video
                  controls
                  preload="metadata"
                  playsInline
                  className="aspect-video w-full"
                >
                  <source src={item.src} type="video/mp4" />
                  お使いのブラウザは動画再生に対応していません。
                </video>
              </div>
              <div className="p-5">
                <span className="swiss-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display mt-2 text-lg font-bold text-[#0e0e0e]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
