import type { Metadata } from "next";
import { CERTIFICATES, PROFILE, SKILL_CATEGORIES } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "実務・個人開発での技術スタック（TypeScript / Next.js、GitHub Actions、AWS、Supabase等）および保有資格の一覧。",
};

export default function Skills() {
  return (
    <main className="container pb-6 pt-10 md:pb-10 md:pt-14">
      <header className="border-b-2 border-[#0e0e0e] pb-6">
        <div className="flex items-center gap-3">
          <span className="swiss-index">03</span>
          <span className="swiss-kicker">CAPABILITIES &amp; CERTIFICATES</span>
        </div>
        <h1 className="font-display mt-3 text-4xl font-bold tracking-[-0.035em] text-[#0e0e0e] sm:text-5xl">
          スキル・保有資格
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
          {PROFILE.primaryStack}。実務での開発・運用経験と個人制作での実装・デザインツールを、関与の程度とあわせて整理しています。
        </p>
      </header>

      <div className="mt-8 divide-y divide-[#0e0e0e]/15 border-b border-[#0e0e0e]/15">
        {SKILL_CATEGORIES.map((category) => (
          <section
            key={category.title}
            className="grid gap-6 py-9 md:grid-cols-12"
          >
            <div className="md:col-span-4">
              <span className="swiss-index">{category.number}</span>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-[-0.02em] text-[#0e0e0e]">
                {category.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                {category.description}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 md:col-span-8">
              {category.items.map((item) => (
                <div
                  key={item.name}
                  className="swiss-panel group flex flex-col justify-between p-5 hover:border-[#0e0e0e]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-[#0e0e0e]">
                      {item.name}
                    </h3>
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
                    <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                      {item.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="mt-12">
        <div className="flex items-center gap-3 border-b-2 border-[#0e0e0e] pb-4">
          <span className="swiss-index">05</span>
          <span className="swiss-kicker">CERTIFICATES</span>
        </div>
        <div className="mt-4 divide-y divide-[#0e0e0e]/15 border border-[#0e0e0e]/15 bg-white">
          {CERTIFICATES.map((cert) => (
            <div
              key={cert.name}
              className="grid gap-2 px-5 py-5 sm:grid-cols-12 sm:items-baseline"
            >
              <span className="font-mono-label text-xs font-semibold text-[var(--accent)] sm:col-span-2">
                {cert.year}
              </span>
              <h3 className="font-display text-base font-bold text-[#0e0e0e] sm:col-span-5">
                {cert.name}
              </h3>
              <p className="text-sm text-[var(--ink-muted)] sm:col-span-5 sm:text-right">
                {cert.issuer}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
