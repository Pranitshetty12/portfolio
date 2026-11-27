import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';

const TYPE_MS = 70; // per character typed
const DELETE_MS = 35; // per character deleted
const HOLD_MS = 1600; // pause on a finished word
const GAP_MS = 350; // pause on an empty line before the next word

/**
 * Types each word, pauses, deletes it, then types the next — with a blinking cursor.
 * Screen readers get the full list once (the animated text is aria-hidden).
 * With reduced motion the words are simply listed, without animation.
 */
export function TypingRotator({
  words,
  startDelay = 900,
  className,
}: {
  words: string[];
  startDelay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const [text, setText] = useState('');

  useEffect(() => {
    if (reduce || words.length === 0) return;

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer = 0;

    const step = () => {
      const word = words[wordIndex];
      if (!deleting) {
        charIndex += 1;
        setText(word.slice(0, charIndex));
        if (charIndex === word.length) {
          // Only one word: type it once and stop.
          if (words.length === 1) return;
          deleting = true;
          timer = window.setTimeout(step, HOLD_MS);
          return;
        }
        timer = window.setTimeout(step, TYPE_MS);
      } else {
        charIndex -= 1;
        setText(word.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          timer = window.setTimeout(step, GAP_MS);
          return;
        }
        timer = window.setTimeout(step, DELETE_MS);
      }
    };

    timer = window.setTimeout(step, startDelay);
    return () => window.clearTimeout(timer);
  }, [words, startDelay, reduce]);

  if (words.length === 0) return null;

  return (
    <p className={className}>
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden="true">
        <span className="text-accent">&gt;</span>{' '}
        {reduce ? (
          words.join(' · ')
        ) : (
          <>
            {text}
            <span className="cursor-blink text-accent">_</span>
          </>
        )}
      </span>
    </p>
  );
}
