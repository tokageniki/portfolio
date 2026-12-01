export default function Background() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Warm horizon ambient glow harmonized with profile photography */}
      <div
        className="absolute -top-48 left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(223, 163, 92, 0.11) 0%, rgba(223, 163, 92, 0) 70%)",
        }}
      />
      {/* Deep slate secondary glow for subtle depth */}
      <div
        className="absolute bottom-[-240px] right-[-160px] h-[560px] w-[560px] rounded-full blur-[150px]"
        style={{
          background:
            "radial-gradient(circle, rgba(96, 134, 173, 0.1) 0%, rgba(96, 134, 173, 0) 72%)",
        }}
      />
    </div>
  );
}