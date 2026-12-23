'use client';

export default function ContentHub() {
  return (
    <section className="section py-30" id="content">
      <div className="wrap relative z-2">
        <div className="sec-head">
          <div className="eyebrow mb-4.5" data-reveal>
            Content
          </div>
          <h2 className="h2 mb-4" data-reveal>
            Tech, AI, money — and the messy bits.
          </h2>
          <p className="lede mt-4" data-reveal>
            Educational, but never boring. I make videos and posts about building
            things, understanding AI, and figuring out money — plus the real-life
            challenges behind all of it.
          </p>
        </div>

        <div className="hub glass p-7 rounded-[32px] mt-11 z-2" data-glass data-reveal>
          <div className="hub__grid grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <div className="hub__head flex items-baseline justify-between mb-4.5">
                <h3 className="text-[17px] letter-spacing-tight">YouTube</h3>
                <a
                  href="https://youtube.com/@colinklich"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12.5px] text-ink-3 transition-colors hover:text-blue-bright"
                >
                  View channel ↗
                </a>
              </div>

              <a
                href="https://youtube.com/@colinklich"
                target="_blank"
                rel="noopener noreferrer"
                className="vid flex gap-3.5 py-3 border-t border-line-2 first:border-t-0 transition-all hover:pl-1"
              >
                <div
                  className="vid__thumb w-[104px] h-[15.5px] rounded-3 shrink-0 relative overflow-hidden shadow-[inset_0_0_0_1px_rgba(255,255,255,0.4)]"
                  style={{ '--g1': '#1e63e8', '--g2': '#0b3b9e' }}
                >
                  <div className="vid__play absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[26px] h-[26px] rounded-full bg-white/90 grid place-items-center z-2 drop-shadow-[0_2px_10px_rgba(11,59,158,0.34)]">
                    <span className="relative left-[2px] block w-0 h-0 border-l-[8px] border-t-[5px] border-b-[5px] border-transparent border-t-transparent border-b-transparent border-l-blue-bright" />
                  </div>
                </div>
                <div>
                  <div className="vid__t text-[14.5px] font-medium tracking-tight leading-[1.35]">
                    I built an AI tool in a weekend — here&apos;s what broke
                  </div>
                  <div className="vid__m mt-1.25 text-[12.5px] text-ink-3">
                    Tech · 12 min
                  </div>
                </div>
              </a>

              <a
                href="https://youtube.com/@colinklich"
                target="_blank"
                rel="noopener noreferrer"
                className="vid flex gap-3.5 py-3 border-t border-line-2 first:border-t-0 transition-all hover:pl-1"
              >
                <div
                  className="vid__thumb w-[104px] h-[15.5px] rounded-3 shrink-0 relative overflow-hidden shadow-[inset_0_0_0_1px_rgba(255,255,255,0.4)]"
                  style={{ '--g1': '#4d8dff', '--g2': '#1e63e8' }}
                >
                  <div className="vid__play absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[26px] h-[26px] rounded-full bg-white/90 grid place-items-center z-2 drop-shadow-[0_2px_10px_rgba(11,59,158,0.34)]">
                    <span className="relative left-[2px] block w-0 h-0 border-l-[8px] border-t-[5px] border-b-[5px] border-transparent border-t-transparent border-b-transparent border-l-blue-bright" />
                  </div>
                </div>
                <div>
                  <div className="vid__t text-[14.5px] font-medium tracking-tight leading-[1.35]">
                    Personal finance for engineers: the only 3 numbers that matter
                  </div>
                  <div className="vid__m mt-1.25 text-[12.5px] text-ink-3">
                    Finance · 18 min
                  </div>
                </div>
              </a>

              <a
                href="https://youtube.com/@colinklich"
                target="_blank"
                rel="noopener noreferrer"
                className="vid flex gap-3.5 py-3 border-t border-line-2 first:border-t-0 transition-all hover:pl-1"
              >
                <div
                  className="vid__thumb w-[104px] h-[15.5px] rounded-3 shrink-0 relative overflow-hidden shadow-[inset_0_0_0_1px_rgba(255,255,255,0.4)]"
                  style={{ '--g1': '#0b3b9e', '--g2': '#05070d' }}
                >
                  <div className="vid__play absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[26px] h-[26px] rounded-full bg-white/90 grid place-items-center z-2 drop-shadow-[0_2px_10px_rgba(11,59,158,0.34)]">
                    <span className="relative left-[2px] block w-0 h-0 border-l-[8px] border-t-[5px] border-b-[5px] border-transparent border-t-transparent border-b-transparent border-l-blue-bright" />
                  </div>
                </div>
                <div>
                  <div className="vid__t text-[14.5px] font-medium tracking-tight leading-[1.35]">
                    What building two products taught me about burnout
                  </div>
                  <div className="vid__m mt-1.25 text-[12.5px] text-ink-3">
                    Life · 9 min
                  </div>
                </div>
              </a>
            </div>

            <div>
              <div className="hub__head flex items-baseline justify-between mb-4.5">
                <h3 className="text-[17px] letter-spacing-tight">Instagram</h3>
                <a
                  href="https://instagram.com/colinklich"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12.5px] text-ink-3 transition-colors hover:text-blue-bright"
                >
                  View profile ↗
                </a>
              </div>

              <div className="ig grid grid-cols-3 gap-2">
                <a
                  href="https://instagram.com/colinklich"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tile relative aspect-[1] rounded-[14px] overflow-hidden shadow-[inset_0_0_0_1px_rgba(255,255,255,0.34)] transition-transform duration-450 hover:scale-105"
                  style={{ '--g1': '#1e63e8', '--g2': '#0b3b9e' }}
                >
                  <span className="absolute left-[9px] bottom-[2px] z-2 text-[10.5px] font-semibold tracking-wider uppercase text-white/95 drop-shadow-[0_1px_3px_rgba(11,59,158,0.5)]">
                    AI
                  </span>
                </a>
                <a
                  href="https://instagram.com/colinklich"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tile relative aspect-[1] rounded-[14px] overflow-hidden shadow-[inset_0_0_0_1px_rgba(255,255,255,0.34)] transition-transform duration-450 hover:scale-105"
                  style={{ '--g1': '#0b3b9e', '--g2': '#05070d' }}
                >
                  <span className="absolute left-[9px] bottom-[2px] z-2 text-[10.5px] font-semibold tracking-wider uppercase text-white/95 drop-shadow-[0_1px_3px_rgba(11,59,158,0.5)]">
                    Money
                  </span>
                </a>
                <a
                  href="https://instagram.com/colinklich"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tile relative aspect-[1] rounded-[14px] overflow-hidden shadow-[inset_0_0_0_1px_rgba(255,255,255,0.34)] transition-transform duration-450 hover:scale-105"
                  style={{ '--g1': '#4d8dff', '--g2': '#1e63e8' }}
                >
                  <span className="absolute left-[9px] bottom-[2px] z-2 text-[10.5px] font-semibold tracking-wider uppercase text-white/95 drop-shadow-[0_1px_3px_rgba(11,59,158,0.5)]">
                    Build log
                  </span>
                </a>
                <a
                  href="https://instagram.com/colinklich"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tile relative aspect-[1] rounded-[14px] overflow-hidden shadow-[inset_0_0_0_1px_rgba(255,255,255,0.34)] transition-transform duration-450 hover:scale-105"
                  style={{ '--g1': '#1e63e8', '--g2': '#4d8dff' }}
                >
                  <span className="absolute left-[9px] bottom-[2px] z-2 text-[10.5px] font-semibold tracking-wider uppercase text-white/95 drop-shadow-[0_1px_3px_rgba(11,59,158,0.5)]">
                    Tech
                  </span>
                </a>
                <a
                  href="https://instagram.com/colinklich"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tile relative aspect-[1] rounded-[14px] overflow-hidden shadow-[inset_0_0_0_1px_rgba(255,255,255,0.34)] transition-transform duration-450 hover:scale-105"
                  style={{ '--g1': '#0b3b9e', '--g2': '#1e63e8' }}
                >
                  <span className="absolute left-[9px] bottom-[2px] z-2 text-[10.5px] font-semibold tracking-wider uppercase text-white/95 drop-shadow-[0_1px_3px_rgba(11,59,158,0.5)]">
                    Life
                  </span>
                </a>
                <a
                  href="https://instagram.com/colinklich"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tile relative aspect-[1] rounded-[14px] overflow-hidden shadow-[inset_0_0_0_1px_rgba(255,255,255,0.34)] transition-transform duration-450 hover:scale-105"
                  style={{ '--g1': '#e0283c', '--g2': '#0b3b9e' }}
                >
                  <span className="absolute left-[9px] bottom-[2px] z-2 text-[10.5px] font-semibold tracking-wider uppercase text-white/95 drop-shadow-[0_1px_3px_rgba(11,59,158,0.5)]">
                    Lessons
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
