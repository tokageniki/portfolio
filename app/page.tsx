import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Award, Github, Mail } from "lucide-react";
import {
  CERTIFICATES,
  PROFILE,
  SKILL_CATEGORIES,
  WEB_WORKS,
} from "@/data/portfolio";

export default function Home() {
  const featuredWorks = WEB_WORKS.filter((work) => work.featured);

  return (
    <main className="relative">
      {/* Hero */}
      <section className="relative flex min-h-[76svh] items-end overflow-hidden border-b border-white/10 pb-16 pt-24 md:items-center md:py-28">
        <Image
          src="/bg-hero.jpg"
          alt="博物館に展示された首長竜の骨格標本"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0c0e11] via-[#0c0e11]/70 to-[#0c0e11]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0c0e11]/90 via-[#0c0e11]/45 to-transparent"
        />

        <div className="container relative z-10">
          <p className="section-kicker">Web × AI × Design</p>
          <h1 className="font-display mt-4 max-w-3xl text-3xl font-bold leading-[1.2] tracking-tight text-[#f3f1ec] sm:text-5xl md:text-6xl">
            {PROFILE.tagline}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#c8cdd6] sm:text-lg">
            {PROFILE.subTagline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <Link
              href="/works"
              className="inline-flex items-center gap-2 rounded-xl bg-[#f3f1ec] px-5 py-3 text-sm font-semibold text-[#0c0e11] transition-all hover:bg-white"
            >
              <span>作品を見る</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-medium text-[#f3f1ec] backdrop-blur-sm transition-colors hover:border-white/35 hover:bg-white/10"
            >
              <span>お問い合わせ</span>
            </Link>
          </div>
        </div>
      </section>

      {/* About Highlight */}
      <section id="about" className="container py-20 md:py-28">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-7">
            <p className="section-kicker">01 / About</p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              {PROFILE.nameJa}
              <span className="ml-3 text-lg font-medium text-[#9aa1ad]">
                {PROFILE.nameEn}
              </span>
            </h2>

            <p className="mt-6 leading-relaxed text-[#c8cdd6]">
              {PROFILE.bioShort}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#9aa1ad]">
              <span className="font-medium text-[#f3f1ec]">Now:</span>{" "}
              {PROFILE.nowStatus}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {PROFILE.interests.map((interest) => (
                <span key={interest} className="tag-chip">
                  {interest}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-[#f3f1ec] transition-colors hover:border-white/30 hover:bg-white/10"
              >
                <span>詳しいプロフィールを見る</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-[#c8cdd6] transition-colors hover:border-white/25 hover:text-[#f3f1ec]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-[#c8cdd6] transition-colors hover:border-white/25 hover:text-[#f3f1ec]"
              >
                <Mail className="h-4 w-4" />
                <span>Mail</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="surface-card overflow-hidden p-2.5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[0.95rem]">
                <Image
                  src="/bg-profile.jpg"
                  alt={`${PROFILE.nameJa}のプロフィール写真`}
                  fill
                  sizes="(max-width: 768px) 100vw, 420px"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0c0e11]/75 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#f0c389]">
                    Cognitive &amp; Information Science
                  </p>
                  <p className="mt-1 text-xs text-[#f3f1ec]/90">
                    {PROFILE.university}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Works */}
      <section
        id="works"
        className="border-t border-white/10 py-20 md:py-28"
      >
        <div className="container">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-kicker">02 / Selected Works</p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                代表的な制作物
              </h2>
            </div>
            <Link
              href="/works"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#dfa35c] transition-opacity hover:opacity-80"
            >
              <span>すべてのカテゴリを見る</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {featuredWorks.map((work) => (
              <article
                key={work.id}
                className="surface-card surface-card-interactive flex flex-col justify-between p-6"
              >
                <div>
                  <p className="font-mono-label text-xs tracking-wider text-[#9aa1ad]">
                    {work.category}
                  </p>
                  <h3 className="font-display mt-2 text-xl font-semibold tracking-tight text-[#f3f1ec]">
                    {work.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#c8cdd6]">
                    {work.summary}
                  </p>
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
        </div>
      </section>

      {/* Skills Overview */}
      <section
        id="skills"
        className="border-t border-white/10 py-20 md:py-28"
      >
        <div className="container">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-kicker">03 / Skills</p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                技術スタック &amp; ツール
              </h2>
            </div>
            <Link
              href="/skills"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#dfa35c] transition-opacity hover:opacity-80"
            >
              <span>スキル詳細を見る</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {SKILL_CATEGORIES.map((category) => (
              <div key={category.title} className="surface-card p-6">
                <h3 className="font-display text-lg font-semibold text-[#f3f1ec]">
                  {category.title}
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {category.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-start justify-between gap-2 text-sm"
                    >
                      <span className="text-[#c8cdd6]">{item.name}</span>
                      {item.level && (
                        <span className="level-badge shrink-0">
                          {item.level}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates */}
      <section
        id="certificates"
        className="border-t border-white/10 py-20 md:py-24"
      >
        <div className="container">
          <p className="section-kicker">04 / Certificates</p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            保有資格
          </h2>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {CERTIFICATES.map((cert) => (
              <div key={cert.name} className="surface-card p-5">
                <div className="flex items-center justify-between">
                  <Award className="h-4 w-4 text-[#dfa35c]" />
                  <span className="font-mono-label text-xs text-[#9aa1ad]">
                    {cert.year}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-semibold text-[#f3f1ec]">
                  {cert.name}
                </h3>
                <p className="mt-1.5 text-xs text-[#9aa1ad]">{cert.issuer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
