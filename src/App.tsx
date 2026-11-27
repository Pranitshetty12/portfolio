import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import { FileText, FolderGit2, HomeIcon, Mail, Moon, Sun } from 'lucide-react';
import { portfolio } from './data/portfolio';
import { useFileAvailable } from './hooks/useFileAvailable';
import { useTheme } from './hooks/useTheme';
import { BLUR_FADE_DELAY } from './lib/motion';
import { getVisibleProjects, isEmail, isUsableUrl } from './lib/utils';
import { BlurFade } from './components/BlurFade';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectList';
import { ContactSection } from './components/Contact';
import { Dock, DockItem, DockSeparator } from './components/Dock';
import { GithubIcon } from './components/icons';
import { RobotPet } from './components/PixelPet';

export default function App() {
  const { theme, toggle } = useTheme();
  const projects = getVisibleProjects(portfolio.projects);
  const skills = (portfolio.skills ?? []).filter((s) => s.trim());
  // Intro sentence + About text, shown together as one short paragraph.
  const aboutText = [portfolio.introduction, portfolio.about]
    .map((s) => s.trim())
    .filter(Boolean)
    .join(' ');
  const hasEmail = isEmail(portfolio.email);
  const hasGithub = isUsableUrl(portfolio.githubUrl);
  const resumeState = useFileAvailable(portfolio.resumeUrl);
  const resumeHref = resumeState === 'available' ? portfolio.resumeUrl : undefined;

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div id="top" />
        <a
          href="#main"
          className="sr-only rounded-md bg-ink px-3 py-2 font-mono text-sm text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50"
        >
          Skip to content
        </a>

        {/* still dot grid along the top edge */}
        <div
          aria-hidden="true"
          className="dot-grid pointer-events-none absolute inset-x-0 top-0 z-0 h-[100px] [mask-image:linear-gradient(to_bottom,black,transparent)]"
        />

        <div className="relative z-10 mx-auto max-w-2xl px-6 py-10 pb-24 sm:py-16 sm:pb-28">
          <main id="main" className="relative flex min-h-dvh flex-col gap-10">
            <Hero />

            {aboutText && (
              <section id="about" aria-labelledby="about-title" className="-mt-3">
                <BlurFade delay={BLUR_FADE_DELAY * 3} className="flex flex-col gap-y-2">
                  <h2 id="about-title" className="text-[1.375rem] font-bold">
                    About
                  </h2>
                  <p className="max-w-[600px] text-pretty text-base font-[450] leading-[1.7] text-ink/80 sm:text-lg">
                    {aboutText}
                  </p>
                </BlurFade>
              </section>
            )}

            {skills.length > 0 && (
              <section id="skills" aria-labelledby="skills-title">
                <div className="flex min-h-0 flex-col gap-y-3">
                  <BlurFade delay={BLUR_FADE_DELAY * 5}>
                    <h2 id="skills-title" className="text-[1.375rem] font-bold">
                      Skills
                    </h2>
                  </BlurFade>
                  <ul className="flex flex-wrap gap-2">
                    {skills.map((skill, i) => (
                      <li key={skill}>
                        <BlurFade delay={BLUR_FADE_DELAY * 6 + i * 0.05}>
                          <span className="flex h-8 w-fit items-center rounded-xl border border-rule bg-paper px-4 font-mono text-sm font-medium text-ink ring-2 ring-rule/20">
                            {skill}
                          </span>
                        </BlurFade>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

            {projects.length > 0 && <ProjectsSection projects={projects} />}

            <ContactSection resumeHref={resumeHref} />
          </main>
        </div>

        <Dock
          label="Site navigation"
          pet={portfolio.pet !== false ? <RobotPet scale={4} className="bottom-[calc(100%-2px)] right-6" /> : undefined}
        >
          <DockItem label="Home" href="#top">
            <HomeIcon />
          </DockItem>
          {projects.length > 0 && (
            <DockItem label="Projects" href="#projects">
              <FolderGit2 />
            </DockItem>
          )}
          <DockSeparator />
          {hasGithub && (
            <DockItem label="GitHub" href={portfolio.githubUrl} external>
              <GithubIcon />
            </DockItem>
          )}
          {hasEmail && (
            <DockItem label="Email" href={`mailto:${portfolio.email}`}>
              <Mail />
            </DockItem>
          )}
          {resumeHref && (
            <DockItem label="Resume" href={resumeHref} external>
              <FileText />
            </DockItem>
          )}
          <DockSeparator />
          <DockItem
            label={theme === 'dark' ? 'Light theme' : 'Dark theme'}
            onClick={toggle}
            tooltipSide="right"
          >
            {theme === 'dark' ? <Sun /> : <Moon />}
          </DockItem>
        </Dock>
      </MotionConfig>
    </LazyMotion>
  );
}
