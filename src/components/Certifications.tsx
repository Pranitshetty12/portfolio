import { ArrowUpRight, Award } from 'lucide-react';
import type { Certification } from '../types';
import { isUsableUrl } from '../lib/utils';

/** Card listing certifications: name, issuer · year, optional verify link. */
export function Certifications({ items }: { items: Certification[] }) {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-title"
      className="flex flex-col gap-y-3"
    >
      <h2 id="certifications-title" className="-ml-1 text-[1.375rem] font-bold">
        Certifications
      </h2>

      <ul className="divide-y divide-rule">
        {items.map((c) => {
          const link = isUsableUrl(c.url) ? c.url : undefined;
          return (
            <li key={`${c.name}-${c.issuer}`} className="flex items-start gap-3 py-3 first:pt-1 last:pb-0">
              <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg border border-rule bg-paper text-accent">
                <Award className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <p className="font-semibold leading-snug">{c.name}</p>
                </div>
                <p className="mt-0.5 font-mono text-xs text-muted">
                  {c.issuer}
                  {c.year && <> · {c.year}</>}
                </p>
              </div>
              {link && (
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Verify ${c.name}`}
                  className="mt-1 rounded-sm text-muted transition-colors hover:text-ink focus-ring"
                >
                  <ArrowUpRight className="size-4" />
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
