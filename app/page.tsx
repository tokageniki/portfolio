import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Github, Mail } from "lucide-react";
import CopyEmailButton from "./components/CopyEmailButton";
import HeroHeadline from "./components/HeroHeadline";
import HeroInteractiveVisual from "./components/HeroInteractiveVisual";
import KineticMarquee from "./components/KineticMarquee";
import RevealOnScroll from "./components/RevealOnScroll";
import SelectedWorksSection from "./components/SelectedWorksSection";
import {
  CERTIFICATES,
  EXPERIENCE_ITEMS,
  KEY_FACTS,
  PROFILE,
  SKILL_CATEGORIES,
} from "@/data/portfolio";

export default function Home() {
  return (
    <main>
      {/* ========== HERO (Swiss Monochrome Studio + Interactive Spotlight) ========== */}
      <section className="border-b-2 border-[#0e0e0e] pb-12 pt-8 md:pb-16 md:pt-12">
        <div className="container">
          {/* Top metadata bar */}
          <div className="animate-reveal flex flex-wrap items-center justify-between gap-3 border-b border-[#0e0e0e]/15 pb-4 font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <span className="font-semibold text-[#0e0e0e]">
                {PROFILE.nameEn}
              </span>
              <span>TYPESCRIPT / NEXT.JS · AI · DESIGN</span>
            </div>
            <div className="flex items-center gap-2 text-[#0e0e0e]">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 bg-[var(--accent)]"
              />
              <span>{PROFILE.availabilityShort}</span>
            </div>
          </div>

          {/* Interactive kinetic headline */}
          <HeroHeadline />

          {/* 12-column Swiss asymmetric split */}
          <div className="mt-8 grid gap-8 md:mt-12 md:grid-cols-12 md:items-end">
            <div className="animate-reveal-delay-2 flex flex-col justify-between md:col-span-5">
              {/* Primary stack front-loaded in first view */}
              <div className="mb-4 border-l-2 border-[var(--accent)] bg-white px-4 py-3">
                <p className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                  CORE STRENGTH
                </p>
                <p className="font-display mt-1 text-sm font-bold text-[#0e0e0e] sm:text-base">
                  {PROFILE.primaryStack}
                </p>
              </div>

              <p className="text-base leading-relaxed text-[#3a3d42] sm:text-lg">
                {PROFILE.subTagline}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link href="/works" className="btn-primary min-h-[44px]">
                  <span>作品を見る</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/contact" className="btn-secondary min-h-[44px]">
                  <span>お問い合わせ</span>
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[#0e0e0e]/15 pt-3 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.zennUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Zenn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
                >
                  <span>X</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 normal-case tracking-normal transition-colors hover:text-[var(--accent)]"
                >
                  <Mail className="h-4 w-4" />
                  <span>{PROFILE.email}</span>
                </a>
              </div>
            </div>

            <div className="animate-reveal-delay-3 md:col-span-7">
              <HeroInteractiveVisual />
            </div>
          </div>
        </div>
      </section>

      {/* ========== KEY FACTS STRIP (Crisp White Quick Scan) ========== */}
      <section
        aria-label="プロフィール概要スペック"
        className="border-b border-[#0e0e0e]/15 bg-white"
      >
        <div className="container">
          <div className="grid divide-y divide-[#0e0e0e]/15 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {KEY_FACTS.map((fact) => (
              <div
                key={fact.label}
                className="group py-6 transition-colors sm:px-5 first:sm:pl-0 last:lg:pr-0"
              >
                <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--ink-subtle)] transition-colors group-hover:text-[var(--accent)]">
                  {fact.label}
                </p>
                <p className="font-display mt-2 text-lg font-bold tracking-[-0.02em] text-[#0e0e0e]">
                  {fact.value}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {fact.sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== KINETIC MARQUEE RIBBON ========== */}
      <KineticMarquee />

      {/* ========== 01 / EXPERIENCE (実務経験 — Featured より前に配置) ========== */}
      <RevealOnScroll>
        <section
          id="experience"
          className="border-b border-[#0e0e0e]/15 bg-white py-16 md:py-24"
        >
          <div className="container">
            <div className="flex flex-col gap-4 border-b-2 border-[#0e0e0e] pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <span className="swiss-index">01</span>
                  <span className="swiss-kicker">EXPERIENCE</span>
                </div>
                <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.03em] text-[#0e0e0e] sm:text-5xl">
                  実務経験
                </h2>
              </div>
              <a
                href="#skills"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#0e0e0e] transition-colors hover:text-[var(--accent)]"
              >
                <span>使用技術の一覧（Skills）を見る</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-8 space-y-6">
              {EXPERIENCE_ITEMS.map((exp) => (
                <article
                  key={exp.id}
                  className="border-2 border-[#0e0e0e] bg-[#f7f6f2] p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0e0e0e]/15 pb-4">
                    <div>
                      <p className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                        WORK EXPERIENCE
                      </p>
                      <h3 className="font-display mt-1.5 text-2xl font-bold tracking-[-0.02em] text-[#0e0e0e] sm:text-3xl">
                        {exp.role}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-2 border border-[#0e0e0e] bg-white px-3 py-1.5 font-mono-label text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0e0e0e]">
                      <span
                        aria-hidden="true"
                        className="inline-block h-2 w-2 bg-[var(--accent)]"
                      />
                      <span>{exp.statusNote}</span>
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-7 text-[#2b2e33] sm:text-base">
                    {exp.summary}
                  </p>

                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    {exp.items.map((bullet) => (
                      <div
                        key={bullet.title}
                        className="border border-[#0e0e0e]/15 bg-white p-5"
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <h4 className="font-display text-base font-bold text-[#0e0e0e]">
                            {bullet.title}
                          </h4>
                          {bullet.period && (
                            <span className="shrink-0 font-mono-label text-[11px] font-semibold text-[var(--accent)]">
                              {bullet.period}
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                          {bullet.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <p className="mt-5 text-xs text-[var(--ink-subtle)]">
                    ※ 実務および個人開発で使用している技術の一覧・関与範囲は下の Skills セクションに記載しています。
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </RevealOnScroll>

      {/* ========== 02 / SELECTED WORKS (Interactive Filter + Quick-View Modal) ========== */}
      <RevealOnScroll>
        <SelectedWorksSection />
      </RevealOnScroll>

      {/* ========== 03 / PROFILE & APPROACH (Inverted Black Contrast Band) ========== */}
      <section
        id="about"
        className="border-y-2 border-[#0e0e0e] bg-[#0e0e0e] py-16 text-[#f7f6f2] md:py-24"
      >
        <RevealOnScroll className="container">
          <div className="flex items-center gap-3 border-b border-white/20 pb-5">
            <span className="swiss-index">03</span>
            <span className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#b2b5bc]">
              PROFILE &amp; APPROACH
            </span>
          </div>

          <div className="mt-10 grid gap-10 md:grid-cols-12 md:items-center md:gap-12">
            <div className="md:col-span-5">
              <figure className="group border border-white/20 bg-[#171717]">
                <div className="relative aspect-square w-full overflow-hidden">
                  <Image
                    src="/profile-main.jpg"
                    alt={`${PROFILE.nameJa}のプロフィール写真`}
                    fill
                    sizes="(max-width: 768px) 100vw, 440px"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="flex items-center justify-between border-t border-white/15 px-4 py-2.5 font-mono-label text-[11px] uppercase tracking-[0.14em] text-[#c2c5cc]">
                  <span>FIG. 02 — PORTRAIT</span>
                  <span>{PROFILE.nameJa}</span>
                </figcaption>
              </figure>
            </div>

            <div className="md:col-span-7">
              <h2 className="font-display text-3xl font-bold leading-tight tracking-[-0.03em] sm:text-5xl">
                {PROFILE.nameJa}
                <span className="mt-1 block text-lg font-medium tracking-[0.06em] text-[#b2b5bc] sm:text-xl">
                  {PROFILE.nameEn} — {PROFILE.universityShort}
                </span>
              </h2>

              <p className="mt-6 text-base leading-8 text-[#d4d6db]">
                {PROFILE.bioShort}
              </p>

              <div className="mt-6 border-l-2 border-[var(--accent)] pl-4">
                <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#b2b5bc]">
                  CURRENT FOCUS
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#f7f6f2]">
                  {PROFILE.nowStatus}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap gap-2">
                {PROFILE.interests.map((interest) => (
                  <span key={interest} className="swiss-tag-dark">
                    {interest}
                  </span>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#f7f6f2] bg-[#f7f6f2] px-5 py-3 text-sm font-semibold text-[#0e0e0e] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white"
                >
                  <span>経歴・詳しいプロフィールを見る</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* ========== 04 / SKILLS & CAPABILITIES (Structured Swiss Matrix) ========== */}
      <RevealOnScroll>
        <section id="skills" className="container py-16 md:py-24">
          <div className="flex flex-col gap-4 border-b-2 border-[#0e0e0e] pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="swiss-index">04</span>
                <span className="swiss-kicker">CAPABILITIES &amp; STACK</span>
              </div>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.03em] text-[#0e0e0e] sm:text-5xl">
                技術スタック・ツール
              </h2>
            </div>
            <Link
              href="/skills"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#0e0e0e] transition-colors hover:text-[var(--accent)]"
            >
              <span>スキル詳細・資格を見る</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 divide-y divide-[#0e0e0e]/15 border-b border-[#0e0e0e]/15">
            {SKILL_CATEGORIES.map((category) => (
              <div
                key={category.title}
                className="grid gap-6 py-8 md:grid-cols-12"
              >
                <div className="md:col-span-4">
                  <span className="swiss-index">{category.number}</span>
                  <h3 className="font-display mt-2 text-xl font-bold tracking-[-0.02em] text-[#0e0e0e]">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {category.description}
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 md:col-span-8">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="swiss-panel group flex flex-col justify-between p-4 hover:border-[#0e0e0e]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-[#0e0e0e]">
                          {item.name}
                        </span>
                        {item.level && (
                          <div className="flex shrink-0 items-center gap-2">
                            {item.levelScore && (
                              <span
                                aria-hidden="true"
                                className="flex items-center gap-0.5"
                              >
                                {[1, 2, 3].map((step) => (
                                  <span
                                    key={step}
                                    className={`h-2 w-2 border border-[#0e0e0e] transition-colors ${
                                      step <= (item.levelScore ?? 0)
                                        ? "bg-[#0e0e0e] group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)]"
                                        : "bg-transparent"
                                    }`}
                                  />
                                ))}
                              </span>
                            )}
                            <span className="font-mono-label text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                              {item.level}
                            </span>
                          </div>
                        )}
                      </div>
                      {item.note && (
                        <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">
                          {item.note}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </RevealOnScroll>

      {/* ========== 05 / CERTIFICATES & 06 / CONTACT CTA ========== */}
      <RevealOnScroll>
        <section id="certificates" className="container pb-4 pt-2">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Certificates list */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3 border-b-2 border-[#0e0e0e] pb-4">
                <span className="swiss-index">05</span>
                <span className="swiss-kicker">CERTIFICATES</span>
              </div>

              <div className="mt-4 divide-y divide-[#0e0e0e]/15 border-b border-[#0e0e0e]/15 bg-white">
                {CERTIFICATES.map((cert) => (
                  <div
                    key={cert.name}
                    className="grid grid-cols-12 items-baseline gap-3 px-4 py-4"
                  >
                    <span className="col-span-3 font-mono-label text-xs font-semibold text-[var(--accent)]">
                      {cert.year}
                    </span>
                    <div className="col-span-9">
                      <p className="font-display text-sm font-bold text-[#0e0e0e]">
                        {cert.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Contact Card */}
            <div className="lg:col-span-6">
              <div className="flex h-full flex-col justify-between border-2 border-[#0e0e0e] bg-white p-7 sm:p-9">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="swiss-index">06</span>
                    <span className="swiss-kicker">GET IN TOUCH</span>
                  </div>
                  <h2 className="font-display mt-3 text-2xl font-bold tracking-[-0.025em] text-[#0e0e0e] sm:text-3xl">
                    開発・ご相談のお問い合わせ
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {PROFILE.nowStatus}
                  </p>
                  <p className="font-mono-label mt-5 text-base font-semibold text-[#0e0e0e]">
                    {PROFILE.email}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="btn-primary min-h-[44px]"
                  >
                    <Mail className="h-4 w-4" />
                    <span>メールを送る</span>
                  </a>
                  <CopyEmailButton email={PROFILE.email} />
                </div>
              </div>
            </div>
          </div>
        </section>
      </RevealOnScroll>
    </main>
  );
}
