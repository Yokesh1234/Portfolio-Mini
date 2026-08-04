import { Project, Skill, ExperienceItem, Testimonial, StatItem } from '../types';

export const PERSONAL_INFO = {
  name: 'Alex Rivera',
  title: 'Lead Full Stack Engineer & UI Architect',
  headline: 'Designing Beautiful Digital Experiences.',
  subtitle: 'I build modern web applications focused on performance, user experience, and clean design.',
  bio: 'Passionate software architect with over 5 years of experience building high-impact web products, scalable backend systems, and polished design systems for startups and Fortune 500 companies.',
  email: 'alex.rivera@example.com',
  location: 'San Francisco, CA',
  availability: 'Available for Select Projects & Consulting',
  resumeUrl: '#resume',
  socials: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
    dribbble: 'https://dribbble.com',
    email: 'mailto:alex.rivera@example.com',
  },
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
  aboutImageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
};

export const STATS: StatItem[] = [
  { value: '50+', label: 'Projects Completed', subtext: 'Delivered production apps' },
  { value: '5+', label: 'Years Experience', subtext: 'In full stack engineering' },
  { value: '20+', label: 'Happy Clients', subtext: 'Global companies & startups' },
  { value: '99.9%', label: 'Uptime Standard', subtext: 'Performant architectures' },
];

export const SKILLS: Skill[] = [
  // Frontend
  { id: '1', name: 'React / Next.js', category: 'Frontend', level: 96, iconName: 'Code2', description: 'Server components, SSR, state management & hooks architecture', years: 5 },
  { id: '2', name: 'TypeScript', category: 'Frontend', level: 94, iconName: 'FileCode2', description: 'Strict typing, generic patterns, AST transformers & enterprise codebases', years: 5 },
  { id: '3', name: 'Tailwind CSS', category: 'Frontend', level: 98, iconName: 'Palette', description: 'Custom design systems, container queries & micro-interactions', years: 4 },
  { id: '4', name: 'Vue.js / Nuxt', category: 'Frontend', level: 85, iconName: 'Layers', description: 'Composition API, Pinia state & reactive interfaces', years: 3 },
  
  // Backend
  { id: '5', name: 'Node.js & Express', category: 'Backend', level: 92, iconName: 'Server', description: 'REST APIs, WebSockets, microservices & async job queues', years: 5 },
  { id: '6', name: 'PostgreSQL & Prisma', category: 'Backend', level: 88, iconName: 'Database', description: 'Schema design, index tuning & high-performance ORMs', years: 4 },
  { id: '7', name: 'GraphQL & REST', category: 'Backend', level: 90, iconName: 'Network', description: 'Federated schemas, caching layers & API gateways', years: 4 },
  { id: '8', name: 'Redis & Caching', category: 'Backend', level: 84, iconName: 'Zap', description: 'In-memory data structures, pub/sub & rate limiting', years: 3 },

  // UI/UX
  { id: '9', name: 'Figma & Design Systems', category: 'UI/UX', level: 92, iconName: 'Figma', description: 'Token-based design systems, auto layout & component specs', years: 5 },
  { id: '10', name: 'Motion & Animations', category: 'UI/UX', level: 95, iconName: 'Sparkles', description: 'Framer Motion, CSS animations, canvas & 60fps micro-interactions', years: 4 },
  { id: '11', name: 'Accessibility (WCAG)', category: 'UI/UX', level: 90, iconName: 'Eye', description: 'ARIA primitives, keyboard navigation & screen-reader auditing', years: 4 },

  // DevOps
  { id: '12', name: 'Docker & Kubernetes', category: 'DevOps', level: 82, iconName: 'Box', description: 'Multi-stage container builds & automated deployment orchestration', years: 3 },
  { id: '13', name: 'CI/CD Pipelines', category: 'DevOps', level: 88, iconName: 'GitBranch', description: 'GitHub Actions, automated testing & blue-green deployments', years: 4 },
  { id: '14', name: 'Cloud Architecture', category: 'DevOps', level: 86, iconName: 'Cloud', description: 'AWS, Cloudflare Edge Workers & GCP Serverless setups', years: 4 },

  // AI
  { id: '15', name: 'Gemini & OpenAI API', category: 'AI', level: 94, iconName: 'Bot', description: 'Prompt engineering, structured outputs & tool calling integrations', years: 2 },
  { id: '16', name: 'Vector DBs & RAG', category: 'AI', level: 88, iconName: 'Cpu', description: 'Pinecone, pgvector semantic search & document embeddings', years: 2 },
];

