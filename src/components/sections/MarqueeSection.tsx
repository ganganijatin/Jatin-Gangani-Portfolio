import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TECH_STACK } from '../../data/experience';

gsap.registerPlugin(ScrollTrigger);

export const MarqueeSection: React.FC = () => {
  const wrapRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tween = gsap.to(trackRef.current, {
        xPercent: -50,
        duration: 30,
        ease: 'none',
        repeat: -1,
      });

      ScrollTrigger.create({
        trigger: wrapRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 420, 3);
          const dir = self.direction === -1 ? -1 : 1;
          gsap.to(tween, {
            timeScale: boost * dir,
            duration: 0.3,
            overwrite: true,
            onComplete: () => {
              gsap.to(tween, { timeScale: dir, duration: 0.8 });
            },
          });
        },
      });
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  const stripItems = [
    'OPEN FOR FREELANCE',
    'JOINING STARTUPS',
    'PROJECT COLLABS',
    ...TECH_STACK,
  ];

  return (
    <section
      ref={wrapRef}
      aria-label="Capabilities and availability ticker"
      className="relative overflow-hidden border-y border-[var(--line)] bg-[var(--bg)] py-6 select-none"
    >
      <div className="overflow-hidden">
        <div ref={trackRef} className="flex w-max items-center gap-12 whitespace-nowrap">
          {[...stripItems, ...stripItems, ...stripItems].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-12">
              <span className="font-mono-tech text-xs tracking-[0.2em] text-[var(--text-muted)] uppercase transition-colors hover:text-[var(--text)]">
                {item}
              </span>
              <span className="h-1 w-1 bg-[var(--cyan)]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
