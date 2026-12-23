'use client';

import Link from 'next/link';

export default function Hero() {
  return (
    <section className="hero relative overflow-hidden py-24 pb-25">
      <div className="hero__glow absolute right-[8%] bottom-[2%] w-[380px] h-[380px] rounded-full bg-gradient-to-br from-orange-100/52 to-transparent blur-[26px] z-0 pointer-events-none" aria-hidden="true" />

      <div className="wrap relative z-2">
        <div className="hero__grid grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-56 items-center">
          <div>
            <div className="eyebrow mb-4.5" data-reveal>
              Software engineer · Builder · Creator
            </div>
            <h1 className="mb-5.5 text-[clamp(38px,5.6vw,66px)] leading-none letter-spacing-tight" data-reveal>
              I build software,<br />
              write books, and make<br />
              <em className="bg-gradient-to-r from-blue via-blue-bright/55 to-blue-glow bg-clip-text text-transparent">
                content that&apos;s actually fun.
              </em>
            </h1>
            <p className="hero__sub mt-5.5 text-lg text-ink-2 max-w-46ch leading-[1.55]" data-reveal>
              Tech, personal finance, and small-engine tools — the building, the
              money, and the messy parts in between. Currently shipping Alignlee
              and twostrokemix.
            </p>
            <div className="hero__cta mt-8 flex gap-2.5 flex-wrap" data-reveal>
              <Link
                href="#work"
                className="btn btn--glass"
              >
                See what I&apos;m building
              </Link>
              <Link
                href="#content"
                className="btn btn--ghost"
              >
                Watch on YouTube
              </Link>
            </div>
          </div>

          <aside className="status glass p-6 rounded-[32px] z-2" data-glass data-reveal>
            <div className="status__label mb-4 uppercase text-[11px] font-semibold tracking-wider text-ink-3">
              Currently building
            </div>

            <a
              href="https://alignlee.com"
              target="_blank"
              rel="noopener noreferrer"
              className="status__row flex items-center gap-3 py-3.25 border-t border-line-2 first:border-t-0 first:pt-0 transition-all hover:pl-1"
            >
              <span className="dot w-[7px] h-[7px] rounded-full shrink-0" />
              <span>
                <span className="status__name block text-sm font-medium tracking-tight">
                  Alignlee.com
                </span>
                <span className="status__meta block text-[12.5px] mt-[1px] text-ink-3">
                  Free planning poker · live
                </span>
              </span>
              <span className="status__arrow ml-auto text-ink-3 text-sm transition-all hover:translate-x-[3px] hover:text-blue-bright">
                ↗
              </span>
            </a>

            <a
              href="https://twostrokemix.org"
              target="_blank"
              rel="noopener noreferrer"
              className="status__row flex items-center gap-3 py-3.25 border-t border-line-2 first:border-t-0 first:pt-0 transition-all hover:pl-1"
            >
              <span className="dot w-[7px] h-[7px] rounded-full shrink-0" />
              <span>
                <span className="status__name block text-sm font-medium tracking-tight">
                  twostrokemix.org
                </span>
                <span className="status__meta block text-[12.5px] mt-[1px] text-ink-3">
                  2-stroke oil mix calculator · live
                </span>
              </span>
              <span className="status__arrow ml-auto text-ink-3 text-sm transition-all hover:translate-x-[3px] hover:text-blue-bright">
                ↗
              </span>
            </a>

            <a
              href="#saas"
              className="status__row flex items-center gap-3 py-3.25 border-t border-line-2 first:border-t-0 first:pt-0 transition-all hover:pl-1"
            >
              <span className="dot dot--red w-[7px] h-[7px] rounded-full shrink-0" />
              <span>
                <span className="status__name block text-sm font-medium tracking-tight">
                  Custom SaaS
                </span>
                <span className="status__meta block text-[12.5px] mt-[1px] text-ink-3">
                  Open for the right client
                </span>
              </span>
              <span className="status__arrow ml-auto text-ink-3 text-sm transition-all hover:translate-x-[3px] hover:text-blue-bright">
                ↗
              </span>
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
