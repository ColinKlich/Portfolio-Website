'use client';

export default function Books() {
  return (
    <section className="section py-30" id="books">
      <div className="wrap relative z-2">
        <div className="sec-head">
          <div className="eyebrow mb-4.5" data-reveal>
            Writing
          </div>
          <h2 className="h2 mb-4" data-reveal>
            Books in progress.
          </h2>
          <p className="lede mt-4" data-reveal>
            Long-form is where the ideas get to breathe. Two working titles right now.
          </p>
        </div>

        <div className="books grid grid-cols-2 gap-4.5 mt-11">
          <article className="book p-7 rounded-[32px] bg-gradient-to-tr from-white/82 to-blue-50/62 shadow-[inset_0_0_0_1px_var(--line)] flex flex-col transition-transform duration-500 hover:-translate-y-[3px]" data-reveal>
            <span className="book__status inline-flex items-center gap-1.75 self-start uppercase text-[11px] font-semibold tracking-[0.1em] text-blue px-2.75 py-1.25 rounded-full bg-blue/10 mb-4.5">
              Drafting
            </span>
            <h3 className="text-[22px] letter-spacing-tight">
              The Builder&apos;s Ledger
            </h3>
            <p className="book__premise mt-3 text-ink-2 text-[15px] flex-1">
              Personal finance for people who build things. How engineers and
              indie creators can think about money, risk and leverage without
              turning their life into a spreadsheet.
            </p>
            <p className="book__excerpt mt-5 pl-4 border-l-[2px] border-blue/28 text-[14.5px] text-ink-3 italic leading-[1.55]">
              &ldquo;The first dollar you earn is a tool. The first dollar you keep
              is a decision.&rdquo;
            </p>
            <div className="progress mt-5.5">
              <div className="progress__track h-[3px] rounded-full bg-line overflow-hidden">
                <div
                  className="progress__fill h-full rounded-full bg-gradient-to-r from-blue to-blue-bright"
                  style={{ width: '42%', transformOrigin: 'left' }}
                />
              </div>
              <div className="progress__meta mt-2.25 flex justify-between text-[12px] text-ink-3">
                <span>Chapter 6 of 14</span>
                <span>42%</span>
              </div>
            </div>
          </article>

          <article className="book p-7 rounded-[32px] bg-gradient-to-tr from-white/82 to-blue-50/62 shadow-[inset_0_0_0_1px_var(--line)] flex flex-col transition-transform duration-500 hover:-translate-y-[3px]" data-reveal>
            <span className="book__status inline-flex items-center gap-1.75 self-start uppercase text-[11px] font-semibold tracking-[0.1em] text-blue px-2.75 py-1.25 rounded-full bg-blue/10 mb-4.5">
              Outlining
            </span>
            <h3 className="text-[22px] letter-spacing-tight">
              Shipping Small
            </h3>
            <p className="book__premise mt-3 text-ink-2 text-[15px] flex-1">
              A field guide to side projects that actually get finished.
              Short chapters on scope, momentum, and the psychology of
              shipping something nobody asked for.
            </p>
            <p className="book__excerpt mt-5 pl-4 border-l-[2px] border-blue/28 text-[14.5px] text-ink-3 italic leading-[1.55]">
              &ldquo;Every side project dies at the same place: the gap between
              &lsquo;this is fun&rsquo; and &lsquo;this is work&rsquo;.&rdquo;
            </p>
            <div className="progress mt-5.5">
              <div className="progress__track h-[3px] rounded-full bg-line overflow-hidden">
                <div
                  className="progress__fill h-full rounded-full bg-gradient-to-r from-blue to-blue-bright"
                  style={{ width: '18%', transformOrigin: 'left' }}
                />
              </div>
              <div className="progress__meta mt-2.25 flex justify-between text-[12px] text-ink-3">
                <span>Outline + 2 chapters</span>
                <span>18%</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
