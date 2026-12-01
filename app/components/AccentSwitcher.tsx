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
      className="inline-flex items-center gap-1.5 border border-[#0e0e0e]/15 bg-white px-2 py-1"
      title="アクセントカラーを切り替え"
    >
      <span className="font-mono-label hidden text-[9px] uppercase tracking-[0.14em] text-[#767a83] lg:inline">
        INK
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
            className={`relative flex h-4 w-4 items-center justify-center transition-transform hover:scale-110 ${
              active ? "ring-1 ring-[#0e0e0e] ring-offset-1" : "opacity-65 hover:opacity-100"
            }`}
            style={{ backgroundColor: item.swatch }}
          />
        );
      })}
    </div>
  );
}
