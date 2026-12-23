'use client';

import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Work from '@/components/Work';
import Books from '@/components/Books';
import ContentHub from '@/components/ContentHub';
import SaaS from '@/components/SaaS';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import R1Rig from '@/components/R1Rig';
import TachHUD from '@/components/TachHUD';
import Rail from '@/components/Rail';
import Slipstream from '@/components/Slipstream';
import Ambient from '@/components/Ambient';
import Grain from '@/components/Grain';
import ScrollReveal from '@/components/ScrollReveal';
import AnimationController from '@/components/AnimationController';

export default function Page() {
  useEffect(() => {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear().toString();
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative z-10">
      <Ambient />
      <Grain />
      <R1Rig />
      <Rail />
      <TachHUD />
      <Slipstream />
      <AnimationController />

      <Navbar />

      <main id="top">
        <ScrollReveal>
          <Hero />
          <Work />
          <Books />
          <ContentHub />
          <SaaS />
          <About />
          <Contact />
        </ScrollReveal>
      </main>

      <Footer />
    </div>
  );
}
