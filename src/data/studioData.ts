import type {
  BrandArtifact,
  PortfolioProject,
  ScopeConfig,
  ServiceCode,
  ServiceItem,
} from '../types/studio';

export const SERVICES: ServiceItem[] = [
  {
    code: 'web',
    index: '01',
    title: 'Web Design & Development',
    description:
      'Custom, high-speed websites and web applications built from scratch with crisp responsiveness, clean architecture, and search-ready structure.',
    deliverables: [
      'Corporate & business websites',
      'Product landing pages & portfolios',
      'Custom React & full-stack apps',
      'Responsive mobile-first layouts',
    ],
    baseWeeks: '2–3 weeks',
  },
  {
    code: 'ui',
    index: '02',
    title: 'UI/UX Strategy & Prototyping',
    description:
      'User-centered interface architecture grounded in whitespace discipline, accessible contrast, and clear navigation flows.',
    deliverables: [
      'Interactive wireframes & prototypes',
      'Minimalist design systems',
      'Mobile-first interface architecture',
      'Asset & Core Web Vitals tuning',
    ],
    baseWeeks: '1–2 weeks',
  },
  {
    code: 'db',
    index: '03',
    title: 'Database & Systems Integration',
    description:
      'Structured backend data models, authentication flows, and cloud database integrations built for growing teams and digital products.',
    deliverables: [
      'Firebase Firestore & MySQL schemas',
      'REST API & webhook integrations',
      'Role-based access & user auth',
      'Secure form & lead pipelines',
    ],
    baseWeeks: '2–4 weeks',
  },
  {
    code: 'it',
    index: '04',
    title: 'IT Support & Networking',
    description:
      'Hands-on hardware diagnostics, system upgrades, clean OS deployments, and reliable small-office network setups.',
    deliverables: [
      'Hardware upgrades (SSD & RAM)',
      'Windows / OS setup & optimization',
      'Small-office Wi-Fi & router setup',
      'Malware removal & preventative care',
    ],
    baseWeeks: '1–5 days',
  },
  {
    code: 'multimedia',
    index: '05',
    title: 'Multimedia & Digital Assets',
    description:
      'Cohesive visual media, brand marks, promotional graphics, and digital identity kits crafted to stand out cleanly.',
    deliverables: [
      'Brand identity kits & logos',
      'Editorial posters & product mockups',
      'Social media launch assets',
      'Concise motion & video edits',
    ],
    baseWeeks: '1–2 weeks',
  },
  {
    code: 'consulting',
    index: '06',
    title: 'IT Project Scoping & Consulting',
    description:
      'Practical technical roadmaps, milestone planning, and stack advisory before a single line of production code is written.',
    deliverables: [
      'Requirements analysis & scoping',
      'Milestone & delivery roadmaps',
      'Workflow automation audits',
      'Startup tech stack selection',
    ],
    baseWeeks: '3–7 days',
  },
];

export const DEFAULT_PROJECTS: PortfolioProject[] = [
  {
    id: 'enactus-hub',
    title: 'Enactus HUB',
    category: 'Ecosystem',
    subtitle: 'Social Entrepreneurship Hub',
    summary:
      'Centralized student entrepreneurship and community-impact platform designed to coordinate Enactus projects, team workflows, venture tracking, and campus collaboration.',
    liveUrl: 'https://enactus-hub.netlify.app/',
    imageUrl: '/assets/aistudio/favicon_fc3f19f7.jpeg',
    deliverables: ['Platform Architecture', 'Venture & Team Hub', 'Responsive Web App'],
    sortOrder: 1,
    featured: true,
  },
  {
    id: 'tag-me',
    title: 'TAG ME',
    category: 'Web Apps',
    subtitle: 'Universal Service Marketplace · MVP Prototype',
    summary:
      'TAG ME is a responsive web and mobile marketplace prototype connecting customers with independent service providers, freelancers, and businesses across South Africa. Features service discovery, provider profiles, quotation requests, booking management, customer and provider dashboards, notifications, and admin moderation.',
    liveUrl: '',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_13.36.46_131ce4d8.jpeg',
    deliverables: [
      'UI/UX Design',
      'Marketplace Development',
      'Responsive Web Design',
      'User Experience',
    ],
    sortOrder: 2,
    featured: true,
  },
  {
    id: 'tmx-studio',
    title: 'TMX Studio',
    category: 'Branding',
    subtitle: 'Creative Agency & Identity',
    summary:
      'Editorial showcase and visual branding system highlighting bold creative direction, portrait media, and streamlined client contact pathways.',
    liveUrl: 'https://tmx-studio.netlify.app/',
    imageUrl: '/assets/aistudio/tmx_53b0a7ca.jpg',
    deliverables: ['Visual Direction', 'Portfolio Layout', 'Mobile Optimization'],
    sortOrder: 3,
    featured: true,
  },
  {
    id: 'personal-portfolio',
    title: 'Musa Mdaka Portfolio',
    category: 'Web Apps',
    subtitle: 'Founder Personal Archive',
    summary:
      'Personal engineering and creative direction portfolio showcasing full-stack projects, technical capabilities, and studio leadership.',
    liveUrl: 'https://musa-mdaka-portfolio.netlify.app/',
    imageUrl: '/assets/aistudio/portfolio_83c23178.png',
    deliverables: ['Editorial Typography', 'Interactive Showcase', 'Netlify CI/CD'],
    sortOrder: 4,
    featured: true,
  },
];

