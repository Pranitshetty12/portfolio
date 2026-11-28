import { useEffect, useState } from 'react';
import { Mail } from 'lucide-react';
import { cn, pad2 } from '../lib/utils';
import { GithubIcon } from './icons';

export interface RailItem {
  id: string;
  label: string;
}

/** Shared x-position of everything on the left edge (the centre of the rail's dots). */
const AXIS = 'left-7 2xl:left-10';

/**
 * Left-edge panel for wide screens (≥1280 px), everything on one vertical axis:
 *   background — a subtle orange glow washing in from the left edge
 *   middle     — section navigator: line fills with the accent as you scroll,
 *                current section lights up
 *   bottom     — GitHub + Email icons
 */
export function SideRail({
  items,
  githubUrl,
  onEmailClick,
}: {
  items: RailItem[];
  githubUrl?: string;
  onEmailClick?: () => void;
}) {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState<string | null>(null);
  const key = items.map((i) => i.id).join('|');

  useEffect(() => {
    // Updated directly on scroll (browsers already fire scroll at most once per frame).
    // Not tied to requestAnimationFrame, which pauses in background tabs and froze the fill.
    const update = () => {
      const ids = key.split('|');
      const n = ids.length;
      const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const y = Math.min(max, Math.max(0, window.scrollY));

      // Scroll position at which each section reaches the reading point (40% down the screen).
      const anchors = ids.map((id, i) => {
        if (i === 0) return 0;
        const el = document.getElementById(id);
        if (!el) return max;
        const top = el.getBoundingClientRect().top + window.scrollY;
        return Math.min(max, Math.max(0, top - window.innerHeight * 0.4));
      });
      // Sections that start at the same height (About + Skills side by side) would light up
      // together; give such a dot its own point halfway to the next one. Keep them increasing.
      for (let i = 1; i < n; i++) {
        if (anchors[i] <= anchors[i - 1] + 1) {
          const next = i + 1 < n ? anchors[i + 1] : max;
          anchors[i] = anchors[i - 1] + Math.max(1, (next - anchors[i - 1]) / 2);
        }
      }
      // Near the bottom several sections can pile up at the end of the scroll range, which
      // would push the last dot out of reach. Pin the last dot to the bottom and pull any
      // crowded dots back so each one sits halfway between its neighbours.
      if (n > 1) {
        // Last dot (Contact): lights once its card is clearly on screen (top past 80% of the
        // screen height), or within 40px of the
        // bottom — whichever comes first — so it never depends on reaching the exact last pixel.
        const lastEl = document.getElementById(ids[n - 1]);
        const lastTop = lastEl ? lastEl.getBoundingClientRect().top + window.scrollY : max;
        anchors[n - 1] = Math.max(0, Math.min(max - 40, lastTop - window.innerHeight * 0.8));
        for (let i = n - 2; i >= 1; i--) {
          if (anchors[i] >= anchors[i + 1] - 1) anchors[i] = (anchors[i - 1] + anchors[i + 1]) / 2;
        }
      }

      // Which segment we're in, and how far along it — the line moves smoothly between dots.
      let k = 0;
      // 2px tolerance: at the very bottom the browser can stop a fraction of a pixel short.
      while (k < n - 1 && y >= anchors[k + 1] - 2) k++;
      const segment = k < n - 1 ? anchors[k + 1] - anchors[k] : 1;
      const t = k < n - 1 ? Math.min(1, Math.max(0, (y - anchors[k]) / segment)) : 0;
      setProgress(n > 1 ? Math.min(1, (k + t) / (n - 1)) : 0);
      setActive(ids[k]);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [key]);

  // Rail spans from the middle of the "Hi, I'm …" heading to just above the About text's last
  // line (layout positions, ignoring slide-in animation). Measured on load/resize.
  const [railBox, setRailBox] = useState<{ top: number; height: number } | null>(null);
  useEffect(() => {
    const pageTop = (el: HTMLElement) => {
      let top = 0;
      for (let e: HTMLElement | null = el; e; e = e.offsetParent as HTMLElement | null) top += e.offsetTop;
      return top;
    };
    const measure = () => {
      const heading = document.getElementById('hero-title');
      const about = document.querySelector<HTMLElement>('#about p');
      if (!heading || !about) return setRailBox(null);
      // top: middle of the "H" in "Hi"; bottom: just above the About text's last line
      const top = pageTop(heading) + heading.offsetHeight / 2;
      const lineHeight = parseFloat(getComputedStyle(about).lineHeight) || 28;
      const bottom = pageTop(about) + about.offsetHeight - lineHeight - 4;
      setRailBox(bottom > top + 120 ? { top, height: bottom - top } : null);
    };
    measure();
    const settle = window.setTimeout(measure, 1200);
    document.fonts?.ready.then(measure);
    window.addEventListener('resize', measure);
    return () => {
      window.clearTimeout(settle);
      window.removeEventListener('resize', measure);
    };
  }, []);

  if (items.length === 0) return null;

  const iconClass =
    'grid size-[42px] place-items-center rounded-full border border-rule bg-card/70 text-muted transition-[color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:bg-soft hover:text-ink focus-ring [&_svg]:size-[18px]';

  return (
    // Only on screens ≥1440px: narrower than that, the left margin is too small and the rail
    // would overlap the page content.
    <div className="hidden min-[1440px]:block">
      {/* very faint orange wash from the top-left corner: a soft diagonal fade (no circular edge),
          masked so it also fades out toward the right and never reaches the rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 left-0 z-0 w-96 bg-[linear-gradient(165deg,color-mix(in_oklab,var(--accent)_10%,transparent)_0%,color-mix(in_oklab,var(--accent)_5%,transparent)_18%,transparent_40%)] [mask-image:linear-gradient(to_right,black,transparent)]"
      />

      {/* middle: section navigator */}
      <nav
        aria-label="Page sections"
        className={cn(
          'fixed z-30 -translate-x-[7.5px]',
          AXIS,
          !railBox && 'top-1/2 -translate-y-1/2',
        )}
        style={railBox ? { top: railBox.top, height: railBox.height } : undefined}
      >
        <div className="relative h-full">
          {/* track: a subtle orange line from the first dot to the last
              (the brighter orange fill grows over it as you scroll).
              Dots are 15px, so the line sits at their centre: 7px in, 7.5px from top/bottom. */}
          <span
            aria-hidden="true"
            className="absolute left-[7px] top-[7.5px] bottom-[7.5px] w-px bg-[color-mix(in_oklab,var(--accent)_35%,transparent)]"
          />
          {/* orange fill: full-height line scaled from the top, gliding to its new length
              over ~0.7s with a soft ease-out (GPU transform, so it stays smooth) */}
          <span
            aria-hidden="true"
            className="absolute left-[7px] top-[7.5px] bottom-[7.5px] w-px origin-top bg-accent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform motion-reduce:transition-none"
            style={{ transform: `scaleY(${progress})` }}
          />

          {/* dots spread evenly over the rail's height (fixed gap when it can't be measured) */}
          <ul className={cn('relative flex flex-col', railBox ? 'h-full justify-between' : 'gap-[2.875rem]')}>
            {items.map((item, i) => {
              const current = active === item.id;
              const activeIndex = items.findIndex((it) => it.id === active);
              const passed = !current && i < activeIndex; // the orange line has already gone past it
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={current ? 'location' : undefined}
                    className="group flex items-center gap-4 rounded-sm focus-ring"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'size-[15px] shrink-0 rounded-full border-2 transition-[background-color,border-color,transform,box-shadow] duration-500 ease-out',
                        current
                          ? 'scale-110 border-accent bg-accent shadow-[0_0_0_5px] shadow-accent/15'
                          : passed
                            ? 'border-accent bg-accent'
                            : 'border-rule-strong bg-paper group-hover:border-ink',
                      )}
                    />
                    <span
                      className={cn(
                        'font-mono text-[0.9375rem] lowercase tracking-wide transition-colors duration-200',
                        current ? 'font-medium text-ink' : 'text-muted group-hover:text-ink',
                      )}
                    >
                      <span className={cn(current ? 'text-accent' : 'text-muted/60')}>{pad2(i + 1)}</span>{' '}
                      {item.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

      </nav>

      {/* bottom: GitHub + Email */}
      <div className="fixed bottom-0 left-10 z-30 flex -translate-x-1/2 flex-col items-center gap-3 2xl:left-14">
        {githubUrl && (
          <a href={githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconClass}>
            <GithubIcon />
          </a>
        )}
        {onEmailClick && (
          <button type="button" onClick={onEmailClick} aria-label="Email" className={iconClass}>
            <Mail />
          </button>
        )}
        <span aria-hidden="true" className="h-6" />
      </div>
    </div>
  );
}
