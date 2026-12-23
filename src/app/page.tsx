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

export default function Page() {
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
