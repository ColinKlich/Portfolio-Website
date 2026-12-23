'use client';

import Link from 'next/link';

export default function About() {
  return (
    <section className="section py-30" id="about">
      <div className="wrap relative z-2">
        <div className="about grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          <div className="sec-head z-2" data-reveal>
            <div className="eyebrow mb-4.5">About</div>
            <h2 className="h2">The person behind the projects.</h2>
          </div>

          <div className="about__body z-2" data-reveal>
            <p>
              I&apos;m a <strong className="text-ink font-semibold">software engineer</strong>
              who can&apos;t seem to stop starting things. I&apos;ve built and shipped two live
              products, I&apos;m writing two books, and I make content about the stuff I&apos;m
              actually working through.
            </p>
            <p className="mt-4.5 text-ink-2 text-[16.5px]">
              I&apos;m a security-focused software engineer from{' '}
              <strong className="text-ink font-semibold">Nashville, TN</strong>. I studied both
              <strong className="text-ink font-semibold">Computer Science and Finance</strong> at
              the University of Alabama, which gave me a unique perspective on how
              critical systems are built and managed. I&apos;ve always been fascinated by the
              challenge of securing complex systems, which led me to specialize in
              cybersecurity. I enjoy diving deep into security-first architectures,
              building automated security frameworks, and developing solutions that
              are not only secure but also efficient and scalable. I believe the best
              security is built-in, not bolted on.
            </p>
            <p className="mt-4.5 text-ink-2 text-[16.5px]">
              The through-line is{' '}
              <strong className="text-ink font-semibold">learning in public</strong>.
              When I hit a problem — technical, financial, or just the ordinary kind —
              I turn it into something useful for other people. That&apos;s the whole brand:
              educational, but never boring.
            </p>
            <p className="mt-4.5 text-ink-2 text-[16.5px]">
              Right now I&apos;m splitting my time between{' '}
              <strong className="text-ink font-semibold">Alignlee</strong>,
              <strong className="text-ink font-semibold">twostrokemix</strong>, the books, and
              the content. And yes, I&apos;m taking on one custom SaaS project if it&apos;s
              the right fit.
            </p>
            <p className="mt-4.5 text-ink-2 text-[16.5px]">
              My books are available on{' '}
              <a
                href="https://www.amazon.com/stores/Colin-Klich/author/B0H9SF8QZC"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-bright font-semibold hover:underline"
              >
                Amazon
              </a>
              .
            </p>

            <div className="quote glass p-6 rounded-[32px] mt-6 border-l-4 border-blue-bright" data-glass data-reveal>
              <p className="text-ink-2 text-[15px] italic leading-[1.6] mb-2">
                &ldquo;Security is not a product, but a process.&rdquo;
              </p>
              <p className="text-ink text-xs font-semibold tracking-wider uppercase">
                — Bruce Schneier
              </p>
            </div>

            <div className="activities mt-6" data-reveal>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-3 mb-3">
                When I&apos;m not building
              </h3>
              <ul className="list-disc list-inside space-y-2 text-ink-2 text-[15px]">
                <li>Going outdoors — sailing, hiking, backpacking</li>
                <li>Playing instruments</li>
                <li>Playing games</li>
              </ul>
            </div>

            <div className="stats flex gap-8.5 mt-8.5 flex-wrap">
              <div>
                <div className="stat__n text-[26px] font-semibold letter-spacing-tight">2</div>
                <div className="stat__l mt-0.5 text-[12.5px] text-ink-3">
                  Live products
                </div>
              </div>
              <div>
                <div className="stat__n text-[26px] font-semibold letter-spacing-tight">2</div>
                <div className="stat__l mt-0.5 text-[12.5px] text-ink-3">
                  Books in progress
                </div>
              </div>
              <div>
                <div className="stat__n text-[26px] font-semibold letter-spacing-tight">
                  13+
                </div>
                <div className="stat__l mt-0.5 text-[12.5px] text-ink-3">
                  Archived projects
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
