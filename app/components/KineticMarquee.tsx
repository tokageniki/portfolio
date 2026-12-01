const ITEMS: string[] = [
  "WEB FRONTEND",
  "GENERATIVE AI",
  "UI / UX DESIGN",
  "COGNITIVE SCIENCE",
  "HCI PROTOTYPING",
  "NEXT.JS & TYPESCRIPT",
  "PYTHON & DIFFUSERS",
];

export default function KineticMarquee() {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div
      aria-hidden="true"
      className="marquee-container overflow-hidden border-y border-[#0e0e0e] bg-[#0e0e0e] py-3 text-[#f7f6f2]"
    >
      <div className="marquee-track items-center gap-8 font-mono-label text-[11px] uppercase tracking-[0.22em]">
        {repeated.map((label, idx) => (
          <span key={idx} className="inline-flex items-center gap-8">
            <span>{label}</span>
            <span className="text-[var(--accent)]">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
