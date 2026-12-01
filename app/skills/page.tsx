import type { Metadata } from "next";
import { Award } from "lucide-react";
import { CERTIFICATES, SKILL_CATEGORIES } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Skills",
  description: "使用言語・フレームワーク・デザインツールおよび保有資格の一覧。",
};

export default function Skills() {
  return (
    <main className="container py-14 md:py-20">
      <p className="section-kicker">Skills &amp; Certificates</p>
      <h1 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        スキル・保有資格
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#9aa1ad] sm:text-base">
        プログラミング・Webフロントエンド・生成AI・デザインツールまで、企画から実装を一貫して形にするための技術セットです。
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {SKILL_CATEGORIES.map((category) => (
          <section key={category.title} className="surface-card p-6">
            <h2 className="font-display text-lg font-semibold text-[#f3f1ec]">
              {category.title}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#9aa1ad]">
              {category.description}
            </p>

            <ul className="mt-6 space-y-4 border-t border-white/10 pt-5">
              {category.items.map((item) => (
                <li key={item.name}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-[#f3f1ec]">
                      {item.name}
                    </span>
                    {item.level && (
                      <span className="level-badge shrink-0">{item.level}</span>
                    )}
                  </div>
                  {item.note && (
                    <p className="mt-1 text-xs text-[#9aa1ad]">{item.note}</p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="mt-14">
        <h2 className="font-display text-2xl font-bold tracking-tight">
          保有資格
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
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
      </section>
    </main>
  );
}
