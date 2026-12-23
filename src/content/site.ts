import type { StaticImageData } from 'next/image';

import algomapImg from '@/Assets/Projects/algomap.png';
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

export const site = {
  name: 'Colin Klich',
  email: 'hello@colinklich.com',
  resume: '/ColinKlichResume.pdf',
  links: {
    github: 'https://github.com/ColinKlich',
    youtube: 'https://youtube.com/@colinklich',
    instagram: 'https://instagram.com/colinklich',
    medium: 'https://medium.com/@colinklich23',
    amazon: 'https://www.amazon.com/stores/Colin-Klich/author/B0H9SF8QZC',
    alignlee: 'https://alignlee.com',
    twostrokemix: 'https://twostrokemix.org',
  },
};

export const navLinks = [
  { href: '#work', label: 'Work' },
  { href: '#books', label: 'Books' },
  { href: '#content', label: 'Content' },
  { href: '#saas', label: 'Hire me' },
  { href: '#about', label: 'About' },
];

export type Featured = {
  name: string;
  kicker: string;
  description: string;
  tags: string[];
  href: string;
  cta: string;
};

export const featured: Featured[] = [
  {
    name: 'Alignlee',
    kicker: 'Live · Free planning poker',
    description:
      'Planning poker for agile teams. Create a room in one click and share a link or a 6-character code. No signup, no participant limits, no paywall.',
    tags: ['TypeScript', 'React', 'Next.js', 'Solo build'],
    href: site.links.alignlee,
    cta: 'Visit Alignlee',
  },
  {
    name: 'twostrokemix',
    kicker: 'Live · Fuel mix calculator',
    description:
      'Enter any amount of gas and get the exact oil for 50:1, 40:1, 32:1, 25:1 or a custom ratio, plus mixing charts and small-engine guides.',
    tags: ['HTML', 'JavaScript', 'Calculator', 'Free to use'],
    href: site.links.twostrokemix,
    cta: 'Visit twostrokemix',
  },
];

