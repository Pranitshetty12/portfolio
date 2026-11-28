import { useState } from 'react';
import { ArrowUpRight, Globe } from 'lucide-react';
import type { Project } from '../types';
import { cn, isUsableUrl } from '../lib/utils';
import { BlurFade } from './BlurFade';
import { GithubIcon } from './icons';
import { ProjectPreview } from './ProjectPreviews';
import { SectionPill } from './SectionPill';

type ProjectLink = { label: string; href: string; icon: 'globe' | 'github' };

function LinkBadge({ link }: { link: ProjectLink }) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-md bg-ink px-2.5 py-1 font-mono text-[0.8125rem] font-medium text-paper transition-colors hover:bg-ink/85 focus-ring"
    >
      {link.icon === 'github' ? <GithubIcon className="size-3.5" /> : <Globe className="size-3.5" />}
      {link.label}
    </a>
  );
}

/** Screenshot (if set) or built-in sample demo (if set), in the visual half of the row. */
function ProjectVisual({ project }: { project: Project }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (isUsableUrl(project.image) && !imageFailed) {
    return (
      <div className="overflow-hidden rounded-lg border border-rule shadow-[0_8px_30px_-12px_rgb(0_0_0/0.35)]">
        <img
          src={project.image}
          alt={project.imageAlt ?? `${project.title} preview`}
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          className="aspect-[16/10] w-full object-cover"
        />
      </div>
    );
  }
  if (project.preview) return <ProjectPreview kind={project.preview} />;
  return null;
}

/** One project = one full-width row: details on one side, demo on the other (alternating). */
function ProjectRow({ project, index }: { project: Project; index: number }) {
  const technologies = (project.technologies ?? []).filter((t) => t.trim());
  const hasVisual = (isUsableUrl(project.image) || !!project.preview);

  const links: ProjectLink[] = [];
  if (isUsableUrl(project.demoUrl)) links.push({ label: 'Website', href: project.demoUrl, icon: 'globe' });
  if (isUsableUrl(project.sourceUrl)) links.push({ label: 'Source', href: project.sourceUrl, icon: 'github' });
  const primaryHref = links[0]?.href;
  const visualFirst = index % 2 === 1; // alternate sides on large screens

  return (
    <article
      className={cn(
        'grid items-center gap-6 rounded-xl border border-rule bg-card/70 p-6 transition-shadow duration-200 hover:ring-2 hover:ring-soft sm:p-8',
        hasVisual && 'lg:grid-cols-2 lg:gap-10',
      )}
    >
      <div className={cn('flex flex-col gap-3', hasVisual && visualFirst && 'lg:order-2')}>
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h3 className="text-2xl font-semibold leading-tight">{project.title}</h3>
            <div className="flex items-center gap-2">
              {project.year && <p className="font-mono text-[0.8125rem] text-ink/70">{project.year}</p>}
            </div>
          </div>
          {primaryHref && (
            <a
              href={primaryHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title}`}
              className="rounded-sm text-muted transition-colors hover:text-ink focus-ring"
            >
              <ArrowUpRight className="size-5" />
            </a>
          )}
        </div>

        {project.description && (
          <p className="text-pretty text-base font-[450] leading-[1.7] text-ink/80">{project.description}</p>
        )}

        {technologies.length > 0 && (
          <ul aria-label="Technologies" className="flex flex-wrap gap-1.5">
            {technologies.map((t) => (
              <li
                key={t}
                className="inline-flex h-7 w-fit items-center rounded-md border border-rule px-2.5 font-mono text-xs font-medium text-ink/90"
              >
                {t}
              </li>
            ))}
          </ul>
        )}

        {links.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-2">
            {links.map((l) => (
              <LinkBadge key={l.label} link={l} />
            ))}
          </div>
        )}
      </div>

      {hasVisual && (
        <div className={cn(visualFirst && 'lg:order-1')}>
          <ProjectVisual project={project} />
        </div>
      )}
    </article>
  );
}

export function ProjectsSection({ projects }: { projects: Project[] }) {
  return (
    <section id="projects" aria-labelledby="projects-title" className="mt-4">
      <div className="flex min-h-0 flex-col gap-y-5">
        <BlurFade inView>
          <div className="flex flex-col gap-y-3">
            <SectionPill>My Projects</SectionPill>
            <div className="flex flex-col items-center justify-center gap-y-1.5">
              <h2 id="projects-title" className="text-3xl font-bold tracking-tight sm:text-4xl">
                Check out my latest work
              </h2>
              <p className="text-balance text-center text-[1.0625rem] font-[450] text-ink/75 md:text-lg/relaxed">
                A selection of things I&rsquo;ve built.
              </p>
            </div>
          </div>
        </BlurFade>

        <div className="flex flex-col gap-5">
          {projects.map((project, i) => (
            <BlurFade key={`${project.title}-${i}`} delay={0.1} inView>
              <ProjectRow project={project} index={i} />
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
