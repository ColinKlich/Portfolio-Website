'use client';

export default function Grain() {
  return (
    <div
      className="grain fixed inset-0 z-[9999] pointer-events-none opacity-[0.036] mix-blend-multiply"
      aria-hidden="true"
      style={{
        backgroundImage:
          "url('data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E')",
      }}
    />
  );
}
