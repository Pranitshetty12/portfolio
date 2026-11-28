import { useCallback, useState } from 'react';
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
import { EmailToast } from './components/EmailToast';
import { SideRail } from './components/SideRail';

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

  // Email: copy the address and show a popup with Gmail / mail-app options.
  // (A bare mailto: link does nothing on computers without a default mail app.)
  const [emailToast, setEmailToast] = useState({ open: false, copied: false });
  const openEmail = useCallback(async () => {
    let copied = false;
    try {
      await navigator.clipboard.writeText(portfolio.email);
      copied = true;
    } catch {
      // Clipboard unavailable: the popup still shows the address to copy by hand.
    }
    setEmailToast({ open: true, copied });
  }, []);
  const closeEmail = useCallback(() => setEmailToast((s) => ({ ...s, open: false })), []);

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

        {/* soft background gradient behind the whole page */}
        <div aria-hidden="true" className="page-gradient pointer-events-none fixed inset-0 -z-10" />
        {/* very faint orange wash rising from the bottom-right corner (diagonal fade, no circular edge),
            mirroring the one in the top-left */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-y-0 right-0 z-0 w-96 bg-[linear-gradient(345deg,color-mix(in_oklab,var(--accent)_16%,transparent)_0%,color-mix(in_oklab,var(--accent)_8%,transparent)_22%,transparent_48%)] [mask-image:linear-gradient(to_left,black,transparent)]"
        />

        {/* still dot grid along the top edge */}
        <div
          aria-hidden="true"
          className="dot-grid pointer-events-none absolute inset-x-0 top-0 z-0 h-[100px] [mask-image:linear-gradient(to_bottom,black,transparent)]"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-6 py-10 pb-24 sm:px-10 sm:py-16 sm:pb-28">
          <main id="main" className="relative flex min-h-dvh flex-col gap-10">
            <Hero hasProjects={projects.length > 0} onEmailClick={hasEmail ? openEmail : undefined} />

            {/* About and Skills: stacked on small screens, side by side on large ones. */}
            <div className="-mt-3 grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
            {aboutText && (
              <section id="about" aria-labelledby="about-title">
                <BlurFade delay={BLUR_FADE_DELAY * 3} className="flex flex-col gap-y-2">
                  <h2 id="about-title" className="text-[1.375rem] font-bold">
                    About
                  </h2>
                  <p className="max-w-[780px] text-pretty text-base font-[450] leading-[1.7] text-ink/80 sm:text-lg">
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
                  {/* -ml-4 so the skill names line up with the "Skills" heading (the glow extends past it) */}
                  <ul className="-ml-4 flex flex-wrap gap-2">
                    {skills.map((skill, i) => (
                      <li key={skill}>
                        <BlurFade delay={BLUR_FADE_DELAY * 6 + i * 0.05}>
                          <span className="flex h-8 w-fit items-center rounded-xl bg-[radial-gradient(ellipse_at_center,rgb(232_150_95/0.1),rgb(232_150_95/0.03)_55%,transparent_80%)] px-4 font-mono text-sm font-medium text-ink">
                            {skill}
                          </span>
                        </BlurFade>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}
            </div>

            {projects.length > 0 && <ProjectsSection projects={projects} />}

            <ContactSection resumeHref={resumeHref} onEmailClick={openEmail} />
          </main>
        </div>

        {/* section navigator on the left edge (wide screens only) */}
        <SideRail
          items={[
            ...(aboutText ? [{ id: 'about', label: 'about' }] : []),
            ...(skills.length > 0 ? [{ id: 'skills', label: 'skills' }] : []),
            ...(projects.length > 0 ? [{ id: 'projects', label: 'projects' }] : []),
            { id: 'contact', label: 'contact' },
          ]}
          githubUrl={hasGithub ? portfolio.githubUrl : undefined}
          onEmailClick={hasEmail ? openEmail : undefined}
        />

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
            <DockItem label="Email" onClick={openEmail}>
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

        {hasEmail && (
          <EmailToast
            email={portfolio.email}
            open={emailToast.open}
            copied={emailToast.copied}
            onClose={closeEmail}
          />
        )}
      </MotionConfig>
    </LazyMotion>
  );
}
