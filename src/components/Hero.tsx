import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Mail } from 'lucide-react';
import { GithubIcon } from './icons';
import { portfolio } from '../data/portfolio';
import { isEmail, isUsableUrl } from '../lib/utils';
import { BootLine } from './BootLine';
import { Certifications } from './Certifications';
import { ScrambleText } from './ScrambleText';
import { TypingRotator } from './TypingRotator';

const actionBase =
  'inline-flex h-10 items-center gap-2 rounded-lg px-4 font-mono text-sm font-medium transition-[background-color,color,transform] duration-150 active:scale-[0.97] focus-ring [&_svg]:size-4';

/** Quick actions under the name: jump to projects, GitHub, email. Each shows only if it has a target. */
function HeroActions({ hasProjects, onEmailClick }: { hasProjects: boolean; onEmailClick?: () => void }) {
  const { githubUrl, email } = portfolio;
  return (
    <div className="mt-5 flex flex-wrap gap-2.5">
      {hasProjects && (
        <a href="#projects" className={`${actionBase} border border-rule-strong bg-black text-ink hover:bg-soft`}>
          View projects <ArrowDown />
        </a>
      )}
      {isUsableUrl(githubUrl) && (
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${actionBase} border border-rule bg-card/60 text-ink hover:bg-soft`}
        >
          <GithubIcon /> GitHub <ArrowUpRight className="text-muted" />
        </a>
      )}
      {isEmail(email) && onEmailClick && (
        <button
          type="button"
          onClick={onEmailClick}
          className={`${actionBase} border border-rule bg-card/60 text-ink hover:bg-soft`}
        >
          <Mail /> Email
        </button>
      )}
    </div>
  );
}

export function Hero({ hasProjects, onEmailClick }: { hasProjects: boolean; onEmailClick?: () => void }) {
  const { firstName, typingWords } = portfolio;
  const certifications = (portfolio.certifications ?? []).filter((c) => c.name.trim());
  const [replay, setReplay] = useState(0);

  return (
    <section id="hero" aria-labelledby="hero-title" className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16 lg:pt-10">
      <div className="flex w-full flex-col gap-1.5">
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
              className="font-mono font-medium tracking-[-0.04em] text-[#9f9c96]"
            />
          </span>
        </h1>

        <TypingRotator
          words={typingWords ?? []}
          startDelay={1000}
          className="min-h-[1.75rem] whitespace-nowrap font-mono text-[0.9375rem] text-ink sm:text-xl"
        />

        <HeroActions hasProjects={hasProjects} onEmailClick={onEmailClick} />
      </div>

      {/* certifications: lines up with the Skills column below; stacks under the name on smaller screens */}
      {certifications.length > 0 && (
        <div className="relative w-full lg:max-w-[28rem] lg:justify-self-start">
          <Certifications items={certifications} />
        </div>
      )}
    </section>
  );
}
