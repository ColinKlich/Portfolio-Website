import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BookOpen } from 'lucide-react';
import AmbientBackdrop from '@/components/AmbientBackdrop';
import Effects from '@/components/Effects';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { site } from '@/content/site';
import {
  AMAZON_AUTHOR_URL,
  LEGACY_TRILOGY_SUMMARY,
  SITE_URL,
  books,
  getBookAmazonCta,
  getBookAmazonUrl,
  getBooksByCategory,
  getSeriesBooks,
  serializeJsonLd,
} from '@/content/books';

export const metadata: Metadata = {
  title: 'Books by Colin Klich | Author, Epic Fantasy & Nonfiction',
  description:
    "Explore books by Colin Klich—including The Legacy Trilogy (complete three-book epic fantasy series), This Is Fine, and Worth More When You're Gone. Read opening excerpts and find every title on Amazon.",
  alternates: {
    canonical: '/books',
  },
  keywords: [
    'Colin Klich books',
    'Colin Klich author',
    'The Legacy Trilogy',
    'The Disgraced Son',
    'The Sea of Storms',
    'The Crown of Ashes',
    'This Is Fine',
    "Worth More When You're Gone",
  ],
  openGraph: {
    title: 'Books by Colin Klich | Author, Epic Fantasy & Nonfiction',
    description:
      "Read opening excerpts from Colin Klich's epic fantasy trilogy and cultural/workplace nonfiction, and find every title on Amazon.",
    url: `${SITE_URL}/books`,
    type: 'profile',
    images: [
      {
        url: 'https://m.media-amazon.com/images/I/819yhB5AegL.jpg',
        alt: 'The Disgraced Son (Legacy Trilogy Book 1) by Colin Klich',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Books by Colin Klich | Author, Epic Fantasy & Nonfiction',
    description:
      "Complete three-book epic fantasy series and nonfiction by Colin Klich. Read opening excerpts and shop on Amazon.",
  },
};

export default function BooksPage() {
  const trilogy = getSeriesBooks('legacy-trilogy');
  const nonfiction = getBooksByCategory('nonfiction');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/books#webpage`,
        url: `${SITE_URL}/books`,
        name: 'Books by Colin Klich',
        description:
          'Author hub featuring all published fiction and nonfiction books by Colin Klich, complete with opening excerpts and Amazon links.',
        mainEntity: {
          '@type': 'Person',
          '@id': `${SITE_URL}/#author`,
          name: site.name,
          url: `${SITE_URL}/books`,
          sameAs: [
            AMAZON_AUTHOR_URL,
            site.links.medium,
            site.links.youtube,
            site.links.instagram,
            site.links.github,
          ],
          description:
            'Author of The Legacy Trilogy, This Is Fine, and Worth More When You\'re Gone. Software engineer and writer based in Nashville, TN.',
        },
      },
      {
        '@type': 'ItemList',
        name: 'Books by Colin Klich',
        itemListOrder: 'https://schema.org/ItemListUnordered',
        numberOfItems: books.length,
        itemListElement: books.map((book, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `${SITE_URL}/books/${book.slug}`,
          name: book.title,
        })),
      },
      {
        '@type': 'BookSeries',
        name: 'The Legacy Trilogy',
        author: { '@id': `${SITE_URL}/#author` },
        description: LEGACY_TRILOGY_SUMMARY,
        hasPart: trilogy.map((book) => ({
          '@type': 'Book',
          name: book.shortTitle,
          position: book.series?.bookNumber,
          url: `${SITE_URL}/books/${book.slug}`,
          image: book.cover,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Books',
            item: `${SITE_URL}/books`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <AmbientBackdrop />
      <Effects />

      <div className="page">
        <Navbar />
        <main id="main" tabIndex={-1} className="subpage">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
          />

          <section className="author-hero" aria-labelledby="author-title">
            <div className="wrap">
              <nav className="crumbs" aria-label="Breadcrumb" data-enter>
                <Link href="/">Home</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Books</span>
              </nav>

              <div className="author-hero__grid">
                <div>
                  <p className="eyebrow" data-enter style={{ '--i': 0 } as React.CSSProperties}>
                    Author · Fiction &amp; Nonfiction
                  </p>
                  <h1
                    id="author-title"
                    className="author-hero__title"
                    data-enter
                    style={{ '--i': 1 } as React.CSSProperties}
                  >
                    Books by <em>{site.name}.</em>
                  </h1>
                  <p
                    className="author-hero__lede"
                    data-enter
                    style={{ '--i': 2 } as React.CSSProperties}
                  >
                    Epic fantasy about disgraced houses and stubborn oaths, alongside dry,
                    eyes-open nonfiction about burnout, digital noise, and the quiet math inside
                    modern work. Read an opening excerpt from any book before grabbing it on Amazon.
                  </p>
                  <div
                    className="hero__cta"
                    data-enter
                    style={{ '--i': 3 } as React.CSSProperties}
                  >
                    <a
                      className="btn btn--solid"
                      href={AMAZON_AUTHOR_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Amazon author page
                      <ArrowUpRight size={16} aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                    <a className="btn btn--glass" href="#legacy-trilogy">
                      Start The Legacy Trilogy
                    </a>
                    <a className="btn btn--ghost" href="#nonfiction">
                      Nonfiction
                    </a>
                  </div>
                </div>

                <aside
                  className="author-stats glass"
                  aria-label="Catalog overview"
                  data-enter
                  style={{ '--i': 4 } as React.CSSProperties}
                >
                  <div className="status__label">
                    <span>Catalog</span>
                    <span className="live">Available on Amazon</span>
                  </div>
                  <dl className="author-stats__grid">
                    <div className="stat">
                      <dt className="stat__l">Published books</dt>
                      <dd className="stat__n" style={{ margin: 0, order: -1 }}>
                        {books.length}
                      </dd>
                    </div>
                    <div className="stat">
                      <dt className="stat__l">Complete series</dt>
                      <dd className="stat__n" style={{ margin: 0, order: -1 }}>
                        1
                      </dd>
                    </div>
                    <div className="stat">
                      <dt className="stat__l">Total words</dt>
                      <dd className="stat__n" style={{ margin: 0, order: -1 }}>
                        420k+
                      </dd>
                    </div>
                  </dl>
                  <p className="author-stats__note">
                    Follow on Amazon for new releases across fantasy, cultural criticism, and
                    workplace nonfiction.
                  </p>
                </aside>
              </div>
            </div>
          </section>

          <section
            className="section section--tight"
            id="nonfiction"
            aria-labelledby="nonfiction-title"
          >
            <div className="wrap">
              <div className="sec-head">
                <p className="eyebrow" data-reveal>
                  Nonfiction
                </p>
                <h2 id="nonfiction-title" className="h2" data-reveal>
                  Essays &amp; quiet economics.
                </h2>
                <p className="lede" data-reveal>
                  Concrete artifacts before abstractions—written for people who notice how the
                  room actually works.
                </p>
              </div>

              <div className="books-catalog">
                {nonfiction.map((book) => (
                  <article key={book.slug} className="book-card glass lift" data-reveal>
                    <Link href={`/books/${book.slug}`} className="book-card__cover-link">
                      <img
                        src={book.cover}
                        alt={book.coverAlt}
                        width={220}
                        height={330}
                        loading="lazy"
                        decoding="async"
                      />
                    </Link>
                    <div className="book-card__body">
                      <div className="book-card__meta">
                        <span className="badge badge--inline">{book.genre}</span>
                        <span className="book-card__stat">
                          {book.wordCount} · {book.chapterCount}
                        </span>
                      </div>
                      <h3>
                        <Link href={`/books/${book.slug}`}>{book.shortTitle}</Link>
                      </h3>
                      {book.subtitle && <p className="book-card__sub">{book.subtitle}</p>}
                      <p className="book-card__premise">{book.premise}</p>
                      <blockquote className="book-card__quote">
                        &ldquo;{book.excerpt}&rdquo;
                      </blockquote>
                      <div className="book-card__actions">
                        <Link className="btn btn--solid btn--sm" href={`/books/${book.slug}`}>
                          <BookOpen size={15} aria-hidden="true" />
                          Read excerpt
                        </Link>
                        <a
                          className="btn btn--ghost btn--sm"
                          href={getBookAmazonUrl(book)}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {getBookAmazonCta(book)}
                          <ArrowUpRight size={15} aria-hidden="true" />
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section
            className="section section--tight"
            id="legacy-trilogy"
            aria-labelledby="trilogy-title"
          >
            <div className="wrap">
              <div className="sec-head sec-head--row">
                <div>
                  <p className="eyebrow" data-reveal>
                    Complete Epic Fantasy Series · ~334,000 words
                  </p>
                  <h2 id="trilogy-title" className="h2" data-reveal>
                    The Legacy Trilogy.
                  </h2>
                  <p className="lede" data-reveal>
                    {LEGACY_TRILOGY_SUMMARY}
                  </p>
                </div>
                <Link className="btn btn--solid" href="/books/the-disgraced-son" data-reveal>
                  Start with Book 1
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>

              <ol className="series-grid">
                {trilogy.map((book) => (
                  <li key={book.slug} className="series-card glass lift" data-reveal>
                    <Link href={`/books/${book.slug}`} className="series-card__cover">
                      <img
                        src={book.cover}
                        alt={book.coverAlt}
                        width={220}
                        height={330}
                        loading="lazy"
                        decoding="async"
                      />
                    </Link>
                    <div className="book-card__meta">
                      <span className="badge badge--inline">
                        Book {book.series?.bookNumber} of {book.series?.totalBooks}
                      </span>
                      <span className="book-card__stat">{book.wordCount}</span>
                    </div>
                    <h3>
                      <Link href={`/books/${book.slug}`}>{book.shortTitle}</Link>
                    </h3>
                    <p className="series-card__premise">{book.excerpt}</p>
                    <div className="book-card__actions">
                      <Link className="btn btn--solid btn--sm" href={`/books/${book.slug}`}>
                        Read excerpt
                      </Link>
                      <a
                        className="btn btn--ghost btn--sm"
                        href={getBookAmazonUrl(book)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Amazon
                        <ArrowUpRight size={14} aria-hidden="true" />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="section section--tight" aria-labelledby="author-bio-title">
            <div className="wrap">
              <div className="author-bio glass" data-reveal>
                <div>
                  <p className="eyebrow">About the author</p>
                  <h2 id="author-bio-title" className="h2">
                    {site.name}
                  </h2>
                </div>
                <div className="author-bio__text">
                  <p>
                    Colin Klich is a software engineer, writer, and creator based in Nashville,
                    Tennessee. He studied Computer Science and Finance at the University of
                    Alabama—a mix that shaped how he looks at systems, incentives, and the people
                    quietly holding them together.
                  </p>
                  <p>
                    Across epic fantasy, cultural criticism, and workplace nonfiction, his writing
                    favors concrete details over slogans, dry humor over smugness, and ending on
                    the real question instead of a tidy bow.
                  </p>
                  <div className="hero__cta">
                    <a
                      className="btn btn--solid"
                      href={AMAZON_AUTHOR_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Follow on Amazon
                      <ArrowUpRight size={16} aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                    <a
                      className="btn btn--ghost"
                      href={site.links.medium}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Read essays on Medium
                      <ArrowUpRight size={15} aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                    <Link className="btn btn--ghost" href="/#about">
                      More about Colin
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
      <Footer />
    </>
  );
}
