import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES, PROCESS_STEPS } from '../../data/services';
import { PROJECTS } from '../../data/projects';
import { ProjectPreviewGraphic } from '../projects/ProjectPreviewGraphic';
import { RollingText } from '../motion/RollingText';
import type { ProjectItem } from '../../types/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface ApproachSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export const ApproachSection: React.FC<ApproachSectionProps> = ({ onSelectProject }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const previewCardRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeService = SERVICES[activeIndex] ?? SERVICES[0];
  const previewProject = useMemo(
    () => PROJECTS.find((p) => p.id === activeService.previewProjectId) ?? PROJECTS[0],
    [activeService]
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.approach-anim',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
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
    if (!previewCardRef.current) return;
    gsap.fromTo(
      previewCardRef.current,
      { opacity: 0.45, scale: 0.985 },
      { opacity: 1, scale: 1, duration: 0.45, ease: 'power3.out', overwrite: true }
    );
  }, [activeIndex]);

  return (
    <section
      id="approach"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[var(--line)] py-[clamp(80px,9vw,130px)]"
    >
      {/* Aerukart-style sweeping right-hand aurora glow */}
      <div className="expertise-glow" aria-hidden="true" />

      <div className="aeruk-container relative z-10">
        <p className="approach-anim aeruk-eyebrow">03 / My approach</p>

        <h2 className="approach-anim mt-4 text-[clamp(40px,4.8vw,64px)] font-bold leading-[1.06] tracking-[-0.04em] text-[var(--text)]">
          What I do.
          <br />
          <em className="text-[1.32em] leading-[0.86] text-[var(--text)]">How I work.</em>
        </h2>

        {/* Aerukart 10-column split */}
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="approach-anim min-w-0 space-y-6 lg:col-span-5">
            <p className="max-w-[440px] text-[17px] leading-[1.5] text-[var(--text-muted)]">
              I design high-contrast interfaces and build production web applications. Depending on
              the brief, I can handle Figma UI/UX, GSAP motion frontend, full-stack APIs, or
              custom WordPress delivery.
            </p>

            {/* Live Changing Project Preview */}
            <div
              onClick={() => onSelectProject(previewProject)}
              data-cursor="VIEW"
              className="group cursor-pointer"
            >
              <div className="mb-2.5 flex items-center justify-between font-mono-tech text-[11px] text-[var(--text-muted)] uppercase">
                <span>Featured {activeService.title} Work</span>
                <span className="text-[var(--cyan)]">Open Case ↗</span>
              </div>
              <div
                ref={previewCardRef}
                className="aspect-[16/10] w-full overflow-hidden border border-[var(--line-strong)] bg-[#0c1721] transition-colors duration-300 group-hover:border-[var(--cyan)]"
              >
                <ProjectPreviewGraphic project={previewProject} />
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="text-lg font-semibold text-[var(--cyan)] transition-colors duration-300">
                  {previewProject.title}
                </span>
                <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                  {previewProject.year}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Smooth Grid-Animated Numbered Discipline List */}
          <div className="approach-anim min-w-0 divide-y divide-[var(--line)] border-y border-[var(--line)] lg:col-span-7">
            {SERVICES.map((svc, idx) => {
              const active = idx === activeIndex;
              return (
                <div
                  key={svc.number}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className="cursor-pointer py-6 transition-colors duration-300"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="flex items-baseline gap-4 sm:gap-10">
                      <span
                        className={`font-mono-tech text-xs transition-colors duration-300 sm:text-sm ${
                          active ? 'text-[var(--cyan)]' : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {svc.number}
                      </span>
                      <h3
                        className={`text-xl font-bold tracking-[-0.03em] transition-colors duration-300 sm:text-[38px] sm:leading-[1.1] ${
                          active ? 'text-[var(--text)]' : 'text-[var(--text-muted)]'
                        }`}
                      >
                        <RollingText text={svc.title} />{' '}
                        <em
                          className={`text-[1.2em] transition-colors duration-300 ${
                            active ? 'text-[var(--cyan)]' : 'text-[var(--text-muted)]'
                          }`}
                        >
                          {svc.subtitle}
                        </em>
                      </h3>
                    </div>

                    <span
                      className={`shrink-0 font-mono-tech text-[10px] uppercase transition-opacity duration-300 sm:text-xs ${
                        active ? 'text-[var(--cyan)] opacity-100' : 'opacity-40'
                      }`}
                    >
                      {active ? 'Active' : 'Inspect'}
                    </span>
                  </div>

                  {/* Smooth height & opacity accordion transition */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity,margin] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      active ? 'mt-4 grid-rows-[1fr] opacity-100' : 'mt-0 grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="space-y-4 pl-0 sm:pl-14">
                        <p className="max-w-xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                          {svc.description}
                        </p>
                        <div className="flex flex-wrap gap-2 pb-1">
                          {svc.deliverables.map((d) => (
                            <span
                              key={d}
                              className="border border-[var(--line-strong)] bg-[var(--surface)] px-3 py-1 font-mono-tech text-[11px] text-[var(--text)]"
                            >
                              {d}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4-Step Execution Strip */}
        <div className="approach-anim mt-16 grid border-t border-[var(--line)] pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, i) => (
            <div
              key={step.step}
              className={`py-4 ${
                i > 0 ? 'lg:border-l lg:border-[var(--line)] lg:pl-6' : ''
              } pr-5`}
            >
              <div className="font-mono-tech text-xs text-[var(--cyan)]">STEP {step.step}</div>
              <h3 className="mt-2 text-lg font-bold text-[var(--text)]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