export type Project = {
  title: string;
  description: string;
  image: StaticImageData;
  ghLink: string;
  demoLink?: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    title: 'AlgoMap',
    description:
      'Visualize and compare pathfinding algorithms like A*, Dijkstra, and BFS on real OpenStreetMap data. The map front end routes requests through Tailscale to my locally hosted Kubernetes cluster, which does the processing.',
    image: algomapImg,
    ghLink: 'https://github.com/ColinKlich/AlgoMap',
    demoLink: 'https://algomap.colinklich.com',
    tags: ['OpenStreetMap', 'Tailscale', 'Kubernetes', 'Algorithms'],
  },
  {
    title: 'DocScribe',
    description:
      'Obsidian plugin that turns an uploaded PDF or PowerPoint into clear, organized notes using an LLM.',
    image: docscribeImg,
    ghLink: 'https://github.com/ColinKlich/DocScribe',
    tags: ['Obsidian', 'TypeScript', 'LLM'],
  },
  {
    title: 'Aegis',
    description:
      'C++ security scanner that detects sophisticated threats on Windows using several detection techniques through Windows APIs.',
    image: aegisImg,
    ghLink: 'https://github.com/ColinKlich/Aegis',
    tags: ['C++', 'Security', 'Windows'],
  },
  {
    title: 'Homelab',
    description: 'A playground for AI, servers, networking, and automation.',
    image: homelabImg,
    ghLink: 'https://github.com/ColinKlich/homelab',
    tags: ['AI', 'Networking', 'Automation'],
  },
  {
    title: 'Petfindr',
    description:
      'Full-stack app that helps people find missing pets. Next.js, Clerk auth, Convex, Cloudinary, hosted on Vercel.',
    image: petfindrImg,
    ghLink: 'https://github.com/ColinKlich/Petfindr',
    demoLink: 'https://petfindr.vercel.app/',
    tags: ['Next.js', 'Convex', 'Clerk'],
  },
  {
    title: 'Unsloth LLM Finetuning',
    description:
      'An LLM fine-tuned on real-estate data to demonstrate Unsloth, served with Ollama.',
    image: unslothImg,
    ghLink: 'https://github.com/ColinKlich/Unsloth-llm',
    tags: ['Unsloth', 'Ollama', 'Fine-tuning'],
  },
  {
    title: 'Excel Column Comparator',
    description:
      'Automates data comparison across Excel files with similarity scoring and detailed reports.',
    image: excelBotImg,
    ghLink: 'https://github.com/ColinKlich/Excel-Column-Comparator',
    tags: ['Python', 'Excel', 'Automation'],
  },
  {
    title: 'Natours',
    description:
      'Tour booking platform with a secure REST API on Node.js, Express, and MongoDB, with auth and booking management.',
    image: natoursImg,
    ghLink: 'https://github.com/ColinKlich/Natours',
    demoLink: 'https://www.natours.dev/',
    tags: ['Node.js', 'Express', 'MongoDB'],
  },
  {
    title: 'Traffic / Weather Dashboard',
    description:
      'Real-time traffic and weather analytics for Alabama commuters, built with React and public APIs.',
    image: trafficImg,
    ghLink: 'https://github.com/ColinKlich/Traffic-Weather-Dashboard',
    demoLink: 'https://colinklich.github.io/Traffic-Weather-Dashboard/',
    tags: ['React', 'APIs', 'Dashboard'],
  },
  {
    title: 'Self-Driving Car JS',
    description:
      'Browser self-driving car simulation in vanilla JavaScript with sensors and a small neural network.',
    image: drivingImg,
    ghLink: 'https://github.com/ColinKlich/Self-Driving-Car-JS/',
    demoLink: 'https://colinklich.github.io/Self-Driving-Car-JS/',
    tags: ['JavaScript', 'AI', 'Canvas'],
  },
  {
    title: 'Blockchain & Cryptocurrency',
    description:
      'End-to-end blockchain wallet: React front end, Node/Express back end, signed transactions.',
    image: blockchainImg,
    ghLink: 'https://github.com/ColinKlich/Blockchain',
    demoLink: 'https://blockchain-topaz.vercel.app/',
    tags: ['Blockchain', 'React', 'Node.js'],
  },
  {
    title: 'Webscraper',
    description:
      'Scraping toolkit using Scrapy, Selenium, and BeautifulSoup for research and analytics.',
    image: scraperImg,
    ghLink: 'https://github.com/ColinKlich/Webscraper',
    tags: ['Python', 'Scrapy', 'Selenium'],
  },
  {
    title: 'Scrappy LLM',
    description:
      'A large language model built from scratch, inspired by Llama 2.',
    image: llamaImg,
    ghLink: 'https://github.com/ColinKlich/scrappyLLM',
    tags: ['LLM', 'Python', 'From scratch'],
  },
  {
    title: 'ML Training',
    description:
      'Regression models and neural networks applied to real-world problems.',
    image: nvdaImg,
    ghLink: 'https://github.com/ColinKlich/ML-Training',
    tags: ['Machine learning', 'Python'],
  },
];

export const books = [
  {
    status: 'Drafting',
    title: "The Builder's Ledger",
    premise:
      'Personal finance for people who build things. How engineers and indie creators can think about money, risk and leverage without turning their life into a spreadsheet.',
    excerpt: 'The first dollar you earn is a tool. The first dollar you keep is a decision.',
    progress: 42,
    progressLabel: 'Chapter 6 of 14',
  },
  {
    status: 'Outlining',
    title: 'Shipping Small',
    premise:
      'A field guide to side projects that actually get finished. Short chapters on scope, momentum, and the psychology of shipping something nobody asked for.',
    excerpt:
      "Every side project dies at the same place: the gap between 'this is fun' and 'this is work'.",
    progress: 18,
    progressLabel: 'Outline + 2 chapters',
  },
];

export const videos = [
  { title: "I built an AI tool in a weekend. Here's what broke", meta: 'Tech · 12 min', hue: 'a' },
  { title: 'Personal finance for engineers: the only 3 numbers that matter', meta: 'Finance · 18 min', hue: 'b' },
  { title: 'What building two products taught me about burnout', meta: 'Life · 9 min', hue: 'c' },
];

export const igTiles = ['AI', 'Money', 'Build log', 'Tech', 'Life', 'Lessons'];
