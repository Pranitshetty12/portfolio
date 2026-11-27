# Pranit Shetty — Portfolio

A small, static portfolio built with React, TypeScript, Vite, Tailwind CSS and Motion.
Layout and sizing follow the [Magic UI portfolio](https://github.com/magicuidesign/portfolio) (MIT);
type is set in Newsreader and IBM Plex Mono on a warm paper / near-black palette.

## Run it locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build
```

## Edit your content — one file

Everything you'd normally change lives in **`src/data/portfolio.ts`**. Lines marked
`PLACEHOLDER` are drafts; rewrite them in your own words.

| What | Field |
| --- | --- |
| Name | `firstName`, `lastName` |
| Intro under "Hi, I'm …" | `introduction` |
| About paragraph | `about` (empty string hides the section) |
| Skills chips | `skills` — list of strings (empty `[]` hides the section) |
| Email | `email` |
| GitHub | `githubUrl` |
| Page title / description | `seo.title`, `seo.description` |
| Live URL (canonical tags) | `seo.siteUrl` — set after deploying |

### Add a project

Add one object to the `projects` array. The **Projects** section and its dock icon
appear automatically once there is at least one project.

```ts
{
  title: 'Distributed KV Store',
  year: '2026',                                  // optional
  description: 'One or two sentences.',
  technologies: ['Go', 'gRPC'],                  // optional
  image: '/projects/kv-store.png',               // optional — file in public/projects/
  imageAlt: 'Terminal showing leader election',  // optional
  sourceUrl: 'https://github.com/Pranitshetty12/kv-store', // optional
  demoUrl: 'https://kv-store.vercel.app',        // optional
},
```

- Reorder: move objects up or down.
- Hide without deleting: add `hidden: true`.
- The demo projects have `sample: true`, which shows a "Sample" badge. Replace or delete them.
- Missing images or links are simply left out — nothing breaks.

### Add or replace your resume

Either:

1. Put your PDF at **`public/resume.pdf`** and set `resumeUrl: '/resume.pdf'`, or
2. Paste a full link (e.g. a Google Drive share link) into `resumeUrl`.

To replace it later, overwrite `public/resume.pdf` with a new file of the same name.
While `resumeUrl` is empty (or the file is missing) no resume link is shown anywhere.

## Deploy to Vercel (free)

1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new), import the repository.
3. Vercel detects Vite automatically (build `npm run build`, output `dist`). Click **Deploy**.
4. Copy your new URL into `seo.siteUrl` in `src/data/portfolio.ts` and push again.

Or from the terminal: `npx vercel` (first run links the project), then `npx vercel --prod`.

## Project structure

```
index.html                 page shell, fonts, no-flash theme script
vite.config.ts             fills title/description from portfolio.ts
public/                    favicon (add resume.pdf and projects/ images here)
src/
  data/portfolio.ts        ← all content
  types.ts                 shape of the content
  App.tsx                  page layout and dock
  components/
    Hero.tsx               greeting and intro
    ProjectList.tsx        projects section and cards
    Contact.tsx            "Get in Touch" card, copy-email button
    Dock.tsx               bottom navigation with magnification and tooltips
    BlurFade.tsx           entrance animation
    SectionPill.tsx, icons.tsx
  hooks/                   theme toggle, resume-file check
  lib/                     motion constants, helpers
  index.css                colours, fonts, utilities
```

## Notes

- Dark theme by default; a visitor's choice is remembered.
- Animations respect the system "reduce motion" setting.
