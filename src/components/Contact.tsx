import { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { isEmail, isUsableUrl } from '../lib/utils';
import { BlurFade } from './BlurFade';

function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? 'Email address copied' : 'Copy email address'}
      className="inline-flex h-8 items-center gap-2 rounded-xl border border-rule bg-paper px-3 font-mono text-xs text-muted transition-[color,background-color,transform] duration-150 hover:bg-soft hover:text-ink active:scale-[0.97] focus-ring"
    >
      {copied ? <Check className="size-3.5 text-accent" /> : <Copy className="size-3.5" />}
      {copied ? 'Copied' : 'Copy email'}
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? 'Email address copied' : ''}
      </span>
    </button>
  );
}

export function ContactSection({
  resumeHref,
  onEmailClick,
}: {
  resumeHref?: string;
  /** Copies the address and shows the email popup (mailto: alone often does nothing). */
  onEmailClick?: () => void;
}) {
  const { email, githubUrl } = portfolio;
  const hasEmail = isEmail(email);
  const hasGithub = isUsableUrl(githubUrl);

  return (
    <section id="contact" aria-labelledby="contact-title">
      {/* amount 0.5: resets once less than half is on screen, so a short scroll up replays it */}
      <BlurFade inView amount={0.5}>
        <div className="relative overflow-hidden rounded-xl border border-rule bg-card px-6 py-7 sm:px-10 sm:py-8">
          {/* still dot grid fading down from the top edge */}
          <div
            aria-hidden="true"
            className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-1/2 [mask-image:linear-gradient(to_bottom,black,transparent)]"
          />

          <div className="relative flex flex-col items-center gap-3 text-center">
            <span className="rounded-xl border border-ink bg-ink px-4 py-1 font-mono text-sm font-medium text-paper">
              Contact
            </span>
            <h2 id="contact-title" className="text-3xl font-bold tracking-tight sm:text-5xl">
              Get in Touch
            </h2>
            <p className="mx-auto max-w-lg text-balance text-muted md:text-lg/relaxed">
              Want to chat?{' '}
              {hasEmail && (
                <>
                  Email me at{' '}
                  <a
                    href={`mailto:${email}`}
                    onClick={(e) => {
                      if (!onEmailClick) return;
                      e.preventDefault();
                      onEmailClick();
                    }}
                    className="link text-ink focus-ring"
                  >
                    {email}
                  </a>
                </>
              )}
              {hasEmail && hasGithub && ' or find me on '}
              {!hasEmail && hasGithub && 'Find me on '}
              {hasGithub && (
                <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="link text-ink focus-ring">
                  GitHub
                </a>
              )}
              .
              {resumeHref && (
                <>
                  {' '}My{' '}
                  <a href={resumeHref} target="_blank" rel="noopener noreferrer" className="link text-ink focus-ring">
                    resume
                  </a>{' '}
                  is here too.
                </>
              )}
            </p>
            {hasEmail && <CopyEmail email={email} />}
          </div>
        </div>
      </BlurFade>
    </section>
  );
}
