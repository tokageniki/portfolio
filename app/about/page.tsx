import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EXPERIENCE_ITEMS, PROFILE, TIMELINE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "About",
  description: `${PROFILE.nameJa}（千葉工業大学 認知情報科学科2年）の実務経験・経歴・学びの軸について。`,
};

export default function About() {
  return (
    <main className="container pb-6 pt-10 md:pb-10 md:pt-14">
      <header className="border-b-2 border-[#0e0e0e] pb-6">
        <div className="flex items-center gap-3">
          <span className="swiss-index">02</span>
          <span className="swiss-kicker">ABOUT / PROFILE</span>
        </div>
        <h1 className="font-display mt-3 text-4xl font-bold tracking-[-0.035em] text-[#0e0e0e] sm:text-5xl">
          {PROFILE.nameJa}
          <span className="ml-4 text-xl font-medium tracking-[0.04em] text-[var(--ink-muted)] sm:text-2xl">
            {PROFILE.nameEn}
          </span>
        </h1>
      </header>

      <div className="mt-10 grid gap-10 md:grid-cols-12 md:items-start">
        <aside className="md:col-span-5">
          <figure className="border border-[#0e0e0e] bg-[#0e0e0e]">
            <div className="relative aspect-square w-full overflow-hidden">
              <Image
                src="/profile-main.jpg"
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
              <dt className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                AFFILIATION
              </dt>
              <dd className="mt-1.5 text-sm font-semibold text-[#0e0e0e]">
                {PROFILE.university}
              </dd>
            </div>
            <div className="p-4">
              <dt className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                PRIMARY STACK
              </dt>
              <dd className="mt-1.5 text-sm font-semibold text-[#0e0e0e]">
                {PROFILE.primaryStack}
              </dd>
            </div>
            <div className="p-4">
              <dt className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                RESEARCH &amp; FOCUS
              </dt>
              <dd className="mt-1.5 text-sm text-[#3a3d42]">{PROFILE.focus}</dd>
            </div>
            <div className="p-4">
              <dt className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                STATUS
              </dt>
              <dd className="mt-1.5 text-sm text-[#3a3d42]">
                {PROFILE.availabilityShort}
              </dd>
            </div>
          </dl>

          <figure className="mt-5 border border-[#0e0e0e]/15 bg-white p-3.5">
            <div className="grid grid-cols-[128px_1fr] items-center gap-4 sm:grid-cols-[152px_1fr]">
              <div className="relative aspect-square w-full overflow-hidden border border-[#0e0e0e]/15">
                <Image
                  src="/profile-sub.jpg"
                  alt={`${PROFILE.nameJa}のサブ写真（犬と写ったカラー写真）`}
                  fill
                  sizes="(max-width: 640px) 128px, 152px"
                  className="object-cover object-center"
                />
              </div>
              <div>
                <p className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                  SUB PORTRAIT
                </p>
                <p className="font-display mt-1 text-sm font-bold text-[#0e0e0e]">
                  {PROFILE.nameJa}
                </p>
                <p className="mt-1.5 font-mono-label text-[11px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                  OFF-SHOT / COLOR
                </p>
              </div>
            </div>
          </figure>
        </aside>

        <div className="space-y-8 md:col-span-7">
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
            <p className="swiss-kicker">EXPERIENCE</p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-[-0.02em] text-[#0e0e0e]">
              実務経験
            </h2>
            {EXPERIENCE_ITEMS.map((exp) => (
              <div key={exp.id} className="mt-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0e0e0e]/15 pb-3">
                  <h3 className="font-display text-lg font-bold text-[#0e0e0e]">
                    {exp.role}
                  </h3>
                  <span className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
                    {exp.statusNote}
                  </span>
                </div>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#3a3d42]">
                  {exp.items.map((bullet) => (
                    <li
                      key={bullet.title}
                      className="border-l-2 border-[#0e0e0e]/20 pl-3.5"
                    >
                      <span className="font-semibold text-[#0e0e0e]">
                        {bullet.title}
                        {bullet.period ? `（${bullet.period}）` : ""}
                      </span>
                      ：{bullet.detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="swiss-panel p-6 sm:p-8">
            <p className="swiss-kicker">CHRONOLOGY</p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-[-0.02em] text-[#0e0e0e]">
              これまでの歩み
            </h2>

            <ol className="mt-6 divide-y divide-[#0e0e0e]/15 border-t border-[#0e0e0e]/15">
              {TIMELINE.map((item) => (
                <li
                  key={`${item.period}-${item.title}`}
                  className="grid gap-1.5 py-5 sm:grid-cols-[8.75rem_1fr] sm:items-baseline sm:gap-5"
                >
                  <p className="font-mono-label text-xs font-semibold text-[var(--accent)]">
                    {item.period}
                  </p>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#0e0e0e]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <div className="flex flex-wrap gap-3">
            <Link href="/works" className="btn-primary min-h-[44px]">
              <span>制作物を見る</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="btn-secondary min-h-[44px]">
              <span>お問い合わせ</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
