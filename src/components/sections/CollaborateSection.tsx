import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { COLLABORATION_TRACKS } from '../../data/experience';
import { RollingText } from '../motion/RollingText';

gsap.registerPlugin(ScrollTrigger);

interface CollaborateSectionProps {
  onSelectTrack: (preset: string) => void;
}

export const CollaborateSection: React.FC<CollaborateSectionProps> = ({ onSelectTrack }) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.collab-item',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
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
      id="collaborate"
      ref={sectionRef}
      className="relative border-t border-[var(--line)] py-[clamp(80px,9vw,130px)]"
      style={{
        background:
          'radial-gradient(at 0% 50%, color-mix(in srgb, var(--blue) 28%, transparent), transparent 68%)',
      }}
    >
      <div className="aeruk-container">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Heading Column (Aerukart 04 / Collaborations layout) */}
          <div className="min-w-0 lg:col-span-4">
            <p className="aeruk-eyebrow">04 / Collaborations</p>
            <h2 className="mt-5 text-[clamp(38px,4.2vw,58px)] font-bold leading-[1.08] tracking-[-0.04em] text-[var(--text)]">
              Open to
              <br />
              <em className="text-[1.3em] leading-[0.85] text-[var(--cyan)]">build next.</em>
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[var(--text-muted)]">
              Actively available for client freelance work, joining ambitious startup engineering
              teams, and co-building products from idea to launch.
            </p>
          </div>

          {/* Right Architectural Tracks */}
          <div className="min-w-0 divide-y divide-[var(--line)] border-y border-[var(--line)] lg:col-span-8">
            {COLLABORATION_TRACKS.map((track) => (
              <div
                key={track.id}
                className="collab-item group grid gap-6 py-8 md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-7">
                  <div className="flex items-center gap-3 font-mono-tech text-[11px] uppercase">
                    <span className="text-[var(--cyan)]">{track.number}</span>
                    <span className="text-[var(--text-muted)]">// {track.badge}</span>
                  </div>

                  <h3 className="mt-2.5 text-3xl font-bold tracking-[-0.03em] text-[var(--text)] sm:text-4xl">
                    {track.title}{' '}
                    <em className="text-[1.22em] text-[var(--cyan)]">{track.italicTitle}</em>
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                    {track.description}
                  </p>
                </div>

                <div className="flex flex-col justify-between gap-4 md:col-span-5 md:items-end">
                  <ul className="space-y-1 text-xs text-[var(--text-muted)] md:text-right">
                    {track.idealFor.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => onSelectTrack(track.inquiryPreset)}
                    data-cursor="SELECT"
                    className="aeruk-btn group-hover:border-[var(--cyan)] group-hover:text-[var(--cyan)]"
                  >
                    <RollingText text={track.ctaLabel} />
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
