"use client";

import Image from "next/image";
import { Sparkles } from "lucide-react";
import { useRef, useState } from "react";

interface PointerState {
  x: number;
  y: number;
  pctX: number;
  pctY: number;
  active: boolean;
}

export default function HeroInteractiveVisual() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [fullColor, setFullColor] = useState<boolean>(false);
  const [pointer, setPointer] = useState<PointerState>({
    x: 0,
    y: 0,
    pctX: 50,
    pctY: 50,
    active: false,
  });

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

  // Subtle 3D tilt following cursor
  const tiltX = pointer.active ? ((pointer.pctY - 50) / 50) * -2.4 : 0;
  const tiltY = pointer.active ? ((pointer.pctX - 50) / 50) * 2.4 : 0;

  return (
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
        {/* Base high-contrast monochrome layer */}
        <Image
          src="/bg-hero.jpg"
          alt="博物館に展示された首長竜の骨格標本"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 660px"
          className={`object-cover object-center transition-all duration-500 ${
            fullColor
              ? "grayscale-0 contrast-[1.05] saturate-[1.12]"
              : "grayscale contrast-125"
          }`}
        />

        {/* Interactive color spotlight reveal layer following pointer */}
        {!fullColor && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: pointer.active ? 1 : 0,
              WebkitMaskImage: `radial-gradient(circle 165px at ${pointer.x}px ${pointer.y}px, #000 0%, rgba(0,0,0,0.85) 55%, transparent 100%)`,
              maskImage: `radial-gradient(circle 165px at ${pointer.x}px ${pointer.y}px, #000 0%, rgba(0,0,0,0.85) 55%, transparent 100%)`,
            }}
          >
            <Image
              src="/bg-hero.jpg"
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 660px"
              className="object-cover object-center contrast-[1.08] saturate-[1.25]"
            />
          </div>
        )}

        {/* Subtle crosshair ring following pointer */}
        {!fullColor && pointer.active && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--accent)]/80 transition-opacity duration-150"
            style={{ left: pointer.x, top: pointer.y }}
          />
        )}

        {/* Hint pill visible when idle */}
        {!fullColor && !pointer.active && (
          <div className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-[#0e0e0e]/85 px-2.5 py-1 font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#f7f6f2] backdrop-blur-sm">
            <Sparkles className="h-3 w-3 text-[var(--accent)]" />
            <span>HOVER TO REVEAL COLOR</span>
          </div>
        )}
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 font-mono-label text-[11px] uppercase tracking-[0.14em] text-[#d4d6db]">
        <div className="flex items-center gap-3">
          <span>FIG. 01 — CURIOSITY &amp; STRUCTURE</span>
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
  );
}
