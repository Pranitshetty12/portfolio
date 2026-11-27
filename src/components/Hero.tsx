import { portfolio } from '../data/portfolio';
import { BLUR_FADE_DELAY } from '../lib/motion';
import { BlurFade } from './BlurFade';

export function Hero() {
  const { firstName, introduction } = portfolio;

  return (
    <section id="hero" aria-labelledby="hero-title">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-2">
        <BlurFade delay={BLUR_FADE_DELAY} yOffset={8} blur="8px">
          <h1 id="hero-title" className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Hi, I&rsquo;m {firstName}
          </h1>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 2}>
          <p className="max-w-[600px] text-pretty text-muted md:text-lg lg:text-xl">{introduction}</p>
        </BlurFade>
      </div>
    </section>
  );
}
