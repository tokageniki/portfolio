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
    <main className="container py-14 md:py-20">
      <Link
        href="/works"
        className="inline-flex items-center gap-1.5 text-sm text-[#9aa1ad] transition-colors hover:text-[#f3f1ec]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Works 一覧に戻る</span>
      </Link>

      <p className="section-kicker mt-6">Works / 03</p>
      <h1 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
        Learning / Creative
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#9aa1ad] sm:text-base">
        イラストやアニメーション制作の学習過程・ビジュアル習作の記録です。
      </p>

      <section className="mt-12">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-2xl font-semibold text-[#f3f1ec]">
            イラスト学習の記録
          </h2>
          <span className="font-mono-label text-xs text-[#9aa1ad]">
            {ILLUSTRATION_WORKS.length} Works
          </span>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ILLUSTRATION_WORKS.map((item) => (
            <article
              key={item.id}
              className="surface-card surface-card-interactive overflow-hidden p-4"
            >
              <a
                href={encodeURI(item.src)}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#090b0d]">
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
              <h3 className="font-display mt-4 text-lg font-semibold text-[#f3f1ec]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#9aa1ad]">
                {item.description}
              </p>
              <a
                href={encodeURI(item.src)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#f3f1ec] transition-colors hover:text-[#dfa35c]"
              >
                <span>原寸で見る</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16 border-t border-white/10 pt-12">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-2xl font-semibold text-[#f3f1ec]">
            動画・アニメーション習作
          </h2>
          <span className="font-mono-label text-xs text-[#9aa1ad]">
            {VIDEO_WORKS.length} Videos
          </span>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {VIDEO_WORKS.map((item) => (
            <article key={item.id} className="surface-card p-5">
              <div className="overflow-hidden rounded-xl border border-white/10 bg-[#090b0d]">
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
              <h3 className="font-display mt-4 text-lg font-semibold text-[#f3f1ec]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#9aa1ad]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
