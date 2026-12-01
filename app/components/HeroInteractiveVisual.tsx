"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { HERO_SLIDES } from "@/data/portfolio";

interface PointerState {
  x: number;
  y: number;
  pctX: number;
  pctY: number;
  active: boolean;
}

const AUTO_ADVANCE_MS = 6000;

export default function HeroInteractiveVisual() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [fullColor, setFullColor] = useState<boolean>(false);
  const [paused, setPaused] = useState<boolean>(false);
  const [pointer, setPointer] = useState<PointerState>({
    x: 0,
    y: 0,
    pctX: 50,
    pctY: 50,
    active: false,
  });

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  const currentSlide = HERO_SLIDES[activeIndex];

  const handlePrev = (): void => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length,
    );
  };

  const handleNext = (): void => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>): void => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const pctX = Math.round((x / rect.width) * 100);
    const pctY = Math.round((y / rect.height) * 100);
    setPointer({ x, y, pctX, pctY, active: true });
  };

  const handleMouseLeave = (): void => {
    setPointer((prev) => ({ ...prev, active: false }));
  };

  const tiltX = pointer.active ? ((pointer.pctY - 50) / 50) * -2.2 : 0;
  const tiltY = pointer.active ? ((pointer.pctX - 50) / 50) * 2.2 : 0;

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="space-y-2.5"
    >
      <figure
        className="border border-[#0e0e0e] bg-[#0e0e0e] transition-transform duration-300 ease-out"
        style={{
          transform: `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
        }}
      >
        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="group relative aspect-[16/10] w-full cursor-crosshair overflow-hidden select-none"
        >
          {/* Base monochrome / color layer with smooth crossfade */}
          {HERO_SLIDES.map((slide, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <Image
                key={slide.id}
                src={slide.src}
                alt={slide.alt}
                fill
                priority={idx === 0}
                sizes="(max-width: 768px) 100vw, 660px"
                style={{ objectPosition: slide.objectPosition }}
                className={`object-cover transition-all duration-700 ${
                  isCurrent ? "opacity-100 scale-100" : "pointer-events-none opacity-0 scale-[1.03]"
                } ${
                  fullColor
                    ? "grayscale-0 contrast-[1.05] saturate-[1.12]"
                    : "grayscale contrast-125"
                }`}
              />
            );
          })}

          {/* Interactive color spotlight reveal layer following pointer */}
          {!fullColor && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: pointer.active ? 1 : 0,
                WebkitMaskImage: `radial-gradient(circle 175px at ${pointer.x}px ${pointer.y}px, #000 0%, rgba(0,0,0,0.88) 56%, transparent 100%)`,
                maskImage: `radial-gradient(circle 175px at ${pointer.x}px ${pointer.y}px, #000 0%, rgba(0,0,0,0.88) 56%, transparent 100%)`,
              }}
            >
              <Image
                src={currentSlide.src}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 660px"
                style={{ objectPosition: currentSlide.objectPosition }}
                className="object-cover contrast-[1.08] saturate-[1.28]"
              />
            </div>
          )}

          {/* Subtle crosshair ring following pointer */}
          {!fullColor && pointer.active && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--accent)]/85 transition-opacity duration-150"
              style={{ left: pointer.x, top: pointer.y }}
            />
          )}

          {/* Top-right slide counter badge */}
          <div className="pointer-events-none absolute right-3 top-3 bg-[#0e0e0e]/80 px-2.5 py-1 font-mono-label text-[10px] tracking-[0.16em] text-[#f7f6f2] backdrop-blur-sm">
            <span className="text-[var(--accent)]">{currentSlide.number}</span>
            <span className="text-[#8d9098]">
              {" "}
              / {String(HERO_SLIDES.length).padStart(2, "0")}
            </span>
          </div>

          {/* Idle hint pill */}
          {!fullColor && !pointer.active && (
            <div className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-[#0e0e0e]/85 px-2.5 py-1 font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#f7f6f2] backdrop-blur-sm">
              <Sparkles className="h-3 w-3 text-[var(--accent)]" />
              <span>HOVER TO REVEAL COLOR</span>
            </div>
          )}

          {/* Prev / Next arrows */}
          <div className="absolute bottom-3 right-3 flex items-center gap-1">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="前の写真へ"
              className="inline-flex h-8 w-8 items-center justify-center border border-white/25 bg-[#0e0e0e]/80 text-[#f7f6f2] backdrop-blur-sm transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="次の写真へ"
              className="inline-flex h-8 w-8 items-center justify-center border border-white/25 bg-[#0e0e0e]/80 text-[#f7f6f2] backdrop-blur-sm transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <figcaption className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 font-mono-label text-[11px] uppercase tracking-[0.14em] text-[#d4d6db]">
          <div className="flex items-center gap-3">
            <span>{currentSlide.caption}</span>
            <span className="hidden text-[#8d9098] sm:inline">
              [{String(pointer.pctX).padStart(2, "0")},{" "}
              {String(pointer.pctY).padStart(2, "0")}]
            </span>
          </div>

          <button
            type="button"
            onClick={() => setFullColor((prev) => !prev)}
            className="inline-flex items-center gap-1.5 border border-white/25 px-2 py-0.5 text-[10px] font-semibold tracking-[0.14em] text-[#f7f6f2] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white"
          >
            <span>{fullColor ? "MODE: COLOR" : "MODE: MONO"}</span>
          </button>
        </figcaption>
      </figure>

      {/* Interactive 4-frame contact sheet strip */}
      <div
        role="tablist"
        aria-label="Hero ギャラリー写真選択"
        className="grid grid-cols-4 gap-2"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveIndex(idx)}
              className={`group relative overflow-hidden border text-left transition-all ${
                active
                  ? "border-[#0e0e0e] ring-1 ring-[#0e0e0e]"
                  : "border-[#0e0e0e]/20 opacity-70 hover:border-[#0e0e0e] hover:opacity-100"
              }`}
            >
              <div className="relative aspect-[16/9] w-full bg-[#0e0e0e]">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="160px"
                  style={{ objectPosition: slide.objectPosition }}
                  className={`object-cover transition-all duration-300 ${
                    active || fullColor
                      ? "grayscale-0"
                      : "grayscale group-hover:grayscale-0"
                  }`}
                />
              </div>
              <div
                className={`flex items-center justify-between px-2 py-1 font-mono-label text-[9px] uppercase tracking-[0.12em] transition-colors ${
                  active
                    ? "bg-[#0e0e0e] text-[#f7f6f2]"
                    : "bg-white text-[#52555c]"
                }`}
              >
                <span className={active ? "text-[var(--accent)]" : ""}>
                  {slide.number}
                </span>
                <span className="truncate">{slide.shortLabel}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