export const PROJECTS: Project[] = [
  {
    id: 'lumina-analytics',
    title: 'Lumina - AI Data Intelligence Dashboard',
    shortDescription: 'Real-time telemetry and predictive analytics app powered by Gemini & WebSockets.',
    fullDescription: 'Lumina is an enterprise-grade analytics suite that delivers instant multi-tenant metric visualization, automated anomaly detection, and natural language query generation using Gemini models.',
    category: 'AI & ML',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    ],
    techStack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Gemini API', 'Recharts', 'PostgreSQL'],
    githubUrl: 'https://github.com/example/lumina',
    liveUrl: 'https://lumina-demo.example.com',
    featured: true,
    metrics: [
      { label: 'Query Latency', value: '< 120ms' },
      { label: 'Active Users', value: '45,000+' },
      { label: 'Data Processed', value: '1.2TB / day' },
    ],
    highlights: [
      'Built custom responsive chart engines with sub-millisecond renders using WebGL & Recharts.',
      'Engineered serverless Gemini workflow for zero-shot SQL generation from plain English prompts.',
      'Implemented optimistic UI state with offline caching and real-time WebSocket sync.',
    ],
  },
  {
    id: 'nexus-design-system',
    title: 'Nexus - Enterprise UI Design System',
    shortDescription: 'Accessible, dark/light theme component library adopted across 12 product teams.',
    fullDescription: 'Nexus is a comprehensive React component library and token specification designed for scalability. Built with Radix UI primitives and Tailwind, it powers multi-brand digital products.',
    category: 'Design Systems',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1200&q=80',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Storybook', 'Framer Motion', 'Radix UI'],
    githubUrl: 'https://github.com/example/nexus-ui',
    liveUrl: 'https://nexus-ui.example.com',
    featured: true,
    metrics: [
      { label: 'WCAG Score', value: '100% AA' },
      { label: 'Adoption Rate', value: '92%' },
      { label: 'Bundle Size', value: '14.2kb' },
    ],
    highlights: [
      'Achieved 100% WCAG 2.1 AA compliance with full keyboard navigation and screen reader support.',
      'Created automated design token sync from Figma variables to CSS custom properties via GitHub Actions.',
      'Reduced design-to-code velocity from 2 weeks down to 3 days across product squads.',
    ],
  },
  {
    id: 'craft-notes',
    title: 'Craft - Markdown Spatial Workspace',
    shortDescription: 'Minimalist canvas-based note taking application with local-first sync & AI summary.',
    fullDescription: 'Craft combines the speed of local plain text with infinite spatial canvas visual mapping. Features instant bi-directional linking, smart AI tagging, and markdown export.',
    category: 'Full Stack',
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80',
    ],
    techStack: ['React', 'Node.js', 'Express', 'Tailwind CSS', 'CRDTs', 'IndexedDB'],
    githubUrl: 'https://github.com/example/craft-notes',
    liveUrl: 'https://craft-notes.example.com',
    featured: true,
    metrics: [
      { label: 'Sync Delay', value: '0ms (Offline)' },
      { label: 'Star Rating', value: '4.9/5' },
      { label: 'Monthly Downloads', value: '28,000+' },
    ],
    highlights: [
      'Utilized CRDTs (Yjs) for conflict-free multiplayer canvas collaboration.',
      'Built a fast local IndexedDB storage system with automatic background cloud backup.',
      'Integrated lightweight local LLM summarize functionality for document clustering.',
    ],
  },
  {
    id: 'payflow-checkout',
    title: 'PayFlow - Developer Payment SDK',
    shortDescription: 'Embeddable payment modal with multi-currency support, fraud protection & high conversion.',
    fullDescription: 'PayFlow is a frictionless checkout widget optimized for high-volume SaaS applications. Includes dynamic localization, Apple Pay/Google Pay integration, and automated tax calculation.',
    category: 'Mobile & Web',
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80',
    ],
    techStack: ['TypeScript', 'React', 'Stripe API', 'Tailwind CSS', 'Docker', 'Redis'],
    githubUrl: 'https://github.com/example/payflow',
    liveUrl: 'https://payflow.example.com',
    featured: false,
    metrics: [
      { label: 'Checkout Time', value: '1.4s' },
      { label: 'Conversion Boost', value: '+18%' },
    ],
    highlights: [
      'Designed zero-dependency drop-in iframe modal with sandboxed security controls.',
      'Handled automated webhooks retry queues with exponential backoff handling.',
    ],
  },
  {
    id: 'aegis-cloud-monitor',
    title: 'Aegis - Cloud Security & Policy Enforcer',
    shortDescription: 'Continuous compliance and vulnerability scanning tool for Kubernetes clusters.',
    fullDescription: 'Aegis gives DevOps teams unified visibility into IAM roles, cloud misconfigurations, and container CVEs with automated remediation suggestions.',
    category: 'Full Stack',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80',
    ],
    techStack: ['Go', 'TypeScript', 'React', 'Kubernetes', 'AWS SDK', 'Tailwind CSS'],
    githubUrl: 'https://github.com/example/aegis-security',
    liveUrl: 'https://aegis-sec.example.com',
    featured: false,
    metrics: [
      { label: 'Scan Time', value: '< 30s' },
      { label: 'Clusters Monitored', value: '250+' },
    ],
    highlights: [
      'Engineered async event listeners for instant cloud audit log ingestion.',
      'Crafted clean interactive vulnerability graphs using D3.js and Tailwind.',
    ],
  },
  {
    id: 'zenith-ai-writer',
    title: 'Zenith - Contextual AI Content Studio',
    shortDescription: 'Multi-modal workspace for copywriters, generating tone-matched marketing copy.',
    fullDescription: 'Zenith leverages Gemini models to let teams generate blog posts, social hooks, and brand guidelines with custom fine-tuned brand voice guidelines.',
    category: 'AI & ML',
    image: 'https://images.unsplash.com/photo-1542744094-3a31b272c490?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1542744094-3a31b272c490?auto=format&fit=crop&w=1200&q=80',
    ],
    techStack: ['Next.js', 'Gemini API', 'Tailwind CSS', 'Prisma', 'PostgreSQL'],
    githubUrl: 'https://github.com/example/zenith-ai',
    liveUrl: 'https://zenith-ai.example.com',
    featured: false,
    metrics: [
      { label: 'Time Saved', value: '15 hrs/wk' },
      { label: 'Words Generated', value: '5M+' },
    ],
    highlights: [
      'Implemented streaming response parsing with custom token highlighting.',
      'Designed inline AI prompt suggestions and context memory management.',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-1',
    company: 'Linear Labs',
    role: 'Lead Frontend Engineer & UI Architect',
    location: 'San Francisco, CA (Hybrid)',
    duration: '2023 - Present',
    isCurrent: true,
    description: 'Leading the core web engineering team, building high-speed productivity software, design systems, and realtime collaborative architecture.',
    achievements: [
      'Architected micro-frontend architecture reducing bundle load times by 42%.',
      'Mentored 8 engineers and spearheaded accessibility and design system standards across 4 product teams.',
      'Integrated Gemini-powered intelligent keyboard shortcuts and auto-completion engines.',
    ],
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'GraphQL', 'Framer Motion'],
    logoBg: 'bg-indigo-600',
  },
  {
    id: 'exp-2',
    company: 'Vercel Ecosystem Partner',
    role: 'Senior Full Stack Developer',
    location: 'Remote',
    duration: '2021 - 2023',
    description: 'Delivered serverless full-stack web applications, edge runtime services, and high-performance developer tools for tier-1 SaaS startups.',
    achievements: [
      'Engineered edge caching strategies that boosted lighthouse performance scores from 74 to 99+.',
      'Built custom headless e-commerce integrations processing over $2.5M in monthly transactions.',
      'Developed 15+ open-source React components downloaded over 100k times.',
    ],
    skills: ['TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS', 'Docker'],
    logoBg: 'bg-zinc-800',
  },
  {
    id: 'exp-3',
    company: 'Starlight Interactive',
    role: 'UI/UX Developer & Front-End Specialist',
    location: 'Austin, TX',
    duration: '2019 - 2021',
    description: 'Designed and built interactive marketing sites, SaaS dashboards, and mobile web apps for fintech and healthcare clients.',
    achievements: [
      'Designed and coded responsive UI for 20+ client projects with 100% on-time delivery.',
      'Transformed complex wireframes into interactive prototypes using Figma and CSS animations.',
      'Conducted user research sessions to improve core user workflows, resulting in 25% higher retention.',
    ],
    skills: ['JavaScript', 'React', 'Figma', 'CSS3/Sass', 'REST APIs', 'Jest'],
    logoBg: 'bg-indigo-500',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Sarah Chen',
    role: 'Head of Product',
    company: 'Linear Labs',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=200',
    content: 'Alex is rare talent who combines technical precision with an exceptional eye for design. His work on our UI design system transformed how quickly our product team ships features.',
    rating: 5,
  },
  {
    id: 'test-2',
    name: 'Marcus Vance',
    role: 'CTO & Co-Founder',
    company: 'Lumina Data',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=200',
    content: 'Working with Alex on our AI intelligence platform was an incredible experience. He brought complex data visualization concepts to life with fluid 60fps animations and sub-second performance.',
    rating: 5,
  },
  {
    id: 'test-3',
    name: 'Elena Rostova',
    role: 'Design Director',
    company: 'Starlight Studio',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=200',
    content: 'The attention to detail, typography, and micro-interactions in Alex’s code is unmatched. He understands design intention deeply and turns ideas into flawless web experiences.',
    rating: 5,
  },
];
