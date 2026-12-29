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
    amazon: 'https://www.amazon.com/author/colinklich',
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
    status: 'Published',
    title: "This Is Fine: The Absurdist's Guide to the Burning Room",
    cover: 'https://m.media-amazon.com/images/I/61m2n7YtrHL.jpg',
    premise:
      'Cultural criticism for people who cope by cracking the joke before the feeling lands. Drawing on Camus, Frankl, Dunbar, and KC Green, this is an absurdist guide to burnout, digital noise, and finding calm when the room is on fire.',
    excerpt:
      "Forty tragedies before breakfast, and your village-sized brain was never built to hold a single one of them.",
    progress: 100,
    progressLabel: 'Available on Amazon',
  },
  {
    status: 'Published',
    title: 'The Disgraced Son (Legacy Trilogy Book 1)',
    cover: 'https://m.media-amazon.com/images/I/819yhB5AegL.jpg',
    premise:
      "Book I of The Legacy Trilogy. Kael Ashenvane, son of an executed traitor, carries a blood oath to restore his house—or die trying. A complete three-book epic fantasy series.",
    excerpt:
      'His father died a traitor. Kael will make the name mean something else—or die wearing it.',
    progress: 100,
    progressLabel: 'Available on Amazon',
  },
  {
    status: 'Published',
    title: 'The Sea of Storms (Legacy Trilogy Book 2)',
    cover: 'https://m.media-amazon.com/images/I/81sSn-RNJlL.jpg',
    premise:
      "Book II of The Legacy Trilogy. The dragon-slayer legend is a lie, and the sea is the only place left to hide. A complete three-book epic fantasy series.",
    excerpt:
      'The dragon-slayer legend is a lie—and the sea is the only place left to hide from it.',
    progress: 100,
    progressLabel: 'Available on Amazon',
  },
  {
    status: 'Published',
    title: 'The Crown of Ashes (Legacy Trilogy Book 3)',
    cover: 'https://m.media-amazon.com/images/I/81LoeNiyvOL.jpg',
    premise:
      "Book III of The Legacy Trilogy—the epic conclusion. The dragon he never slew is alive, and it is hunting him.",
    excerpt: 'The dragon he never slew is alive, and it is hunting him.',
    progress: 100,
    progressLabel: 'Available on Amazon',
  },
  {
    status: 'Published',
    title: 'Worth More When You\'re Gone: The Quiet Economics of Being Invisible at Work',
    cover: 'https://m.media-amazon.com/images/I/71s-o2RP4WL.jpg',
    premise:
      'A look at the math and blind spots inside the conference room—what preventive work costs, and what it\'s worth when you\'re gone. For readers of Bullshit Jobs, Four Thousand Weeks, and Thinking in Bets.',
    excerpt:
      "The better you are at your job, the less anyone sees what it costs to keep the building running.",
    progress: 100,
    progressLabel: 'Available on Amazon',
  },
];

export const videos = [
  { title: "I built an AI tool in a weekend. Here's what broke", meta: 'Tech · 12 min', hue: 'a' },
  { title: 'Personal finance for engineers: the only 3 numbers that matter', meta: 'Finance · 18 min', hue: 'b' },
  { title: 'What building two products taught me about burnout', meta: 'Life · 9 min', hue: 'c' },
];

export const igTiles = ['AI', 'Money', 'Build log', 'Tech', 'Life', 'Lessons'];
