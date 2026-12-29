export interface InsightArticle {
  slug: string;
  title: string;
  summary: string;
  topic: InsightTopic;
  publishedAt: string;
  author: string;
  readTimeMinutes: number;
  body: string[];
}

export const INSIGHT_TOPICS = [
  'AI Strategy',
  'Enterprise AI',
  'AI Engineering',
  'Architecture',
  'Data Foundations',
  'Automation',
  'Responsible AI',
] as const;

export type InsightTopic = (typeof INSIGHT_TOPICS)[number];

/**
 * Published articles list.
 * Kept intentionally empty until verified, substantive articles are authored
 * and reviewed. Zero fabricated authors, publication dates, or filler prose.
 */
export const PUBLISHED_ARTICLES: InsightArticle[] = [];

export const EDITORIAL_FOCUS = [
  {
    topic: 'AI Strategy & Prioritisation',
    description: 'Frameworks for separating commercially viable AI initiatives from speculative pilots, and evaluating readiness honestly.',
  },
  {
    topic: 'Enterprise Architecture & RAG',
    description: 'Technical perspectives on retrieval quality, permission-aware indexing, model portability, and bounded agent workflows.',
  },
  {
    topic: 'Evaluation & Operations',
    description: 'Practical approaches to regression testing, observability, human-in-the-loop review, and lifecycle governance for LLM systems.',
  },
  {
    topic: 'Data & Responsible AI',
    description: 'Engineering patterns for privacy boundaries, data minimisation, access controls, and proportionate risk oversight.',
  },
];
