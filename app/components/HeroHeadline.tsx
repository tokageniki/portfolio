"use client";

import { useEffect, useState } from "react";

interface AxisItem {
  code: string;
  text: string;
}

const AXES: AxisItem[] = [
  { code: "01", text: "TYPESCRIPT / NEXT.JS — PRIMARY STACK" },
  { code: "02", text: "AI × WORKFLOW IMPLEMENTATION" },
  { code: "03", text: "COGNITIVE SCIENCE × UI DESIGN" },
];

const WAKUWAKU_CHARS = ["ワ", "ク", "ワ", "ク"];

export default function HeroHeadline() {
  const [axisIndex, setAxisIndex] = useState<number>(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setAxisIndex((prev) => (prev + 1) % AXES.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, []);

  const currentAxis = AXES[axisIndex];

  return (
    <div className="mt-6 md:mt-10">
      <button
        type="button"
        onClick={() => setAxisIndex((prev) => (prev + 1) % AXES.length)}
        className="animate-reveal-delay-1 group inline-flex min-h-[44px] items-center gap-2.5 text-left font-mono-label text-xs uppercase tracking-[0.18em] text-[var(--ink-muted)] transition-colors hover:text-[#0e0e0e]"
        title="クリックして視点を切り替え"
      >
        <span className="font-semibold text-[var(--accent)]">
          {currentAxis.code}
        </span>
        <span className="h-[1px] w-5 bg-[#0e0e0e]/30 transition-all group-hover:w-8 group-hover:bg-[var(--accent)]" />
        <span>{currentAxis.text}</span>
      </button>

      <h1 className="animate-reveal-delay-1 font-display mt-3 max-w-5xl text-4xl font-bold leading-[1.15] tracking-[-0.035em] text-[#0e0e0e] sm:text-6xl lg:text-[4.25rem]">
        一人ひとりに寄り添った
        <span className="wakuwaku-trigger relative inline-block cursor-pointer border-b-[3px] border-[var(--accent)] pb-0.5">
          {WAKUWAKU_CHARS.map((char, idx) => (
            <span
              key={idx}
              className="wakuwaku-char"
              style={{ animationDelay: `${idx * 55}ms` }}
            >
              {char}
            </span>
          ))}
        </span>
        を提供する
      </h1>
    </div>
  );
}
