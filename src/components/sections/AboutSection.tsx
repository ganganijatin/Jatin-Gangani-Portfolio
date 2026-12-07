import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Download, FileText, GraduationCap, MapPin } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { EDUCATION, EXPERIENCES, LANGUAGES } from '../../data/experience';
import { RollingText } from '../motion/RollingText';
import { TechPhysicsPlayground } from '../canvas/TechPhysicsPlayground';

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  onOpenResume: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenResume }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeTab, setActiveTab] = useState<'experience' | 'education'>('experience');

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative border-t border-[var(--line)] py-[clamp(80px,9vw,140px)]"
    >
      <div className="aeruk-container">
        {/* Aerukart 10-column asymmetrical editorial split */}
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-3">
            <p className="about-reveal aeruk-eyebrow">02 / Behind Jatin</p>
            <div className="about-reveal mt-5 space-y-2 font-mono-tech text-[11px] text-[var(--text-muted)]">
              <div className="flex items-center gap-2 text-[var(--text)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--cyan)]" />
                <span>{PROFILE.location}</span>
              </div>
              {LANGUAGES.map((l) => (
                <div key={l.name}>
                  {l.name} — {l.level}
                </div>
              ))}
            </div>
          </div>

          <div className="min-w-0 lg:col-span-9">
            <h2 className="about-reveal text-[clamp(36px,4.5vw,60px)] font-bold leading-[1.1] tracking-[-0.04em] text-[var(--text)]">
              {PROFILE.aboutHeadingPrefix}
              <br />
              <em className="text-[1.3em] leading-[0.88] text-[var(--text)]">
                {PROFILE.aboutHeadingItalic}
              </em>
            </h2>

            <p className="about-reveal mt-7 max-w-[780px] text-lg leading-[1.55] text-[var(--text-muted)] sm:text-[21px]">
              {PROFILE.aboutLead}
            </p>

            <div className="about-reveal mt-5 grid max-w-[780px] gap-4 text-sm leading-relaxed text-[var(--text-muted)] sm:grid-cols-2">
              {PROFILE.aboutStory.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="about-reveal mt-8 flex flex-wrap gap-3.5">
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="aeruk-btn-blue"
              >
                <Download className="h-4 w-4" />
                <RollingText text="Download Original Resume" />
              </a>

              <button type="button" onClick={onOpenResume} className="aeruk-btn">
                <FileText className="h-4 w-4 text-[var(--cyan)]" />
                <RollingText text="Preview Resume PDF" />
              </button>
            </div>

            {/* Clean Architectural Metrics Strip */}
            <div className="about-reveal mt-12 grid grid-cols-2 border-y border-[var(--line)] sm:grid-cols-4">
              {PROFILE.metrics.map((m, idx) => (
                <div
                  key={m.label}
                  className={`py-5 ${idx > 0 ? 'sm:border-l sm:border-[var(--line)] sm:pl-5' : ''} ${
                    idx % 2 === 1 ? 'border-l border-[var(--line)] pl-4 sm:pl-5' : 'pr-4'
                  }`}
                >
                  <div className="aeruk-eyebrow !text-[10px]">{m.label}</div>
                  <div className="mt-2 text-xl font-bold tracking-tight text-[var(--text)] sm:text-2xl">
                    {m.value}
                  </div>
                  <p className="mt-1 text-xs leading-snug text-[var(--text-muted)]">{m.detail}</p>
                </div>
              ))}
            </div>

            {/* Experience / Education Switcher */}
            <div className="about-reveal mt-10">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-4">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('experience')}
                    className={
                      activeTab === 'experience'
                        ? 'aeruk-btn-blue !h-9 !min-h-9 !px-4 !text-xs'
                        : 'aeruk-btn !h-9 !min-h-9 !px-4 !text-xs'
                    }
                  >
                    <Briefcase className="h-3.5 w-3.5" />
                    Work Experience
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('education')}
                    className={
                      activeTab === 'education'
                        ? 'aeruk-btn-blue !h-9 !min-h-9 !px-4 !text-xs'
                        : 'aeruk-btn !h-9 !min-h-9 !px-4 !text-xs'
                    }
                  >
                    <GraduationCap className="h-3.5 w-3.5" />
                    Education
                  </button>
                </div>

                <span className="aeruk-eyebrow text-[var(--cyan)]">
                  {activeTab === 'experience' ? 'Career Log' : 'Academic Background'}
                </span>
              </div>

              {activeTab === 'experience' ? (
                <div className="divide-y divide-[var(--line)]">
                  {EXPERIENCES.map((exp) => (
                    <div key={exp.id} className="grid gap-4 py-6 md:grid-cols-12">
                      <div className="md:col-span-4">
                        <div className="font-mono-tech text-xs text-[var(--cyan)]">
                          {exp.period}
                        </div>
                        <h3 className="mt-1 text-xl font-bold text-[var(--text)]">{exp.role}</h3>
                        <p className="text-sm text-[var(--text-muted)]">
                          {exp.company} · {exp.location}
                        </p>
                      </div>
                      <div className="md:col-span-8">
                        <ul className="space-y-1.5 text-sm text-[var(--text-muted)]">
                          {exp.highlights.map((item) => (
                            <li key={item} className="flex gap-2">
                              <span className="text-[var(--cyan)]">—</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {exp.stack.map((s) => (
                            <span
                              key={s}
                              className="border border-[var(--line)] px-2.5 py-0.5 font-mono-tech text-[10px] text-[var(--text-muted)]"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="divide-y divide-[var(--line)]">
                  {EDUCATION.map((edu) => (
                    <div key={edu.degree} className="grid gap-3 py-5 md:grid-cols-12">
                      <div className="font-mono-tech text-xs text-[var(--cyan)] md:col-span-3">
                        {edu.period}
                      </div>
                      <div className="md:col-span-6">
                        <h3 className="text-base font-bold text-[var(--text)]">{edu.degree}</h3>
                        <p className="text-sm text-[var(--text-muted)]">{edu.institution}</p>
                        <p className="mt-1 text-xs text-[var(--text-muted)]">{edu.focus}</p>
                      </div>
                      <div className="flex items-start md:col-span-3 md:justify-end">
                        {edu.score && (
                          <span className="border border-[var(--line-strong)] px-3 py-1 font-mono-tech text-xs text-[var(--cyan)]">
                            {edu.score}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Interactive 2D Physics Tech Stack Playground */}
            <div className="about-reveal">
              <TechPhysicsPlayground />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
