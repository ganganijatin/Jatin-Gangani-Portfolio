import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Film, LayoutGrid } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import type { ProjectCategory, ProjectItem } from '../../types/portfolio';
import { ProjectPreviewGraphic } from '../projects/ProjectPreviewGraphic';
import { RollingText } from '../motion/RollingText';

gsap.registerPlugin(ScrollTrigger);

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'React & Full-Stack',
  'WordPress',
  'UI/UX Design',
];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [viewMode, setViewMode] = useState<'reel' | 'grid'>('reel');
  const [activeIndex, setActiveIndex] = useState(0);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  // Use sticky horizontal reel on desktop (1024px+) when 3+ projects are visible in Reel mode
  const useHorizontalReel = viewMode === 'reel' && filteredProjects.length > 2;

  useLayoutEffect(() => {
    if (!useHorizontalReel) {
      if (runwayRef.current) {
        runwayRef.current.style.height = '';
      }
      ScrollTrigger.refresh();
      return;
    }

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const track = trackRef.current;
        const runway = runwayRef.current;
        if (!track || !runway) return;

        const updateRunwayHeight = () => {
          const dist = Math.max(0, track.scrollWidth - window.innerWidth + 120);
          runway.style.height = `${window.innerHeight + dist}px`;
          return dist;
        };

        updateRunwayHeight();

        // Pure sticky + ScrollTrigger scrub without DOM reparenting (prevents React removeChild mismatch)
        const tween = gsap.to(track, {
          x: () => -updateRunwayHeight(),
          ease: 'none',
          scrollTrigger: {
            trigger: runway,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.05,
            invalidateOnRefresh: true,
            onRefresh: () => {
              updateRunwayHeight();
            },
            onUpdate: (self) => {
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${self.progress})`;
              }
              const idx = Math.min(
                filteredProjects.length - 1,
                Math.floor(self.progress * filteredProjects.length)
              );
              setActiveIndex(idx);
            },
          },
        });

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
          runway.style.height = '';
        };
      });
    }, sectionRef);

    ScrollTrigger.refresh();

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [useHorizontalReel, filteredProjects.length]);

  useLayoutEffect(() => {
    if (useHorizontalReel) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.aeruk-project-card',
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.08, ease: 'power3.out' }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [activeCategory, viewMode, useHorizontalReel]);

  const handleCardTilt = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const xRatio = (e.clientX - rect.left) / rect.width - 0.5;
    const yRatio = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(card, {
      rotateY: xRatio * 5,
      rotateX: -yRatio * 5,
      transformPerspective: 1000,
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const handleCardReset = (e: React.MouseEvent<HTMLElement>) => {
    gsap.to(e.currentTarget, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.55,
      ease: 'elastic.out(1, 0.5)',
      overwrite: 'auto',
    });
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative overflow-x-clip py-[clamp(72px,7vw,110px)]"
    >
      {/* Header Controls */}
      <div className="aeruk-container">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <h2 className="text-[clamp(44px,4.8vw,68px)] font-bold leading-[1.06] tracking-[-0.04em] text-[var(--text)]">
            Selected
            <br />
            <em className="text-[1.34em] leading-[0.85] text-[var(--text)]">work</em>
          </h2>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <div className="flex flex-wrap items-center gap-4">
              <p className="aeruk-eyebrow">
                Selected projects / 01 to 0{PROJECTS.length}
              </p>

              {/* Cinema Reel vs Editorial Grid Toggle (Desktop 1024px+) */}
              <div className="hidden items-center border border-[var(--line-strong)] bg-[var(--surface)] p-0.5 lg:inline-flex">
                <button
                  type="button"
                  onClick={() => setViewMode('reel')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 font-mono-tech text-[10px] uppercase transition-colors ${
                    viewMode === 'reel'
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  <Film className="h-3 w-3" />
                  Reel
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 font-mono-tech text-[10px] uppercase transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  <LayoutGrid className="h-3 w-3" />
                  Grid
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
              {CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(category)}
                    className={
                      active
                        ? 'aeruk-btn-blue !h-9 !min-h-9 !px-4 !text-xs'
                        : 'aeruk-btn !h-9 !min-h-9 !px-4 !text-xs'
                    }
                  >
                    <RollingText text={category} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Mode A: Sticky Horizontal Cinema Reel (Desktop 1024px+, zero DOM reparenting) */}
      <div
        ref={runwayRef}
        className={`relative mt-10 ${useHorizontalReel ? 'hidden lg:block' : 'hidden'}`}
      >
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-16">
          {/* Live Reel Telemetry */}
          <div className="aeruk-container mb-5 flex items-center justify-between gap-6">
            <div className="flex items-center gap-3 font-mono-tech text-xs">
              <span className="text-[var(--cyan)]">0{activeIndex + 1}</span>
              <span className="text-[var(--text-muted)]">/ 0{filteredProjects.length}</span>
              <span className="ml-2 border-l border-[var(--line-strong)] pl-3 text-[var(--text)] uppercase">
                {filteredProjects[activeIndex]?.title}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
                Scroll to glide gallery
              </span>
              <div className="h-[2px] w-44 overflow-hidden bg-[var(--line)]">
                <div
                  ref={progressBarRef}
                  className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-[var(--blue)] to-[var(--cyan)]"
                />
              </div>
            </div>
          </div>

          {/* Horizontal Sliding Track */}
          <div
            ref={trackRef}
            className="flex w-max items-center gap-10 pl-[var(--margin)] pr-24 will-change-transform"
          >
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                onMouseMove={handleCardTilt}
                onMouseLeave={handleCardReset}
                onClick={() => onSelectProject(project)}
                data-cursor="VIEW"
                className="group w-[540px] shrink-0 cursor-pointer will-change-transform xl:w-[660px]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-[var(--line-strong)] bg-[#0c1721] transition-colors duration-300 group-hover:border-[var(--cyan)] group-hover:shadow-[0_24px_65px_rgba(0,0,0,0.55),0_0_28px_var(--glow)]">
                  <ProjectPreviewGraphic project={project} />
                </div>

                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono-tech text-xs text-[var(--cyan)]">
                      {project.indexLabel}
                    </span>
                    <h3 className="text-2xl font-bold tracking-[-0.02em] text-[var(--text)] transition-colors group-hover:text-[var(--cyan)]">
                      {project.title}
                    </h3>
                    <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                      / {project.stack.slice(0, 3).join(' · ')}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[var(--cyan)] uppercase hover:underline"
                      >
                        {project.figmaEmbedUrl ? 'Figma' : 'Live'}
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                    <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                      {project.year}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Mode B: Staggered Editorial Grid (Always on Mobile/Tablet, or Desktop when Grid/Filtered) */}
      <div
        className={`aeruk-container mt-[clamp(48px,5vw,92px)] ${
          useHorizontalReel ? 'lg:hidden' : ''
        }`}
      >
        <div className="grid grid-cols-1 gap-y-16 md:grid-cols-12 md:gap-y-14">
          {filteredProjects.map((project, idx) => {
            const isRightColumn = idx % 2 === 1;
            return (
              <article
                key={project.id}
                onMouseMove={handleCardTilt}
                onMouseLeave={handleCardReset}
                onClick={() => onSelectProject(project)}
                data-cursor="VIEW"
                className={`aeruk-project-card group cursor-pointer will-change-transform ${
                  isRightColumn
                    ? 'md:col-span-6 md:col-start-7 md:mt-[clamp(72px,9vw,150px)]'
                    : 'md:col-span-5 md:col-start-1'
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-[var(--line)] bg-[#0c1721] transition-colors duration-300 group-hover:border-[var(--cyan)]">
                  <ProjectPreviewGraphic project={project} />
                </div>

                <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-[var(--text)] transition-colors group-hover:text-[var(--cyan)]">
                      {project.title}
                    </h3>
                    <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                      / {project.stack.slice(0, 3).join(' · ')}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[var(--cyan)] uppercase hover:underline"
                      >
                        {project.figmaEmbedUrl ? 'Figma' : 'Live'}
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                    <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                      {project.year}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
