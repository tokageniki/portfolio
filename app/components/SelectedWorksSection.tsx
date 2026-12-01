"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText, Plus, X } from "lucide-react";
import { useEffect, useState } from "react";
import { DESIGN_WORKS, WEB_WORKS, type WebWork } from "@/data/portfolio";

type FilterTab = "all" | "web" | "design";

interface TabDefinition {
  id: FilterTab;
  label: string;
  count: number;
}

export default function SelectedWorksSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [selectedWork, setSelectedWork] = useState<WebWork | null>(null);

  useEffect(() => {
    if (!selectedWork) return;
    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.key === "Escape") {
        setSelectedWork(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedWork]);

  const featuredWeb = WEB_WORKS.filter((w) => w.featured);
  const featuredDesign = DESIGN_WORKS.slice(0, 2);

  const tabs: TabDefinition[] = [
    {
      id: "all",
      label: "All Highlights",
      count: featuredWeb.length + featuredDesign.length,
    },
    { id: "web", label: "Web & AI", count: WEB_WORKS.length },
    { id: "design", label: "Design & Research", count: DESIGN_WORKS.length },
  ];

  const showWeb =
    activeTab === "all" ? featuredWeb : activeTab === "web" ? WEB_WORKS : [];
  const showDesign =
    activeTab === "all"
      ? featuredDesign
      : activeTab === "design"
        ? DESIGN_WORKS
        : [];

  return (
    <section id="works" className="container py-20 md:py-28">
      <div className="flex flex-col gap-6 border-b-2 border-[#0e0e0e] pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <span className="swiss-index">01</span>
            <span className="swiss-kicker">SELECTED WORKS</span>
          </div>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.03em] text-[#0e0e0e] sm:text-5xl">
            制作物・プロジェクト
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {tabs.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 border px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${
                  selected
                    ? "border-[#0e0e0e] bg-[#0e0e0e] text-[#f7f6f2]"
                    : "border-[#0e0e0e]/20 bg-white text-[#0e0e0e] hover:border-[#0e0e0e]"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`font-mono-label text-[10px] ${
                    selected ? "text-[var(--accent)]" : "text-[#767a83]"
                  }`}
                >
                  {String(tab.count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Web & AI Works */}
      {showWeb.length > 0 && (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {showWeb.map((work) => (
            <article
              key={work.id}
              className="swiss-panel swiss-panel-interactive group relative flex flex-col justify-between p-6 sm:p-7"
            >
              {/* Subtle top accent reveal on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />

              <div>
                <div className="flex items-center justify-between border-b border-[#0e0e0e]/10 pb-3">
                  <span className="swiss-index">{work.number}</span>
                  <span className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#52555c]">
                    {work.category}
                  </span>
                </div>

                <h3 className="font-display mt-5 text-xl font-bold tracking-[-0.02em] text-[#0e0e0e] sm:text-2xl">
                  {work.title}
                </h3>
                <p className="mt-2 font-mono-label text-[11px] text-[#52555c]">
                  ROLE: {work.role}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#3a3d42]">
                  {work.summary}
                </p>
              </div>

              <div className="mt-6">
                <div className="flex flex-wrap gap-1.5">
                  {work.tech.map((tag) => (
                    <span
                      key={tag}
                      className="swiss-tag group-hover:border-[#0e0e0e]/35"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#0e0e0e]/10 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedWork(work)}
                    className="inline-flex items-center gap-1.5 font-mono-label text-xs font-semibold uppercase tracking-[0.1em] text-[#0e0e0e] transition-colors hover:text-[var(--accent)]"
                  >
                    <Plus className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span>詳細・工夫を見る</span>
                  </button>

                  {work.links.length > 0 && (
                    <div className="flex flex-wrap gap-4">
                      {work.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm font-semibold text-[#0e0e0e] transition-colors hover:text-[var(--accent)]"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Design & Research Works */}
      {showDesign.length > 0 && (
        <div className="mt-6 divide-y divide-[#0e0e0e]/15 border border-[#0e0e0e]/15 bg-white">
          {showDesign.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid gap-4 p-6 transition-colors hover:bg-[#0e0e0e] hover:text-[#f7f6f2] sm:grid-cols-12 sm:items-center"
            >
              <div className="flex items-center gap-3 sm:col-span-3">
                <FileText className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#52555c] group-hover:text-[#b2b5bc]">
                  {item.category}
                </span>
              </div>
              <div className="sm:col-span-6">
                <h3 className="font-display text-lg font-bold tracking-[-0.015em]">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-[#52555c] group-hover:text-[#c7cad0]">
                  {item.description}
                </p>
              </div>
              <div className="sm:col-span-3 sm:text-right">
                <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em] transition-colors group-hover:text-[var(--accent)]">
                  <span>PDFを見る</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </a>
          ))}
        </div>
      )}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#0e0e0e]/15 pt-6">
        <p className="text-sm text-[#52555c]">
          イラスト・アニメーション習作を含む全カテゴリは Works ページからご覧いただけます。
        </p>
        <Link href="/works" className="btn-secondary">
          <span>すべての作品を見る</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Quick-view detail modal */}
      {selectedWork && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="work-modal-title"
          onClick={() => setSelectedWork(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0e0e0e]/70 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-reveal relative w-full max-w-2xl border-2 border-[#0e0e0e] bg-[#f7f6f2] p-6 shadow-[8px_8px_0_0_#0e0e0e] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#0e0e0e]/15 pb-4">
              <div>
                <div className="flex items-center gap-3">
                  <span className="swiss-index">{selectedWork.number}</span>
                  <span className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#52555c]">
                    {selectedWork.category}
                  </span>
                </div>
                <h3
                  id="work-modal-title"
                  className="font-display mt-2 text-2xl font-bold tracking-[-0.02em] text-[#0e0e0e]"
                >
                  {selectedWork.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedWork(null)}
                aria-label="モーダルを閉じる"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#0e0e0e] bg-white text-[#0e0e0e] transition-colors hover:bg-[#0e0e0e] hover:text-[#f7f6f2]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              <div>
                <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#767a83]">
                  ROLE &amp; OVERVIEW
                </p>
                <p className="mt-1 font-mono-label text-xs font-semibold text-[#0e0e0e]">
                  {selectedWork.role}
                </p>
                <p className="mt-2.5 text-sm leading-7 text-[#3a3d42]">
                  {selectedWork.summary}
                </p>
              </div>

              <div className="border-l-2 border-[var(--accent)] bg-white p-4">
                <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
                  KEY HIGHLIGHTS
                </p>
                <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#2b2e33]">
                  {selectedWork.highlights.map((item, idx) => (
                    <li key={idx}>— {item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#767a83]">
                  TECH STACK
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selectedWork.tech.map((tag) => (
                    <span key={tag} className="swiss-tag bg-white">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#0e0e0e]/15 pt-5">
              <button
                type="button"
                onClick={() => setSelectedWork(null)}
                className="font-mono-label text-xs uppercase tracking-[0.12em] text-[#52555c] hover:text-[#0e0e0e]"
              >
                ESC / 閉じる
              </button>
              <div className="flex flex-wrap gap-3">
                {selectedWork.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary !py-2.5 !text-xs"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
