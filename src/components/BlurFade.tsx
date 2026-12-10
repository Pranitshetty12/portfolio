import { useState, type ReactNode } from 'react';
import { m, useReducedMotion } from 'motion/react';
import { BLUR_FADE_DELAY } from '../lib/motion';

/** Slow, even ease for reveals while scrolling: gentle start, long soft landing. */
const SCROLL_EASE = [0.25, 0.1, 0.25, 1] as const;

/**
 * Reveals when scrolled into view. It only resets when it drops back BELOW the
 * screen (you scrolled up past it), so it replays the next time you scroll down.
 * Leaving through the top (you scrolled down past it) keeps it visible, so
 * scrolling back up never re-animates things that were already on screen.
 */
function ScrollReveal({
  children,
  className,
  delay,
  duration,
  yOffset,
  amount,
  reduce,
}: {
  children: ReactNode;
  className?: string;
  delay: number;
  duration: number;
  yOffset: number;
  amount: number;
  reduce: boolean;
}) {
  const [shown, setShown] = useState(false);
  const hidden = { y: yOffset, opacity: 0 };
  const visible = { y: 0, opacity: 1 };

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <m.div
      className={className}
      initial={hidden}
      animate={shown ? visible : hidden}
      viewport={{ amount }}
      onViewportEnter={() => setShown(true)}
      onViewportLeave={(entry) => {
        if (entry && entry.boundingClientRect.top > 0) setShown(false);
      }}
      transition={shown ? { delay, duration, ease: SCROLL_EASE } : { duration: 0.3 }}
    >
      {children}
    </m.div>
  );
}

/**
 * Fades an element in with a small vertical shift (no blur).
 * With reduced motion, content simply appears.
 *
 * - On load (default): quick 0.4 s fade, part of the page's opening sequence.
 * - `inView`: starts as soon as the element scrolls into view, rises gently from
 *   below with a slow, soft ease, and resets when scrolled back above it.
 *   `delay` is then only a small stagger.
 */
export function BlurFade({
  children,
  className,
  delay = 0,
  duration,
  yOffset,
  amount = 0.15,
  inView = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
  /** inView only: share of the element that must be on screen to count as visible (0–1). */
  amount?: number;
  /** Wait until the element scrolls into view (otherwise animate on load). */
  inView?: boolean;
}) {
  const reduce = useReducedMotion();

  if (inView) {
    return (
      <ScrollReveal
        className={className}
        delay={delay}
        duration={duration ?? 0.9}
        yOffset={yOffset ?? 24}
        amount={amount}
        reduce={!!reduce}
      >
        {children}
      </ScrollReveal>
    );
  }

  const y = yOffset ?? 6;
  return (
    <m.div
      className={className}
      initial={reduce ? false : { y: -y, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: BLUR_FADE_DELAY + delay, duration: duration ?? 0.4, ease: 'easeOut' }}
    >
      {children}
    </m.div>
  );
}
