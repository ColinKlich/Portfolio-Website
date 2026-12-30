import type { Metadata } from 'next';
import Ride from '@/components/Ride';
import Effects from '@/components/Effects';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Work from '@/components/Work';
import Books from '@/components/Books';
import ContentHub from '@/components/ContentHub';
import SaaS from '@/components/SaaS';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { AMAZON_AUTHOR_URL, SITE_URL, serializeJsonLd } from '@/content/books';
import { site } from '@/content/site';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default function Page() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: site.name,
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#author`,
        name: site.name,
        url: SITE_URL,
        sameAs: [
          AMAZON_AUTHOR_URL,
          site.links.github,
          site.links.youtube,
          site.links.instagram,
          site.links.medium,
        ],
        jobTitle: 'Software Engineer & Author',
      },
    ],
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Ride />
      <Effects />

      <div className="page">
        <Navbar />
        <main id="main" tabIndex={-1}>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
          />
          <Hero />
          <Work />
          <Books />
          <ContentHub />
          <SaaS />
          <About />
          <Contact />
        </main>
      </div>
      <Footer />
    </>
  );
}
