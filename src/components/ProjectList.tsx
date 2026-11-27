import { useState } from 'react';
import { ArrowUpRight, Globe } from 'lucide-react';
import type { Project } from '../types';
import { isUsableUrl } from '../lib/utils';
import { BlurFade } from './BlurFade';
import { GithubIcon } from './icons';
import { SectionPill } from './SectionPill';

type ProjectLink = { label: string; href: string; icon: 'globe' | 'github' };

function LinkBadge({ link, onImage }: { link: ProjectLink; onImage: boolean }) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={
        onImage
          ? 'inline-flex items-center gap-1.5 rounded-md bg-black px-2.5 py-1 font-mono text-[0.8125rem] font-medium text-white transition-colors hover:bg-black/80 focus-ring'
          : 'inline-flex items-center gap-1.5 rounded-md bg-ink px-2.5 py-1 font-mono text-[0.8125rem] font-medium text-paper transition-colors hover:bg-ink/85 focus-ring'
      }
    >
      {link.icon === 'github' ? <GithubIcon className="size-3.5" /> : <Globe className="size-3.5" />}
      {link.label}
    </a>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const [imageFailed, setImageFailed] = useState(false);
  const hasImage = isUsableUrl(project.image) && !imageFailed;
  const technologies = (project.technologies ?? []).filter((t) => t.trim());

  const links: ProjectLink[] = [];
  if (isUsableUrl(project.demoUrl)) links.push({ label: 'Website', href: project.demoUrl, icon: 'globe' });
  if (isUsableUrl(project.sourceUrl)) links.push({ label: 'Source', href: project.sourceUrl, icon: 'github' });
  const primaryHref = links[0]?.href;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-rule bg-card transition-all duration-200 hover:ring-2 hover:ring-soft">
      {hasImage && (
        <div className="relative overflow-hidden">
          <img
            src={project.image}
            alt={project.imageAlt ?? `${project.title} preview`}
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="h-48 w-full object-cover"
          />
          {links.length > 0 && (
            <div className="absolute right-2 top-2 flex flex-wrap gap-2">
              {links.map((l) => (
                <LinkBadge key={l.label} link={l} onImage />
              ))}
            </div>
          )}
        </div>
      )}

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h3 className="text-xl font-semibold leading-tight">{project.title}</h3>
            <div className="flex items-center gap-2">
              {project.year && <p className="font-mono text-[0.8125rem] text-ink/70">{project.year}</p>}
              {project.sample && (
                <span className="rounded-md border border-accent/40 bg-accent/10 px-1.5 font-mono text-[11px] font-medium uppercase tracking-wide text-accent">
                  Sample
                </span>
              )}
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
              <ArrowUpRight className="size-4" />
            </a>
          )}
        </div>

        {project.description && (
          <p className="flex-1 text-pretty text-base font-[450] leading-[1.7] text-ink/80">
            {project.description}
          </p>
        )}

        {!hasImage && links.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {links.map((l) => (
              <LinkBadge key={l.label} link={l} onImage={false} />
            ))}
          </div>
        )}

        {technologies.length > 0 && (
          <ul aria-label="Technologies" className="mt-auto flex flex-wrap gap-1">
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
      </div>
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

        <div className="mx-auto grid max-w-[800px] auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2">
          {projects.map((project, i) => (
            <BlurFade key={`${project.title}-${i}`} delay={0.1 + (i % 2) * 0.18} inView className="h-full">
              <ProjectCard project={project} />
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
