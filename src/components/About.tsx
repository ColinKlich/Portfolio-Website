import Link from 'next/link';
import { books, projects, site } from '@/content/site';

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="wrap about">
        <div className="about__aside sec-head">
          <p className="eyebrow" data-reveal>
            About
          </p>
          <h2 id="about-title" className="h2" data-reveal>
            The person behind the projects.
          </h2>
          <p className="lede" data-reveal>
            Security-focused software engineer from Nashville, TN. Computer Science and Finance at
            the University of Alabama.
          </p>
        </div>

        <div className="about__body glass" data-reveal>
          <p className="lead">
            I&apos;m a <strong>software engineer</strong> who can&apos;t stop starting things. I&apos;ve
            shipped two live products, I write books, and I make content about what I&apos;m actually
            working through.
          </p>
          <p>
            Studying both <strong>Computer Science and Finance</strong> gave me an odd, useful view
            of how critical systems get built and run. That curiosity pulled me into cybersecurity:
            security-first architectures, automated security frameworks, and solutions that are
            secure <em>and</em> efficient. The best security is built in, not bolted on.
          </p>
          <p>
            The through-line is <strong>learning in public</strong>. When I hit a problem, whether
            technical, financial, or the ordinary kind, I turn it into something useful for other
            people.
          </p>
          <p>
            Right now I&apos;m splitting time between <strong>Alignlee</strong>,{' '}
            <strong>twostrokemix</strong>, the{' '}
            <Link className="text-link" style={{ display: 'inline', minHeight: 0 }} href="/books">
              books
            </Link>
            , and the content. Every published title is on{' '}
            <a
              className="text-link"
              style={{ display: 'inline', minHeight: 0 }}
              href={site.links.amazon}
              target="_blank"
              rel="noopener noreferrer"
            >
              Amazon
            </a>
            .
          </p>

          <dl className="stats">
            <div className="stat">
              <dt className="stat__l">Live products</dt>
              <dd className="stat__n" style={{ margin: 0, order: -1 }}>
                2
              </dd>
            </div>
            <div className="stat">
              <dt className="stat__l">Books</dt>
              <dd className="stat__n" style={{ margin: 0, order: -1 }}>
                {books.length}
              </dd>
            </div>
            <div className="stat">
              <dt className="stat__l">Archived builds</dt>
              <dd className="stat__n" style={{ margin: 0, order: -1 }}>
                {projects.length}
              </dd>
            </div>
          </dl>

          <p className="about__sub">When I&apos;m not building</p>
          <ul className="tags" aria-label="Hobbies">
            <li className="tag">Sailing</li>
            <li className="tag">Hiking &amp; backpacking</li>
            <li className="tag">Playing instruments</li>
            <li className="tag">Games</li>
          </ul>

          <blockquote className="about__quote">
            <p>&ldquo;Security is not a product, but a process.&rdquo;</p>
            <footer>Bruce Schneier</footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
