export type ProjectCategory = 'all' | 'commerce' | 'devtools' | 'civic';

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  role: string;
  period: string;
  visibility: 'Live Production' | 'Public Project' | 'Private Project';
  category: Exclude<ProjectCategory, 'all'>;
  liveUrl?: string;
  repoUrl?: string;
  summary: string;
  highlights: string[];
  stack: string[];
  metrics?: { label: string; value: string }[];
  featured: boolean;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location?: string;
  type: 'work' | 'product' | 'leadership';
  bullets: string[];
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  items: string[];
}

export const PROFILE = {
  name: 'Ifeoluwa Ajogbeje',
  shortName: 'Ifeoluwa',
  handle: 'hefeholuwa',
  role: 'Full-Stack / Product Developer',
  location: 'Lagos, Nigeria',
  email: 'ajogbejei@gmail.com',
  phone: '+234 814 657 9323',
  whatsappUrl: 'https://wa.me/2348146579323',
  githubUrl: 'https://github.com/hefeholuwa',
  avatarUrl: 'https://avatars.githubusercontent.com/u/39457380?v=4',
  linkedinUrl: 'https://www.linkedin.com/in/ajogbeje-ifeoluwa/',
  xUrl: 'https://x.com/hefeh_oluwa',
  cvUrl: `${import.meta.env.BASE_URL}Ifeoluwa-Ajogbeje-CV.pdf`,
  headline: 'Building & shipping complete web platforms from zero to production.',
  subheadline:
    'Full-stack product developer working AI-assisted to ship real-world commerce infrastructure, developer tooling, civic-scale data apps, and OAuth 2.1 MCP servers. Sole builder of Storelo, and Computer Science educator at secondary school level.',
};

