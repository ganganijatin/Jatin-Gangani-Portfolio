import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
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
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.aeruk-project-card',
        { y: 48, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.aeruk-project-card',
        { y: 20, opacity: 0.3 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.06, ease: 'power2.out' }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [activeCategory]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative py-[clamp(72px,7vw,120px)]"
    >
      <div className="aeruk-container">
        {/* Aerukart Section Heading Split */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <h2 className="text-[clamp(44px,4.8vw,68px)] font-bold leading-[1.06] tracking-[-0.04em] text-[var(--text)]">
            Selected
            <br />
            <em className="text-[1.34em] leading-[0.85] text-[var(--text)]">work</em>
          </h2>

          <div className="flex flex-col items-start gap-5 lg:items-end">
            <p className="aeruk-eyebrow">
              Selected projects / 01 to 0{PROJECTS.length}
            </p>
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

        {/* Exact Aerukart Staggered 12-Column Editorial Grid */}
        <div className="mt-[clamp(56px,6vw,108px)] grid grid-cols-1 gap-y-16 md:grid-cols-12 md:gap-y-14">
          {filteredProjects.map((project, idx) => {
            const isRightColumn = idx % 2 === 1;
            return (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                data-cursor="VIEW"
                className={`aeruk-project-card group cursor-pointer ${
                  isRightColumn
                    ? 'md:col-span-6 md:col-start-7 md:mt-[clamp(72px,9vw,150px)]'
                    : 'md:col-span-5 md:col-start-1'
                }`}
              >
                {/* Sharp 16:9 / 16:10 Media Frame */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-[var(--line)] bg-[#0c1721] transition-colors duration-300 group-hover:border-[var(--cyan)]">
                  <ProjectPreviewGraphic project={project} />
                </div>

                {/* Aerukart-style Clean Meta Bar Below Card */}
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
                        Live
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
