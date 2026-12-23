const steps = [
  { n: '01', title: 'Discovery', body: 'We get clear on the problem, the user, and what "working" means.' },
  { n: '02', title: 'Build', body: 'I design and ship the product end to end. No hand-offs, no telephone game.' },
  { n: '03', title: 'Launch', body: 'We ship it, measure it, and iterate on what the data actually says.' },
];

export default function SaaS() {
  return (
    <section className="section section--tight" id="saas" aria-labelledby="saas-title">
      <div className="wrap">
        <div className="saas glass" data-reveal>
          <div className="saas__top">
            <div>
              <p className="eyebrow">Available for work</p>
              <h2 id="saas-title">Need a custom SaaS built?</h2>
              <p>
                I&apos;m taking on one custom SaaS build for the right client. If you have a real
                problem, a clear user, and the patience to build it properly, I&apos;d like to hear
                about it.
              </p>
            </div>
            <div className="saas__cta">
              <a className="btn btn--solid" href="#contact">
                Start a conversation
              </a>
              <a className="btn btn--ghost" href="#work">
                See past work
              </a>
            </div>
          </div>

          <ol className="steps">
            {steps.map((s) => (
              <li key={s.n} className="step">
                <span className="step__n" aria-hidden="true">
                  {s.n}
                </span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
