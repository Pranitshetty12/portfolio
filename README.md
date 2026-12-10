# Pranit Shetty — Portfolio

My personal portfolio: a fast, single-page static site that introduces me, my skills and
certifications, and my main projects. Each project has a small **animated demo drawn entirely
in code** (SVG + CSS, no videos or GIFs) that replays a real result from that project.

Built with **React 19, TypeScript, Vite, Tailwind CSS v4 and Motion**.

## Highlights

- **Code-drawn project demos.** Each one replays a real result from that project's README:
  - **Butterfly Effect:** one changed constant ripples through a dependency graph, then old and new versions are compared.
  - **Secure Company Assistant:** a live access-control diagram, where finance access is revoked mid-answer and the stream stops.
  - **Codebase City:** a commit goes out, one building catches fire, and a replay confirms the bad commit.
  - **LLM Gateway:** 1,000 requests hit a budget of 100; the gateway stops exactly at the budget, while the naive check overruns by 6.02×.
  - **ToolSight:** sensors plus an occasional photo decide when to change a cutting tool.
- **Demos play only when you reach them.** Each starts from the beginning once it is at least 60% on screen, and resets when you scroll away.
- **Verifiable certifications.** Each one links to its certificate PDF.
- **Small details:**
  - a boot-style greeting and a pixel robot on the dock
  - a scroll-tracking side rail
  - a copy-email popup
  - a magnifying bottom dock
- **Accessible:**
  - it respects the system *reduce motion* setting, and demos then show their final state
  - it supports keyboard focus rings
  - it uses semantic sections throughout
- **One file for content.** All text, links and projects live in [`src/data/portfolio.ts`](src/data/portfolio.ts).

## Run it locally

Requires Node.js 20+.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build
```

## Editing content

Everything lives in **`src/data/portfolio.ts`**; no component changes are needed.

| What | Field |
| --- | --- |
| Name | `firstName`, `lastName` |
| Intro and About | `introduction`, `about` |
| Skills chips | `skills` |
| Certifications | `certifications`, each with `name`, `issuer`, `year` and optional `url` |
| Projects | `projects`, each with `title`, `description`, `technologies`, `sourceUrl` and `preview` |
| Email and GitHub | `email`, `githubUrl` |
| Page title and description | `seo.title`, `seo.description` |
| Live URL (canonical tags) | `seo.siteUrl`, set after deploying |

An empty value (`''` or `[]`) hides that section. Certificate PDFs go in `public/certificates/`.

## Project structure

```
index.html                  page shell and fonts
vite.config.ts              fills title/description from portfolio.ts
public/
  certificates/             certificate PDFs linked from the site
src/
  data/portfolio.ts         all content
  types.ts                  shape of the content
  App.tsx                   page layout, background and dock
  components/
    Hero.tsx                greeting, name and quick actions
    ProjectList.tsx         projects section and cards
    ProjectPreviews.tsx     the five animated project demos
    Certifications.tsx      certificate list with proof links
    SideRail.tsx            scroll-tracking section rail
    Dock.tsx, PixelPet.tsx  bottom dock and its robot
    Contact.tsx, EmailToast.tsx, BlurFade.tsx, …
  lib/                      motion constants and helpers
  index.css                 colours, fonts and animation keyframes
```

## Deploy

The site is fully static, so any static host works. On **Vercel**, import the repository and
it detects Vite automatically (build `npm run build`, output `dist`). Then set `seo.siteUrl`
to the live URL.

## Credits

Layout and sizing are inspired by the [Magic UI portfolio](https://github.com/magicuidesign/portfolio) (MIT).
Type is set in Newsreader and IBM Plex Mono, and icons come from [Lucide](https://lucide.dev).

## License

Code is released under the [MIT License](LICENSE). The personal content is not covered by
that licence: the text, certificates and project descriptions.
