export const SITE = {
  name: 'Syntellum Systems',
  shortName: 'Syntellum',
  domain: 'https://syntellum.si',
  email: 'info@syntellum.si',
  tagline: 'Specialised AI Consultancy & Engineering',
  subTagline: 'From AI Strategy to Production Systems.',
  description:
    'Syntellum Systems helps organisations identify high-value AI opportunities, architect the right solutions and engineer intelligent systems that deliver practical business value.',
  markets: 'United States & Europe',
  primaryCta: {
    label: 'Discuss an AI Challenge',
    href: '/contact',
  },
} as const;

export interface NavItem {
  label: string;
  href: string;
  children?: {
    label: string;
    href: string;
    description: string;
  }[];
}

export const PRIMARY_NAV: NavItem[] = [
  {
    label: 'Capabilities',
    href: '/ai-consultancy',
    children: [
      {
        label: 'AI Consultancy',
        href: '/ai-consultancy',
        description: 'Strategy, readiness, prioritisation, architecture, and governance.',
      },
      {
        label: 'AI Engineering',
        href: '/ai-engineering',
        description: 'LLM, RAG, agentic workflows, applied ML, data, and operations.',
      },
    ],
  },
  { label: 'Industries', href: '/industries' },
  { label: 'Our Approach', href: '/approach' },
  { label: 'Insights', href: '/insights' },
  { label: 'About', href: '/about' },
];

export const MOBILE_NAV: { label: string; href: string; indent?: boolean }[] = [
  { label: 'Home', href: '/' },
  { label: 'AI Consultancy', href: '/ai-consultancy', indent: true },
  { label: 'AI Engineering', href: '/ai-engineering', indent: true },
  { label: 'Industries & Applications', href: '/industries' },
  { label: 'Our Approach', href: '/approach' },
  { label: 'Insights', href: '/insights' },
  { label: 'About Syntellum', href: '/about' },
  { label: 'Privacy & Security', href: '/privacy' },
  { label: 'Contact', href: '/contact' },
];

export const LEGACY_REDIRECTS: Record<string, string> = {
  '/services/technology-resource-augmentation': '/ai-engineering',
  '/what-we-do': '/ai-consultancy',
  '/services': '/ai-consultancy',
  '/services/ai-technology-advisory': '/ai-consultancy',
  '/services/generative-applied-ai': '/ai-engineering',
  '/services/ai-data-engineering': '/ai-engineering',
  '/services/intelligent-operations': '/ai-engineering',
  '/security': '/privacy',
};

export const CONTACT_INTERESTS = [
  'AI Consultancy — Strategy, Readiness & Architecture',
  'AI Engineering — LLM, RAG & Agentic Systems',
  'AI Engineering — Data Foundations & Integration',
  'AI Engineering — Evaluation, Deployment & LLMOps',
  'Both Consultancy & Engineering',
  'General Business Enquiry',
] as const;
