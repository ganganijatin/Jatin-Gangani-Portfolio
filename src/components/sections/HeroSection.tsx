import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Download } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { useLenis } from '../../context/LenisContext';
import { HeroCanvas } from '../canvas/HeroCanvas';
import { RollingText } from '../motion/RollingText';
import { SocialIcon } from '../ui/SocialIcon';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  ready: boolean;
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ ready, onOpenResume }) => {
  const wrapRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const { scrollTo } = useLenis();

  useEffect(() => {
    if (!ready) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // Initial entrance of hero copy lines
      gsap.fromTo(
        '.hero-line-inner',
        { yPercent: 112, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.12,
          ease: 'power4.out',
        }
      );

      gsap.fromTo(
        '.hero-intro-fade',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          delay: 0.2,
          ease: 'power3.out',
        }
      );

      // Desktop pinned Aerukart scroll story timeline across 4 narrative chapters
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.25,
          },
        });

        // Fade out initial centered hero copy and illuminate the radial story-light
        tl.to('.hero-copy-anchor', { opacity: 0, y: -42, duration: 0.8, ease: 'power2.inOut' }, 0)
          .to('.story-light', { opacity: 1, scale: 1.08, duration: 0.9 }, 0.1);

        const chapters = gsap.utils.toArray<HTMLElement>('.story-chapter-desktop');
        chapters.forEach((chapter, idx) => {
          const start = 0.85 + idx * 1.15;
          tl.fromTo(
            chapter,
            { opacity: 0, y: 44 },
            { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' },
            start
          );
          if (idx < chapters.length - 1) {
            tl.to(
              chapter,
              { opacity: 0, y: -36, duration: 0.45, ease: 'power2.in' },
              start + 0.65
            );
          }
        });
      });
    }, wrapRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [ready]);

  return (
    <section
      ref={wrapRef}
      id="hero"
      aria-labelledby="hero-title"
      className="relative min-h-screen md:min-h-[340vh]"
    >
      {/* Sticky Viewport Stage */}
      <div
        ref={stageRef}
        className="relative flex min-h-screen flex-col justify-between overflow-hidden md:sticky md:top-0 md:h-screen"
      >
        {/* Aerukart Masked Aurora Glow + Radial Story Spotlight + WebGL Depth */}
        <div className="home-glow" aria-hidden="true" />
        <div className="story-light opacity-30 md:opacity-0" aria-hidden="true" />
        <HeroCanvas />

        {/* 12-Column Vertical Architectural Hairline Grid */}
        <div className="story-grid" aria-hidden="true">
          {Array.from({ length: 13 }).map((_, idx) => (
            <i key={idx} />
          ))}
        </div>

        {/* Centered Initial Hero Copy */}
        <div className="hero-copy-anchor relative z-10 mx-auto my-auto flex w-full max-w-[980px] flex-col items-center px-5 pt-24 text-center sm:px-6 md:pt-16">
          <p className="hero-intro-fade aeruk-eyebrow mb-4 text-[10px] text-[var(--text-muted)] sm:mb-6 sm:text-xs">
            {PROFILE.heroEyebrow}
          </p>

          <h1
            id="hero-title"
            className="text-[clamp(30px,5.2vw,68px)] font-bold leading-[1.06] tracking-[-0.04em] text-[var(--text)]"
          >
            <span className="reveal-mask">
              <span className="hero-line-inner block">{PROFILE.heroLeadLine1}</span>
            </span>
            <span className="reveal-mask">
              <span className="hero-line-inner block">
                {PROFILE.heroLeadLine2Prefix}{' '}
                <em className="text-[1.28em] leading-[0.84] text-[var(--cyan)]">
                  {PROFILE.heroLeadLine2Italic}
                </em>
              </span>
            </span>
          </h1>

          <p className="hero-intro-fade mt-7 max-w-[600px] text-base leading-[1.62] text-[var(--text-muted)] sm:text-[17px]">
            {PROFILE.heroSubcopy}
          </p>

          <div className="hero-intro-fade mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => scrollTo('#contact', -84)}
              className="aeruk-btn-blue"
            >
              <RollingText text="Start a project" />
            </button>

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="aeruk-btn"
            >
              <Download className="h-4 w-4 text-[var(--cyan)]" />
              <RollingText text="Download Resume" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="border border-transparent px-3 py-2 font-mono-tech text-[11px] tracking-[0.14em] text-[var(--text-muted)] uppercase transition-colors hover:text-[var(--cyan)]"
            >
              Preview CV
            </button>
          </div>
        </div>

        {/* Desktop Scroll-Choreographed Story Chapters */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 hidden items-center justify-center md:flex"
        >
          {PROFILE.storyChapters.map((chap, idx) => (
            <div
              key={chap.prefix}
              className="story-chapter-desktop absolute max-w-[660px] px-6 text-center opacity-0"
            >
              <p className="aeruk-eyebrow mb-4 text-[var(--cyan)]">0{idx + 1} / PHILOSOPHY</p>
              <h2 className="text-[clamp(44px,5.6vw,68px)] font-bold leading-[1.04] tracking-[-0.04em] text-[var(--text)]">
                {chap.prefix}
                <br />
                <em className="text-[1.35em] leading-[0.82] text-[var(--cyan)]">
                  {chap.italic}
                </em>
              </h2>
              <p className="mx-auto mt-6 max-w-[480px] text-[17px] leading-[1.5] text-[var(--text-muted)]">
                {chap.copy}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Anchor Bar (Socials + Scroll Hint) */}
        <div className="hero-intro-fade aeruk-container relative z-10 flex flex-col items-center justify-between gap-4 border-t border-[var(--line)] py-5 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-4">
            {PROFILE.socials.map((soc) => (
              <a
                key={soc.id}
                href={soc.url}
                target="_blank"
                rel="noreferrer"
                data-cursor="OPEN"
                className="group inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.12em] text-[var(--text-muted)] uppercase transition-colors hover:text-[var(--text)]"
              >
                <SocialIcon platform={soc.platform} className="h-3.5 w-3.5 text-[var(--cyan)]" />
                <RollingText text={soc.label} />
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollTo('#work', -84)}
            className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.16em] text-[var(--text-muted)] uppercase transition-colors hover:text-[var(--cyan)]"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[var(--cyan)]" />
          </button>
        </div>
      </div>

      {/* Mobile Stacked Story Chapters (Smooth without Scroll Lock on Phones) */}
      <div className="aeruk-container relative z-10 space-y-16 border-t border-[var(--line)] py-16 md:hidden">
        {PROFILE.storyChapters.map((chap, idx) => (
          <div key={chap.prefix} className="max-w-md">
            <p className="aeruk-eyebrow mb-3 text-[var(--cyan)]">0{idx + 1} / PHILOSOPHY</p>
            <h2 className="text-4xl font-bold leading-[1.06] tracking-[-0.04em] text-[var(--text)]">
              {chap.prefix} <em className="text-[1.3em] text-[var(--cyan)]">{chap.italic}</em>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">{chap.copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
