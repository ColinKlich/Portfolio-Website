'use client';

import Link from 'next/link';
import Image from 'next/image';

// Project images (from old Vite site)
import natoursImg from '@/Assets/Projects/natours.png';
import trafficImg from '@/Assets/Projects/traffic-dashboard.png';
import petfindrImg from '@/Assets/Projects/petfindr.png';
import drivingImg from '@/Assets/Projects/self-drive.png';
import blockchainImg from '@/Assets/Projects/blockchain.png';
import scraperImg from '@/Assets/Projects/scraper.png';
import excelBotImg from '@/Assets/Projects/excel_bot.png';
import llamaImg from '@/Assets/Projects/llama.png';
import nvdaImg from '@/Assets/Projects/nvda.png';
import homelabImg from '@/Assets/Projects/homelab.png';
import unslothImg from '@/Assets/Projects/unsloth.png';
import docscribeImg from '@/Assets/Projects/docscribe.png';
import aegisImg from '@/Assets/Projects/aegis.png';

type Project = {
  title: string;
  description: string;
  image: string;
  ghLink: string;
  demoLink?: string;
  tags: string[];
};

const projects: Project[] = [
  {
    title: 'DocScribe',
    description:
      'An Obsidian plugin that lets you upload a PDF or PowerPoint (PPTX) file and automatically converts it into clear, organized notes using a Large Language Model (LLM). Built with TypeScript and various LLM APIs.',
    image: docscribeImg,
    ghLink: 'https://github.com/ColinKlich/DocScribe',
    demoLink: undefined,
    tags: ['Obsidian', 'TypeScript', 'LLM', 'Plugin'],
  },
  {
    title: 'Aegis',
    description:
      'Aegis is a C++ security scanner designed to detect sophisticated threats on Windows systems by leveraging multiple detection techniques through Windows APIs.',
    image: aegisImg,
    ghLink: 'https://github.com/ColinKlich/Aegis',
    demoLink: undefined,
    tags: ['C++', 'Security', 'Windows', 'Scanner'],
  },
  {
    title: 'Homelab',
    description:
      'A playground for all things AI, servers, networking, and automation.',
    image: homelabImg,
    ghLink: 'https://github.com/ColinKlich/homelab',
    demoLink: undefined,
    tags: ['Homelab', 'AI', 'Networking', 'Automation'],
  },
  {
    title: 'Petfindr',
    description:
      'A full stack web application designed to help users find their missing pets. Built with Next.js, Clerk for authentication, Convex for database, Cloudinary for image storage, and hosted on Vercel. A side project under active development.',
    image: petfindrImg,
    ghLink: 'https://github.com/ColinKlich/Petfindr',
    demoLink: 'https://petfindr.vercel.app/',
    tags: ['Next.js', 'Clerk', 'Convex', 'Cloudinary', 'Vercel'],
  },
  {
    title: 'Unsloth LLM Finetuning',
    description:
      'An LLM finetuned on real estate data to demonstrate Unsloth’s capabilities. Built using Unsloth and Ollama.',
    image: unslothImg,
    ghLink: 'https://github.com/ColinKlich/Unsloth-llm',
    demoLink: undefined,
    tags: ['Unsloth', 'Ollama', 'LLM', 'Finetuning'],
  },
  {
    title: 'Excel Column Comparator Bot',
    description:
      'Automates data comparison across Excel files using a custom algorithm. Delivers similarity scoring and detailed reporting for business workflows.',
    image: excelBotImg,
    ghLink: 'https://github.com/ColinKlich/Excel-Column-Comparator',
    demoLink: undefined,
    tags: ['Python', 'Excel', 'Automation', 'Data'],
  },
  {
    title: 'Natours',
    description:
      'Full-stack tour booking platform with a secure REST API, built on Node.js, Express, and MongoDB. Features user authentication, booking management, and a modern UI.',
    image: natoursImg,
    ghLink: 'https://github.com/ColinKlich/Natours',
    demoLink: 'https://www.natours.dev/',
    tags: ['Node.js', 'Express', 'MongoDB', 'Full-stack'],
  },
  {
    title: 'Traffic/Weather Dashboard',
    description:
      'Interactive dashboard providing real-time traffic and weather analytics for Alabama commuters. Built with React and public APIs.',
    image: trafficImg,
    ghLink: 'https://github.com/ColinKlich/Traffic-Weather-Dashboard',
    demoLink: 'https://colinklich.github.io/Traffic-Weather-Dashboard/',
    tags: ['React', 'APIs', 'Dashboard', 'Alabama'],
  },
  {
    title: 'Self Driving Car JS',
    description:
      'Browser-based self-driving car simulation using vanilla JavaScript. Demonstrates pathfinding, sensor logic, and real-time AI in an interactive visual format.',
    image: drivingImg,
    ghLink: 'https://github.com/ColinKlich/Self-Driving-Car-JS/',
    demoLink: 'https://colinklich.github.io/Self-Driving-Car-JS/',
    tags: ['JavaScript', 'AI', 'Simulation', 'Canvas'],
  },
  {
    title: 'Full Stack Blockchain and Cryptocurrency',
    description:
      'End-to-end blockchain wallet app: React frontend and Node/Express backend. Implements secure transactions, blockchain logic, and a user-friendly interface for fintech.',
    image: blockchainImg,
    ghLink: 'https://github.com/ColinKlich/Blockchain',
    demoLink: 'https://blockchain-topaz.vercel.app/',
    tags: ['Blockchain', 'React', 'Node.js', 'Cryptocurrency'],
  },
  {
    title: 'Webscraper',
    description:
      'Suite of web scraping tools using Scrapy, Selenium, and BeautifulSoup. Automates data extraction for research, analytics, and business intelligence.',
    image: scraperImg,
    ghLink: 'https://github.com/ColinKlich/Webscraper',
    demoLink: undefined,
    tags: ['Scrapy', 'Selenium', 'BeautifulSoup', 'Python'],
  },
  {
    title: 'Scrappy LLM',
    description:
      'Large Language Model (LLM) built from scratch, inspired by Llama 2. Showcases deep learning, model architecture, and hands-on AI engineering.',
    image: llamaImg,
    ghLink: 'https://github.com/ColinKlich/scrappyLLM',
    demoLink: undefined,
    tags: ['LLM', 'Python', 'Deep Learning', 'From Scratch'],
  },
  {
    title: 'ML Training',
    description:
      'Hands-on machine learning projects: regression models and neural networks for real-world problem solving. Emphasizes practical ML skills and experimentation.',
    image: nvdaImg,
    ghLink: 'https://github.com/ColinKlich/ML-Training',
    demoLink: undefined,
    tags: ['Machine Learning', 'Python', 'Neural Networks'],
  },
];

