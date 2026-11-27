export interface Project {
  /** Project name. */
  title: string;
  /** Optional year or short date shown beside the title, e.g. "2026". */
  year?: string;
  /** One or two sentences: what it is and what is interesting about it. */
  description: string;
  /** Technologies, shown as a quiet comma-separated line. */
  technologies?: string[];
  /** Image in /public (e.g. "/projects/name.png") or a full URL. */
  image?: string;
  /** Describes the image for screen readers. */
  imageAlt?: string;
  /** Link to the source code. Omit or leave empty to hide. */
  sourceUrl?: string;
  /** Link to a live demo. Omit or leave empty to hide. */
  demoUrl?: string;
  /** Set to true to keep a project in the file but hide it on the site. */
  hidden?: boolean;
  /** Shows a "Sample" badge. Delete once it's a real project. */
  sample?: boolean;
}

export interface Portfolio {
  firstName: string;
  lastName: string;
  /** Words typed out one after another under your name. Empty list hides the line. */
  typingWords?: string[];
  /** One sentence introducing yourself. */
  introduction: string;
  /** One or two sentences. Should not repeat the introduction. */
  about: string;
  email: string;
  githubUrl: string;
  /** "/resume.pdf" (a file in /public) or a full URL. Empty hides every resume link. */
  resumeUrl?: string;
  seo: {
    title: string;
    description: string;
    /** Your live URL once deployed (used for canonical / social tags). Leave empty until then. */
    siteUrl?: string;
  };
  /** The little pixel robot sitting on the dock. Set to false to remove it. */
  pet?: boolean;
  /** Shown as chips. An empty list hides the Skills section. */
  skills: string[];
  /** Shown in this order. An empty list hides the Projects section and its link. */
  projects: Project[];
}
