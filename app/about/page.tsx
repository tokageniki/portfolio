import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROFILE, TIMELINE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "About",
  description: `${PROFILE.nameJa}の経歴・学びの軸・関心領域について。`,
};

export default function About() {
  return (
    <main className="container py-14 md:py-20">
      <p className="section-kicker">About</p>
      <h1 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        {PROFILE.nameJa}
        <span className="ml-3 text-lg font-medium text-[#9aa1ad]">
          {PROFILE.nameEn}
        </span>
      </h1>

      <div className="mt-10 grid gap-10 md:grid-cols-12 md:items-start">
        <div className="md:col-span-5">
          <div className="surface-card overflow-hidden p-2.5">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[0.95rem]">
              <Image
                src="/bg-profile.jpg"
                alt={`${PROFILE.nameJa}のプロフィール写真`}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 420px"
                className="object-cover object-center"
              />
            </div>
          </div>

          <div className="surface-card mt-5 p-5">
            <p className="font-mono-label text-xs uppercase tracking-wider text-[#dfa35c]">
              Affiliation
            </p>
            <p className="mt-2 text-sm text-[#f3f1ec]">{PROFILE.university}</p>
            <p className="mt-3 text-xs leading-relaxed text-[#9aa1ad]">
              研究・学びの軸：{PROFILE.focus}
            </p>
          </div>
        </div>

        <div className="space-y-8 md:col-span-7">
          <section className="surface-card p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold text-[#f3f1ec]">
              プロフィール
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-7 text-[#c8cdd6] sm:text-base">
              {PROFILE.bioDetail.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
              {PROFILE.interests.map((interest) => (
                <span key={interest} className="tag-chip">
                  {interest}
                </span>
              ))}
            </div>
          </section>

          <section className="surface-card p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold text-[#f3f1ec]">
              これまでの歩み
            </h2>
            <ol className="mt-6 space-y-6 border-l border-white/15 pl-5">
              {TIMELINE.map((item) => (
                <li key={item.period} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#dfa35c]"
                  />
                  <p className="font-mono-label text-xs text-[#dfa35c]">
                    {item.period}
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-[#f3f1ec]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#9aa1ad]">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/works"
              className="inline-flex items-center gap-2 rounded-xl bg-[#f3f1ec] px-5 py-3 text-sm font-semibold text-[#0c0e11] transition-colors hover:bg-white"
            >
              <span>制作物を見る</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-[#f3f1ec] transition-colors hover:bg-white/10"
            >
              <span>お問い合わせ</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
