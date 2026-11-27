import type { ReactNode } from 'react';
import { m, useReducedMotion } from 'motion/react';
import { BLUR_FADE_DELAY } from '../lib/motion';

/**
 * Fades an element in with a small vertical shift and a blur that clears —
 * the Magic UI "BlurFade". Plays once. With reduced motion, content simply appears.
 */
export function BlurFade({
  children,
  className,
  delay = 0,
  duration = 0.4,
  yOffset = 6,
  blur = '6px',
  inView = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
  blur?: string;
  /** Wait until the element scrolls into view (otherwise animate on load). */
  inView?: boolean;
}) {
  const reduce = useReducedMotion();
  const hidden = { y: -yOffset, opacity: 0, filter: `blur(${blur})` };
  const visible = { y: 0, opacity: 1, filter: 'blur(0px)' };
  const transition = { delay: BLUR_FADE_DELAY + delay, duration, ease: 'easeOut' as const };

  return (
    <m.div
      className={className}
      initial={reduce ? false : hidden}
      {...(inView
        ? { whileInView: visible, viewport: { once: true, margin: '-50px' } }
        : { animate: visible })}
      transition={transition}
    >
      {children}
    </m.div>
  );
}