export const BRAND_ARTIFACTS: BrandArtifact[] = [
  {
    id: 'founder-triptych',
    title: 'Musa Mdaka — Founder & Creative Director',
    caption: 'Studio portrait triptych · Mpumalanga, South Africa',
    imageUrl: '/assets/aistudio/profile3_1fa0e7bd.jpeg',
    aspect: 'portrait',
  },
  {
    id: 'skyframe-monolith',
    title: 'Skyframe Studios Monolith Wordmark',
    caption: 'Charcoal & warm ivory editorial identity plate',
    imageUrl: '/assets/aistudio/skyframe1_dd60257c.png',
    aspect: 'square',
  },
  {
    id: 'skyframe-crimson',
    title: 'Driven by Quality — Crimson Poster',
    caption: 'Studio manifesto mark · Est ’26 South Africa',
    imageUrl: '/assets/aistudio/skyframe2_72857b83.png',
    aspect: 'square',
  },
  {
    id: 'founder-halftone',
    title: 'Musa Mdaka Halftone Print',
    caption: 'Editorial typographic poster · Skyframe Studio',
    imageUrl: '/assets/aistudio/1_b1dc650b.png',
    aspect: 'landscape',
  },
  {
    id: 'impact-contact-plate',
    title: 'Solutions for Real-World Impact',
    caption: 'Direct studio contact & portfolio plate',
    imageUrl: '/assets/aistudio/2_407a966f.png',
    aspect: 'landscape',
  },
  {
    id: 'founder-golden-hour',
    title: 'On Location — Mpumalanga',
    caption: 'Founder profile · Direct client collaboration',
    imageUrl: '/assets/aistudio/profile1_a7621218.jpeg',
    aspect: 'portrait',
  },
];

export const TECH_STACK = [
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Firebase',
  'MySQL',
  'PHP',
  'JavaScript',
  'Figma',
  'Git & GitHub',
  'Netlify',
];

export const SERVICE_LABELS: Record<ServiceCode, string> = {
  web: 'Web Design & Development',
  ui: 'UI/UX Strategy & Prototyping',
  db: 'Database & Systems Integration',
  it: 'IT Support & Networking',
  multimedia: 'Multimedia & Digital Assets',
  consulting: 'IT Project Scoping & Consulting',
};

export function calculateTimeline(scope: ScopeConfig): {
  timelineLabel: string;
  phaseSummary: string;
  briefSnippet: string;
} {
  if (scope.serviceCategory === 'it') {
    return {
      timelineLabel: '1–5 business days',
      phaseSummary: 'Diagnostics, hardware/network intervention & verification',
      briefSnippet: `Service: IT Support & Networking | Tier: ${scope.complexity} | Maintenance: ${scope.maintenanceRequested ? 'Yes' : 'No'}`,
    };
  }

  let minWeeks = 1;
  let maxWeeks = 2;

  if (scope.serviceCategory === 'web') {
    minWeeks = 2;
    maxWeeks = 3;
  } else if (scope.serviceCategory === 'db') {
    minWeeks = 2;
    maxWeeks = 4;
  } else if (scope.serviceCategory === 'consulting') {
    minWeeks = 1;
    maxWeeks = 1;
  }

  if (scope.complexity === 'custom') {
    minWeeks += 1;
    maxWeeks += 1;
  } else if (scope.complexity === 'enterprise') {
    minWeeks += 2;
    maxWeeks += 3;
  }

  if (scope.needsDatabaseOrAuth && scope.serviceCategory !== 'db') {
    maxWeeks += 1;
  }

  const timelineLabel =
    minWeeks === maxWeeks ? `${minWeeks} week` : `${minWeeks}–${maxWeeks} weeks`;

  const phaseSummary = scope.needsDatabaseOrAuth
    ? 'Discovery, UI/UX prototyping, frontend build, auth & database wiring, QA launch'
    : 'Discovery, UI/UX direction, responsive build, performance QA & launch';

  const briefSnippet = `Scope: ${SERVICE_LABELS[scope.serviceCategory]} (${scope.complexity}) | Database/Auth: ${
    scope.needsDatabaseOrAuth ? 'Included' : 'Not required'
  } | Monthly Care: ${scope.maintenanceRequested ? 'Interested' : 'Once-off build'}`;

  return { timelineLabel, phaseSummary, briefSnippet };
}
