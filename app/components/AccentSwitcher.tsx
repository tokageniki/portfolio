"use client";

import { useEffect, useState } from "react";

type AccentKey = "vermilion" | "cobalt" | "emerald";

interface AccentOption {
  id: AccentKey;
  label: string;
  swatch: string;
}

const ACCENTS: AccentOption[] = [
  { id: "vermilion", label: "Vermilion", swatch: "#d9381e" },
  { id: "cobalt", label: "Cobalt", swatch: "#1d4ed8" },
  { id: "emerald", label: "Emerald", swatch: "#0f766e" },
];

const STORAGE_KEY = "portfolio-accent";

export default function AccentSwitcher() {
  const [accent, setAccent] = useState<AccentKey>("vermilion");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as AccentKey | null;
    if (saved && ACCENTS.some((item) => item.id === saved)) {
      setAccent(saved);
      document.documentElement.dataset.accent = saved;
    } else {
      document.documentElement.dataset.accent = "vermilion";
    }
  }, []);

  const handleSelect = (next: AccentKey): void => {
    setAccent(next);
    document.documentElement.dataset.accent = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage failures in private browsing modes
    }
  };

  return (
    <div
      role="group"
      aria-label="アクセントカラー切替"
      className="inline-flex items-center border border-[#0e0e0e]/15 bg-white md:gap-1 md:px-2.5 md:py-1"
      title="アクセントカラーを切り替え"
    >
      <span className="font-mono-label hidden pr-1 text-[11px] uppercase tracking-[0.14em] text-[var(--ink-subtle)] lg:inline">
        ACCENT
      </span>
      {ACCENTS.map((item) => {
        const active = accent === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => handleSelect(item.id)}
            aria-label={`アクセントカラーを${item.label}に変更`}
            aria-pressed={active}
            className="group relative inline-flex h-11 w-11 items-center justify-center transition-colors hover:bg-[#0e0e0e]/5 md:h-7 md:w-7"
          >
            <span
              aria-hidden="true"
              className={`block h-4 w-4 transition-transform group-hover:scale-110 ${
                active
                  ? "ring-2 ring-[#0e0e0e] ring-offset-1"
                  : "opacity-75 group-hover:opacity-100"
              }`}
              style={{ backgroundColor: item.swatch }}
            />
          </button>
        );
      })}
    </div>
  );
}
