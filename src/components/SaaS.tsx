'use client';

export default function SaaS() {
  return (
    <section className="section section--tight py-22.5" id="saas">
      <div className="wrap relative z-2">
        <div className="saas glass p-11 rounded-[32px] mt-11 z-2" data-glass data-reveal>
          <div className="eyebrow mb-4.5 uppercase text-[11px] font-semibold tracking-wider text-ink-3">
            Available for work
          </div>
          <h2 className="text-[clamp(27px,3.6vw,40px)] letter-spacing-tight max-w-20ch" data-reveal>
            Need a custom SaaS built?
          </h2>
          <p className="mt-4 text-ink-2 text-[16.5px] max-w-56ch leading-[1.55]" data-reveal>
            I&apos;m open to building a custom SaaS product for the right client.
            If you have a real problem, a clear user, and the patience to
            build it properly — I&apos;d like to hear about it.
          </p>

          <div className="steps grid grid-cols-3 gap-5.5 mt-9 pt-8 border-t border-line-2">
            <div className="step" data-reveal>
              <div className="step__n mb-2.25 text-[11px] font-semibold tracking-wider text-blue-bright">
                01
              </div>
              <h4 className="m-0 text-[15px] font-semibold tracking-tight">
                Discovery
              </h4>
              <p className="mt-1.5 text-[14px] text-ink-3">
                We get clear on the problem, the user, and what &ldquo;working&rdquo;
                means.
              </p>
            </div>
            <div className="step" data-reveal>
              <div className="step__n mb-2.25 text-[11px] font-semibold tracking-wider text-blue-bright">
                02
              </div>
              <h4 className="m-0 text-[15px] font-semibold tracking-tight">
                Build
              </h4>
              <p className="mt-1.5 text-[14px] text-ink-3">
                I design and ship the product end to end. No hand-offs, no telephone game.
              </p>
            </div>
            <div className="step" data-reveal>
              <div className="step__n mb-2.25 text-[11px] font-semibold tracking-wider text-blue-bright">
                03
              </div>
              <h4 className="m-0 text-[15px] font-semibold tracking-tight">
                Launch
              </h4>
              <p className="mt-1.5 text-[14px] text-ink-3">
                We ship it, measure it, and iterate on what the data actually says.
              </p>
            </div>
          </div>

          <div className="saas__cta flex gap-2.5 flex-wrap mt-8.5">
            <a href="#contact" className="btn btn--solid" data-reveal>
              Start a conversation
            </a>
            <a href="#work" className="btn btn--ghost" data-reveal>
              See past work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
