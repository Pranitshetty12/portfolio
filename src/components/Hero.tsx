import { useState } from 'react';
import { portfolio } from '../data/portfolio';
import { BootLine } from './BootLine';
import { ScrambleText } from './ScrambleText';
import { TypingRotator } from './TypingRotator';

export function Hero() {
  const { firstName, typingWords } = portfolio;
  const [replay, setReplay] = useState(0);

  return (
    <section id="hero" aria-labelledby="hero-title">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-1.5">
        <BootLine className="font-mono text-[0.8125rem] sm:text-sm" />

        <h1
          id="hero-title"
          aria-label={`Hi, I'm ${firstName}`}
          className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
        >
          <span aria-hidden="true">Hi, I&rsquo;m </span>
          <span className="whitespace-nowrap" onMouseEnter={() => setReplay((n) => n + 1)}>
            <ScrambleText
              text={firstName}
              replay={replay}
              className="font-mono font-medium tracking-[-0.04em] text-accent"
            />
          </span>
        </h1>

        <TypingRotator
          words={typingWords ?? []}
          className="min-h-[1.75rem] whitespace-nowrap font-mono text-[0.9375rem] text-ink sm:text-xl"
        />
      </div>
    </section>
  );
}
