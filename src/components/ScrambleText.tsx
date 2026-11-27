import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/_#$%&*+=';

const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
const scrambleAll = (text: string) =>
  Array.from(text, (c) => (c === ' ' ? c : randomGlyph())).join('');

/**
 * "Decodes" text: characters cycle through random glyphs, then lock in left to right.
 * Plays once on load (after `delay`) and again whenever `replay` changes.
 * Use a monospaced font so the width never shifts. Reduced motion shows the text immediately.
 * The scrambled output is aria-hidden — give the parent an accessible label.
 */
export function ScrambleText({
  text,
  delay = 0.15,
  duration = 0.7,
  replay = 0,
  className,
}: {
  text: string;
  delay?: number;
  duration?: number;
  replay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const [output, setOutput] = useState(() => (reduce ? text : scrambleAll(text)));

  useEffect(() => {
    if (reduce) {
      setOutput(text);
      return;
    }

    const wait = replay === 0 ? delay * 1000 : 0;
    const start = performance.now() + wait;
    let lastFrame = 0;
    let raf = requestAnimationFrame(function tick(now) {
      const progress = (now - start) / (duration * 1000);
      if (progress >= 1) {
        setOutput(text);
        return;
      }
      // ~25 updates per second reads as "decoding" without strobing.
      if (progress >= 0 && now - lastFrame > 40) {
        lastFrame = now;
        const locked = Math.floor(progress * text.length);
        setOutput(
          Array.from(text, (c, i) => (i < locked || c === ' ' ? c : randomGlyph())).join(''),
        );
      }
      raf = requestAnimationFrame(tick);
    });

    return () => cancelAnimationFrame(raf);
  }, [text, delay, duration, replay, reduce]);

  return (
    <span aria-hidden="true" className={className}>
      {output}
    </span>
  );
}
