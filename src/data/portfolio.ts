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

  // DEMO — the three projects below are placeholders.
  // Replace them with your own. An empty list [] hides the Projects section.
  projects: [
    {
      title: 'Semantic Document Search',
      year: '2026',
      description:
        'A retrieval-augmented Q&A service that indexes documents as vector embeddings, retrieves the most relevant passages and generates answers with source citations.',
      technologies: ['Python', 'FastAPI', 'PyTorch', 'FAISS'],
      sourceUrl: 'https://github.com/Pranitshetty12',
      preview: 'rag-search', // built-in sample demo
    },
    {
      title: 'Distributed Key-Value Store',
      year: '2026',
      description:
        'A fault-tolerant key-value store replicated with the Raft consensus algorithm: leader election, log replication, snapshots and network-partition tests.',
      technologies: ['Go', 'gRPC', 'Raft', 'Docker'],
      sourceUrl: 'https://github.com/Pranitshetty12',
      preview: 'kv-cluster', // built-in sample demo
    },
    {
      title: 'API Gateway',
      year: '2025',
      description:
        'A backend gateway adding JWT authentication, token-bucket rate limiting, Redis caching and request tracing in front of a set of microservices.',
      technologies: ['TypeScript', 'Node.js', 'Redis', 'PostgreSQL'],
      sourceUrl: 'https://github.com/Pranitshetty12',
      preview: 'api-gateway', // built-in sample demo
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
