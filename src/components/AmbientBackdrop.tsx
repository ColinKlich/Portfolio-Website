/** Lightweight ambient gradient backdrop for reading-focused subpages (no scroll-driven bike/HUD). */
export default function AmbientBackdrop() {
  return (
    <div className="scene scene--ambient" aria-hidden="true">
      <div className="ambient">
        <div className="ambient__blue" />
        <div className="ambient__beam" />
        <div className="ambient__ember" />
      </div>
    </div>
  );
}
