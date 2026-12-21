"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { PROFILE } from "@/data/portfolio";
import AccentSwitcher from "./AccentSwitcher";
import ScrollProgress from "./ScrollProgress";

interface NavItem {
  number: string;
  href: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { number: "01", href: "/works", label: "Works" },
  { number: "02", href: "/about", label: "About" },
  { number: "03", href: "/skills", label: "Skills" },
  { number: "04", href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  const isActive = (href: string): boolean => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#0e0e0e]/15 bg-[#f7f6f2]">
      <div className="container flex h-16 items-center justify-between gap-2 sm:gap-4">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="group flex min-h-[44px] items-center gap-2 text-[#0e0e0e]"
        >
          <span
            aria-hidden="true"
            className="inline-block h-2.5 w-2.5 shrink-0 bg-[var(--accent)] transition-transform duration-300 group-hover:rotate-45"
          />
          <span className="font-display text-xs font-bold uppercase tracking-[0.12em] sm:text-sm sm:tracking-[0.14em]">
            {PROFILE.nameEn}
          </span>
          <span className="font-mono-label hidden text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)] sm:inline">
            / {PROFILE.nameJa}
          </span>
        </Link>

        {/* Desktop navigation + interactive accent switcher */}
        <div className="hidden items-center gap-4 md:flex">
          <nav
            aria-label="メインナビゲーション"
            className="flex items-center gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 px-3.5 py-2 text-sm transition-colors ${
                    active
                      ? "bg-[#0e0e0e] font-semibold text-[#f7f6f2]"
                      : "text-[#0e0e0e] hover:bg-[#0e0e0e]/6"
                  }`}
                >
                  <span
                    className={`font-mono-label text-[11px] ${
                      active ? "text-[var(--accent)]" : "text-[var(--ink-subtle)]"
                    }`}
                  >
                    {item.number}
                  </span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <AccentSwitcher />
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-1.5 md:hidden">
          <AccentSwitcher />
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "メニューを閉じる" : "メニューを開く"}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#0e0e0e]/20 bg-white text-[#0e0e0e] transition-colors hover:border-[#0e0e0e]"
          >
            {menuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Scroll progress indicator */}
      <ScrollProgress />

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="モバイルナビゲーション"
          className="border-t border-[#0e0e0e]/15 bg-[#f7f6f2] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#0e0e0e]/10 border border-[#0e0e0e]/15 bg-white">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-[48px] items-center justify-between px-4 py-3.5 text-sm transition-colors ${
                    active
                      ? "bg-[#0e0e0e] font-semibold text-[#f7f6f2]"
                      : "text-[#0e0e0e] hover:bg-[#f7f6f2]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`font-mono-label text-xs ${
                      active ? "text-[var(--accent)]" : "text-[var(--ink-subtle)]"
                    }`}
                  >
                    {item.number}
                  </span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
