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
    <main className="container py-12 md:py-16">
      <header className="border-b-2 border-[#0e0e0e] pb-6">
        <div className="flex items-center gap-3">
          <span className="swiss-index">02</span>
          <span className="swiss-kicker">ABOUT / PROFILE</span>
        </div>
        <h1 className="font-display mt-3 text-4xl font-bold tracking-[-0.035em] text-[#0e0e0e] sm:text-5xl">
          {PROFILE.nameJa}
          <span className="ml-4 text-xl font-medium tracking-[0.04em] text-[#52555c] sm:text-2xl">
            {PROFILE.nameEn}
          </span>
        </h1>
      </header>

      <div className="mt-10 grid gap-10 md:grid-cols-12 md:items-start">
        <aside className="md:col-span-5">
          <figure className="border border-[#0e0e0e] bg-[#0e0e0e]">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src="/bg-profile.jpg"
                alt={`${PROFILE.nameJa}のプロフィール写真`}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 440px"
                className="object-cover object-center"
              />
            </div>
            <figcaption className="flex items-center justify-between px-4 py-2.5 font-mono-label text-[11px] uppercase tracking-[0.14em] text-[#d4d6db]">
              <span>PORTRAIT</span>
              <span>{PROFILE.nameEn}</span>
            </figcaption>
          </figure>

          <dl className="mt-5 divide-y divide-[#0e0e0e]/15 border border-[#0e0e0e]/15 bg-white">
            <div className="p-4">
              <dt className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#767a83]">
                AFFILIATION
              </dt>
              <dd className="mt-1.5 text-sm font-semibold text-[#0e0e0e]">
                {PROFILE.university}
              </dd>
            </div>
            <div className="p-4">
              <dt className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#767a83]">
                RESEARCH &amp; FOCUS
              </dt>
              <dd className="mt-1.5 text-sm text-[#3a3d42]">{PROFILE.focus}</dd>
            </div>
            <div className="p-4">
              <dt className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#767a83]">
                AVAILABILITY
              </dt>
              <dd className="mt-1.5 text-sm text-[#3a3d42]">
                {PROFILE.availabilityShort}
              </dd>
            </div>
          </dl>
        </aside>

        <div className="space-y-10 md:col-span-7">
          <section className="swiss-panel p-6 sm:p-8">
            <p className="swiss-kicker">STATEMENT</p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-[-0.02em] text-[#0e0e0e]">
              プロフィール
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-7 text-[#3a3d42] sm:text-base">
              {PROFILE.bioDetail.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-[#0e0e0e]/15 pt-5">
              {PROFILE.interests.map((interest) => (
                <span key={interest} className="swiss-tag">
                  {interest}
                </span>
              ))}
            </div>
          </section>

          <section className="swiss-panel p-6 sm:p-8">
            <p className="swiss-kicker">CHRONOLOGY</p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-[-0.02em] text-[#0e0e0e]">
              これまでの歩み
            </h2>

            <ol className="mt-6 divide-y divide-[#0e0e0e]/15 border-t border-[#0e0e0e]/15">
              {TIMELINE.map((item) => (
                <li
                  key={item.period}
                  className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-4"
                >
                  <p className="font-mono-label text-xs font-semibold text-[var(--accent)] sm:col-span-4">
                    {item.period}
                  </p>
                  <div className="sm:col-span-8">
                    <h3 className="font-display text-base font-bold text-[#0e0e0e]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#52555c]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <div className="flex flex-wrap gap-3">
            <Link href="/works" className="btn-primary">
              <span>制作物を見る</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="btn-secondary">
              <span>お問い合わせ</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