export const HERO_STATS = [
  { value: '6', label: 'Shipped Platforms', detail: 'Commerce, DevTools & Civic' },
  { value: '194', label: 'Storelo Commits', detail: 'Sole builder, live in prod' },
  { value: '111', label: 'DB Migrations', detail: 'MySQL/MariaDB & SQLite' },
  { value: '163', label: 'Test Files & CI', detail: 'GitHub Actions verified' },
  { value: '176,846', label: 'Polling Units', detail: 'NaijaVote 2027 dataset' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'storelo',
    title: 'Storelo',
    tagline: 'Multi-merchant WhatsApp commerce platform for Nigerian & African sellers',
    role: 'Sole Builder',
    period: 'Jun 2026 – Present',
    visibility: 'Live Production',
    category: 'commerce',
    liveUrl: 'https://storelo.com.ng',
    summary:
      'Built end-to-end as a sole builder working AI-assisted: a live multi-tenant commerce engine powering subdomain storefronts, WhatsApp-first cart checkout, merchant operations, programmatic SEO, and a native OAuth 2.1 Model Context Protocol (MCP) server for AI assistants.',
    highlights: [
      'Multi-merchant architecture: subdomain storefronts, custom domains, catalog, variants & stock, WhatsApp-first cart checkout, orders, customer CRM, invoices, and delivery zones.',
      'Revenue & growth tooling: coupons, gift cards, store credits, wholesale pricing, and sales-page funnels with pixel support.',
      'Platform operations: billing plans, wallet & webhooks, admin CRM, support tickets, seller verification, analytics, programmatic SEO, sitemaps, and Google Merchant feed.',
      'Native MCP server with OAuth 2.1 allowing AI assistants to manage catalog, inventory, orders, sales, and blog content with idempotency and audit logs.',
    ],
    stack: ['PHP', 'MySQL / MariaDB', 'JavaScript', 'CSS', 'MCP + OAuth 2.1', 'GitHub Actions CI'],
    metrics: [
      { label: 'Commits', value: '194' },
      { label: 'Migrations', value: '111' },
      { label: 'Test Files', value: '163' },
    ],
    featured: true,
  },
  {
    id: 'pagedock',
    title: 'PageDock',
    tagline: 'Free HTML hosting with AI editing, form capture, and MCP + CLI management',
    role: 'Creator & Maintainer',
    period: 'Public Project',
    visibility: 'Public Project',
    category: 'devtools',
    liveUrl: 'https://pagedock.onrender.com',
    repoUrl: 'https://github.com/hefeholuwa/pagedock',
    summary:
      'Lightweight developer hosting platform built with PHP 8.5 and SQLite for deploying static HTML & ZIP bundles instantly, complete with built-in form capture, in-browser editing, encrypted API keys, and programmatic control via CLI and MCP.',
    highlights: [
      'Authentication, single-file & ZIP archive hosting, built-in form submission capture, and an integrated browser editor interface.',
      'Encrypted API-key management paired with native MCP and command-line tools for managing hosted pages from terminals or AI agents.',
    ],
    stack: ['PHP 8.5', 'SQLite', 'MCP Tools', 'CLI', 'API-Key Encryption'],
    featured: true,
  },
  {
    id: 'contrastcraft',
    title: 'ContrastCraft',
    tagline: 'Accessibility & design-token workbench for WCAG 2.2, APCA, and OKLCH',
    role: 'Creator & Maintainer',
    period: 'Public Project',
    visibility: 'Public Project',
    category: 'devtools',
    repoUrl: 'https://github.com/hefeholuwa/contrastcraft',
    summary:
      'Precision color and typography workbench engineered in TypeScript to evaluate WCAG 2.2 and APCA perceptual contrast, manipulate OKLCH color spaces, simulate color-vision deficiency, and generate fluid typography scales.',
    highlights: [
      'Dual contrast scoring (WCAG 2.2 ratios + APCA Lc values), OKLCH perceptual color controls, and color-vision-deficiency simulation.',
      'Fluid typography scale calculator backed by automated tests, GitHub Actions CI, and continuous publishing via GitHub Pages.',
    ],
    stack: ['TypeScript', 'WCAG 2.2 / APCA', 'OKLCH', 'Automated Tests', 'GitHub Pages CI'],
    featured: true,
  },
  {
    id: 'naijavote',
    title: 'NaijaVote 2027',
    tagline: 'Non-partisan voter education & national polling-unit locator across Nigeria',
    role: 'Creator & Maintainer',
    period: 'Public Project',
    visibility: 'Public Project',
    category: 'civic',
    liveUrl: 'https://naija-vote-2027.vercel.app',
    repoUrl: 'https://github.com/hefeholuwa/naija-vote-2027',
    summary:
      'National-scale civic web application built with Next.js and TypeScript, indexing Nigeria’s complete electoral geography in a fast, accessible, multilingual interface.',
    highlights: [
      'Covers 37 states (including FCT), 774 local government areas, 8,809 registration wards, and 176,846 polling units.',
      'Multilingual interface designed for clarity and low-bandwidth accessibility across diverse Nigerian voter demographics.',
    ],
    stack: ['Next.js', 'TypeScript', 'Multilingual UI', 'Civic Dataset'],
    metrics: [
      { label: 'States', value: '37' },
      { label: 'LGAs', value: '774' },
      { label: 'Wards', value: '8,809' },
      { label: 'Polling Units', value: '176,846' },
    ],
    featured: true,
  },
  {
    id: 'speaklife',
    title: 'SpeakLife',
    tagline: 'Scripture confession & faith platform powered by Supabase Realtime & Edge Functions',
    role: 'Full-Stack Builder',
    period: 'Private Project',
    visibility: 'Private Project',
    category: 'civic',
    liveUrl: 'https://speaklife-roan.vercel.app',
    summary:
      'Modern full-stack web application built on Next.js 16 and React 19 with Supabase Auth, Postgres, Realtime subscriptions, and Edge Functions—protected by automated GitHub Actions CI checks.',
    highlights: [
      'Real-time scripture confession experience backed by Supabase Auth, Row-Level Security on Postgres, and serverless Edge Functions.',
      'Continuous integration pipeline on GitHub Actions running build and deployment verification checks.',
    ],
    stack: ['Next.js 16', 'React 19', 'Supabase', 'Tailwind CSS', 'GitHub Actions CI'],
    featured: false,
  },
  {
    id: 'giftme',
    title: 'Giftme',
    tagline: 'Digital gifting platform with seamless Paystack payment integration',
    role: 'Product Developer',
    period: 'Private Project',
    visibility: 'Private Project',
    category: 'commerce',
    summary:
      'TypeScript-powered gifting web platform integrating Paystack checkout flows, transaction verification, and clean recipient experiences.',
    highlights: [
      'End-to-end TypeScript architecture tailored for Nigerian digital gifting workflows.',
      'Secure Paystack payment initiation, callback verification, and transaction handling.',
    ],
    stack: ['TypeScript', 'Paystack', 'Payments Integration'],
    featured: false,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Languages',
    subtitle: 'Strongly typed & server-ready foundations',
    items: ['TypeScript', 'JavaScript', 'PHP (up to 8.5)', 'Python', 'HTML5', 'CSS3'],
  },
  {
    title: 'Frameworks & UI',
    subtitle: 'Accessible, responsive component systems',
    items: ['React (incl. 19)', 'Next.js (incl. 16)', 'Vite', 'Tailwind CSS', 'WordPress'],
  },
  {
    title: 'Data & Backend',
    subtitle: 'Schema design, migrations & APIs',
    items: ['MySQL / MariaDB', 'SQLite', 'Supabase / Postgres', 'Convex', 'REST APIs'],
  },
  {
    title: 'AI, Auth & Integrations',
    subtitle: 'Agentic protocols, payments & discoverability',
    items: ['MCP Servers', 'OAuth 2.1', 'Paystack', 'Programmatic SEO', 'Webhooks'],
  },
  {
    title: 'Engineering Practice',
    subtitle: 'Shipping safely at solo-founder speed',
    items: ['Git & GitHub', 'GitHub Actions CI', 'Automated Testing', 'Idempotency & Audit Logs'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Sole Builder — Storelo',
    organization: 'storelo.com.ng',
    period: 'Jun 2026 – Present',
    location: 'Lagos, Nigeria',
    type: 'product',
    bullets: [
      'Architected, built, and deployed a live multi-merchant WhatsApp commerce platform serving Nigerian and African sellers.',
      'Shipped 194 commits, 111 database migrations, 163 automated test files, CI pipelines, and a native OAuth 2.1 MCP server.',
    ],
  },
  {
    role: 'Computer Science Subject & Class Teacher',
    organization: 'The Truth Academy — Secondary School',
    period: '2024 – Present',
    location: 'Nigeria',
    type: 'work',
    bullets: [
      'Teach Computer Science curriculum to secondary school students, translating technical concepts into clear mental models.',
      'Carry full class teacher responsibilities alongside subject instruction and student mentorship.',
    ],
  },
  {
    role: 'Team Lead',
    organization: 'The Pillars Prayer Network',
    period: 'Leadership & Ministry',
    location: 'Across Nigerian States (incl. Ekiti State)',
    type: 'leadership',
    bullets: [
      'Coordinate prayer programmes, sponsorship appeals, and ministry communications across teams.',
      'Lead and support ministry engagements at special programmes across multiple Nigerian states.',
    ],
  },
  {
    role: 'Student Ambassador',
    organization: 'Whogohost',
    period: 'Feb 2018 – Jul 2019',
    location: 'Lagos, Nigeria',
    type: 'work',
    bullets: [
      'Represented one of Nigeria’s largest web hosting providers on campus, connecting students and builders to web infrastructure.',
    ],
  },
];