export default function Work() {
  return (
    <section className="section py-30" id="work">
      <div className="wrap relative z-2">
        <div className="sec-head">
          <div className="eyebrow mb-4.5" data-reveal>
            Side projects
          </div>
          <h2 className="h2 mb-4" data-reveal>
            Things I&apos;ve shipped.
          </h2>
          <p className="lede mt-4" data-reveal>
            Two live products, a dozen archived projects, and whatever I&apos;m
            breaking at the moment.
          </p>
        </div>

        <div className="work-grid grid gap-4.5 mt-11">
          {/* Alignlee — feature */}
          <article
            className="feature glass p-7.5 rounded-[32px] grid grid-cols-1fr auto gap-7 items-center transition-transform duration-500 hover:-translate-y-[3px]"
            data-glass
            data-reveal
          >
            <div>
              <h3 className="text-[clamp(22px,2.6vw,30px)] letter-spacing-tight">
                Alignlee
              </h3>
              <p className="mt-2.5 text-ink-2 text-[15.5px] max-w-52ch">
                Free online planning poker for agile teams. Create a room in one
                click; participants join with a link or 6-character code. No
                signup, no participant limits, no paywall.
              </p>
              <div className="tags flex flex-wrap gap-1.75 mt-4.5">
                <span className="tag">TypeScript</span>
                <span className="tag">React</span>
                <span className="tag">Next.js</span>
                <span className="tag">Free to use</span>
                <span className="tag">Solo build</span>
              </div>
            </div>
            <div className="feature__cta flex flex-col gap-2 items-end">
              <Link
                href="https://alignlee.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--solid"
              >
                Visit Alignlee ↗
              </Link>
            </div>
          </article>

          {/* twostrokemix — feature */}
          <article
            className="feature glass p-7.5 rounded-[32px] grid grid-cols-1fr auto gap-7 items-center transition-transform duration-500 hover:-translate-y-[3px]"
            data-glass
            data-reveal
            style={{ marginTop: '18px' }}
          >
            <div>
              <h3 className="text-[clamp(22px,2.6vw,30px)] letter-spacing-tight">
                twostrokemix
              </h3>
              <p className="mt-2.5 text-ink-2 text-[15.5px] max-w-52ch">
                Free 2-stroke fuel and oil mix calculator. Enter any amount of
                gas and get the exact oil for 50:1, 40:1, 32:1, 25:1, 20:1,
                16:1 or custom ratios — plus mixing charts and small-engine
                guides.
              </p>
              <div className="tags flex flex-wrap gap-1.75 mt-4.5">
                <span className="tag">HTML</span>
                <span className="tag">JavaScript</span>
                <span className="tag">Calculator</span>
                <span className="tag">Free to use</span>
              </div>
            </div>
            <div className="feature__cta flex flex-col gap-2 items-end">
              <Link
                href="https://twostrokemix.org"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--solid"
              >
                Visit twostrokemix ↗
              </Link>
            </div>
          </article>

          {/* Old projects grid */}
          <div className="mt-16" data-reveal>
            <div className="sec-head">
              <div className="eyebrow mb-4.5 uppercase text-[11px] font-semibold tracking-wider text-ink-3">
                Archive
              </div>
              <h2 className="h2 mb-4">
                Projects from the archives.
              </h2>
              <p className="lede mt-4">
                Earlier builds spanning security, AI, full-stack web, and
                machine learning. Some are live demos, most are open source.
              </p>
            </div>
            <div className="projects-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4.5 mt-11">
              {projects.map((p) => (
                <article
                  key={p.title}
                  className="project-card glass p-6 rounded-[32px] flex flex-col transition-all duration-500 hover:-translate-y-[3px]"
                  data-glass
                  data-reveal
                >
                  <div className="project__image relative h-48 overflow-hidden rounded-[24px] mb-4 bg-line" aria-hidden="true">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-center"
                    />
                  </div>
                  <h3 className="text-[19px] letter-spacing-tight mb-2">
                    {p.title}
                  </h3>
                  <p className="text-ink-2 text-[14px] leading-[1.5] mb-4 flex-1">
                    {p.description}
                  </p>
                  <div className="tags flex flex-wrap gap-1.75 mb-4 auto">
                    {p.tags.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2.5 mt-auto">
                    <Link
                      href={p.ghLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--ghost btn--sm flex-1 text-center"
                    >
                      GitHub ↗
                    </Link>
                    {p.demoLink && (
                      <Link
                        href={p.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--glass btn--sm flex-1 text-center"
                      >
                        Demo ↗
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
