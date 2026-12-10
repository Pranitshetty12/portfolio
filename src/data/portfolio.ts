import type { Portfolio } from '../types';

/**
 * ───────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES IN THIS FILE.
 *  Edit text, links, resume and projects here — no component changes needed.
 *  Lines marked PLACEHOLDER are drafts: rewrite them in your own words.
 * ───────────────────────────────────────────────────────────────
 */
export const portfolio: Portfolio = {
  firstName: 'Pranit',
  lastName: 'Shetty',

  // Typed out one after another under your name (with a blinking cursor).
  // Add, remove or reorder words; an empty list [] hides the line.
  // A single entry is typed once after the page opens, then stays.
  typingWords: ['hello, world'],

  // PLACEHOLDER — one sentence that introduces you.
  introduction:
    'I build software, with a particular interest in AI, distributed systems and backend engineering.',

  // PLACEHOLDER — one or two sentences. Don't repeat the introduction.
  about:
    'I like problems where correctness and performance both matter, and understanding how systems behave beneath their abstractions.',

  email: 'pranitshetty65@gmail.com',
  githubUrl: 'https://github.com/Pranitshetty12',

  // The pixel robot sitting on the bottom dock. Set to false to remove it.
  pet: true,

  // Empty = no resume links anywhere. To add one, either:
  //   1. put your PDF at public/resume.pdf and set resumeUrl: '/resume.pdf', or
  //   2. paste a full link (e.g. a Google Drive share link).
  resumeUrl: '',

  seo: {
    title: 'Pranit Shetty',
    description:
      'Pranit Shetty — software, with an interest in AI, distributed systems and backend engineering.',
    // Set after deploying, e.g. 'https://pranitshetty.vercel.app'
    siteUrl: '',
  },

  // DEMO — replace with your own. An empty list [] hides the Skills section.
  skills: [
    'Python',
    'TypeScript',
    'Go',
    'React',
    'Node.js',
    'FastAPI',
    'PostgreSQL',
    'Redis',
    'Docker',
    'Kubernetes',
    'PyTorch',
    'Git',
  ],

  // DEMO — the certifications below are placeholders.
  // Replace them with your own. An empty list [] hides the Certifications card.
  certifications: [
    {
      name: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      year: '2025',
    },
    {
      name: 'Deep Learning Specialization',
      issuer: 'DeepLearning.AI',
      year: '2025',
    },
    {
      name: 'Certified Kubernetes Application Developer',
      issuer: 'The Linux Foundation',
      year: '2026',
    },
    // Template:
    // { name: 'Certificate name', issuer: 'Issuer', year: '2026', url: 'https://verify-link' },
  ],

  // Shown in this order. Each `preview` is an animated demo drawn in code (ProjectPreviews.tsx)
  // that replays a real result from the project's README. An empty list [] hides the section.
  projects: [
    {
      title: 'Butterfly Effect',
      year: '2026',
      description:
        'Change one line of code and watch its effects ripple through functions, APIs, database tables and product features. Then it proves which behavior really changed by running the old and new versions side by side and shrinking the difference to the smallest input. Zero false proofs on a 48-change benchmark.',
      technologies: ['TypeScript', 'React', 'PixiJS', 'Fastify', 'Docker'],
      sourceUrl: 'https://github.com/Pranitshetty12/butterfly-effect',
      preview: 'butterfly-effect',
    },
    {
      title: 'Secure Company Assistant',
      year: '2026',
      description:
        'A RAG assistant over private company data that only retrieves what the signed-in person may read, checked again on every MCP tool call. Answers stop mid-stream when access is revoked, and refunds need a second person to approve. On 150 held-out questions, plain RAG leaked in 125; this leaked in none.',
      technologies: ['Python', 'FastAPI', 'MCP', 'PostgreSQL', 'pgvector', 'React'],
      sourceUrl: 'https://github.com/Pranitshetty12/secure-company-assistant',
      preview: 'secure-assistant',
    },
    {
      title: 'Codebase City',
      year: '2026',
      description:
        'Reads a repository and its OpenTelemetry traces, then says what is failing, which commit caused it, and whether a replay proves it, drawn as a 3D city where failing code catches fire. It named the right commit in 9 of 11 held-out incidents, with no false confirmations.',
      technologies: ['TypeScript', 'React', 'Three.js', 'OpenTelemetry', 'Fastify'],
      sourceUrl: 'https://github.com/Pranitshetty12/codebase-city',
      preview: 'codebase-city',
    },
    {
      title: 'LLM Gateway',
      year: '2026',
      description:
        'One API in front of many AI models, with routing, streaming, failover, rate limits and team budgets that stay exact under concurrency and crashes. With 1,000 simultaneous requests and budget for 100, exactly 100 succeeded in 20 of 20 runs, while a naive check overspent 6 times over.',
      technologies: ['Go', 'PostgreSQL', 'Redis', 'React', 'Docker'],
      sourceUrl: 'https://github.com/Pranitshetty12/llm-gateway',
      preview: 'llm-gateway',
    },
    {
      title: 'ToolSight',
      year: '2026',
      description:
        'Fuses machine sensors with camera photos to decide when to keep cutting, take a photo or change a cutting tool, then tests it on tools it never saw. Fusion clearly beat counting cuts but not the sensors alone, and the project reports that plainly.',
      technologies: ['Python', 'PyTorch', 'XGBoost', 'FastAPI', 'PostgreSQL', 'React'],
      sourceUrl: 'https://github.com/Pranitshetty12/toolsight',
      preview: 'toolsight',
    },
    // Template for a new project:
    // {
    //   title: 'Project name',
    //   year: '2026',
    //   description: 'One or two sentences on what it does and what makes it interesting.',
    //   technologies: ['Go', 'gRPC', 'Docker'],
    //   image: '/projects/project-name.png',   // optional
    //   imageAlt: 'Screenshot of the dashboard', // optional
    //   sourceUrl: 'https://github.com/Pranitshetty12/project-name', // optional
    //   demoUrl: 'https://project-name.vercel.app', // optional
    // },
  ],
};
