import { createContext, useContext, useRef, type ReactNode } from 'react';
import {
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { DOCK } from '../lib/motion';
import { cn } from '../lib/utils';

const DockContext = createContext<MotionValue<number> | null>(null);

/** Bottom navigation dock. Icons near the pointer grow (macOS-style magnification). */
export function Dock({ children, label }: { children: ReactNode; label: string }) {
  const mouseX = useMotionValue(Infinity);
  const reduce = useReducedMotion();

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30">
      <nav
        aria-label={label}
        onMouseMove={reduce ? undefined : (e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="pointer-events-auto relative mx-auto flex h-14 w-fit items-end gap-2 rounded-full border border-rule bg-card/90 p-2 shadow-[0_0_10px_3px] shadow-ink/5 backdrop-blur-3xl"
      >
        <DockContext.Provider value={mouseX}>{children}</DockContext.Provider>
      </nav>
    </div>
  );
}

export function DockSeparator() {
  return <span aria-hidden="true" className="m-auto h-2/3 w-px bg-rule" />;
}

/**
 * One dock slot: a 40 px circle that scales to 60 px as the pointer approaches,
 * with a tooltip above it on hover or keyboard focus.
 */
export function DockItem({
  label,
  href,
  onClick,
  external,
  children,
}: {
  label: string;
  href?: string;
  onClick?: () => void;
  external?: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useContext(DockContext)!;

  const distance = useTransform(mouseX, (x) => {
    const bounds = ref.current?.getBoundingClientRect();
    return bounds ? x - bounds.x - bounds.width / 2 : Infinity;
  });
  const target = useTransform(
    distance,
    [-DOCK.distance, 0, DOCK.distance],
    [DOCK.base, DOCK.magnified, DOCK.base],
  );
  const size = useSpring(target, DOCK.spring);

  const buttonClass =
    'flex size-full items-center justify-center rounded-full border border-rule bg-paper text-muted transition-colors duration-150 hover:bg-soft hover:text-ink focus-ring [&_svg]:size-[45%]';

  return (
    <m.div
      ref={ref}
      style={{ width: size, height: size }}
      className="group relative flex aspect-square shrink-0 items-center justify-center"
    >
      {href ? (
        <a
          href={href}
          aria-label={label}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className={buttonClass}
        >
          {children}
        </a>
      ) : (
        <button type="button" aria-label={label} onClick={onClick} className={buttonClass}>
          {children}
        </button>
      )}

      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-xl bg-ink px-4 py-2 font-mono text-xs text-paper',
          'shadow-[0_10px_40px_-10px_rgba(0,0,0,0.3)] dark:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]',
          'translate-y-1 scale-95 opacity-0 transition-[opacity,transform] duration-150 ease-[var(--ease-out)]',
          'group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100',
          'group-has-[:focus-visible]:translate-y-0 group-has-[:focus-visible]:scale-100 group-has-[:focus-visible]:opacity-100',
        )}
      >
        {label}
      </span>
    </m.div>
  );
}
