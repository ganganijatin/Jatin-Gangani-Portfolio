import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const [percent, setPercent] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDone(true);
      onComplete();
      return;
    }

    const counter = { value: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          onComplete();
        },
      });

      tl.to(counter, {
        value: 100,
        duration: 0.95,
        ease: 'power2.inOut',
        onUpdate: () => {
          const val = Math.round(counter.value);
          setPercent(val);
          if (barRef.current) {
            barRef.current.style.transform = `scaleX(${val / 100})`;
          }
        },
      })
        .to(
          '.preloader-fade',
          {
            y: -14,
            opacity: 0,
            duration: 0.3,
            ease: 'power2.in',
          },
          '-=0.1'
        )
        .to(rootRef.current, {
          yPercent: -100,
          duration: 0.68,
          ease: 'power4.inOut',
        });
    }, rootRef);

    return () => ctx.revert();
  }, [onComplete]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[var(--bg)] px-[var(--margin)] py-8"
      aria-hidden="true"
    >
      <div className="preloader-fade flex items-center justify-between font-mono-tech text-[11px] tracking-[0.2em] text-[var(--text-muted)] uppercase">
        <span>JATIN GANGANI // PORTFOLIO</span>
        <span>JAMNAGAR · IN</span>
      </div>

      <div className="preloader-fade my-auto">
        <div className="text-4xl font-bold tracking-[-0.04em] text-[var(--text)] sm:text-6xl md:text-7xl">
          Jatin <em className="text-[1.22em] text-[var(--cyan)]">Gangani.</em>
        </div>
      </div>

      <div className="preloader-fade space-y-3">
        <div className="flex items-end justify-between font-mono-tech">
          <span className="text-[11px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
            WEB DEVELOPMENT · UI/UX · MOTION
          </span>
          <span className="text-3xl font-medium tabular-nums text-[var(--cyan)] sm:text-5xl">
            {String(percent).padStart(3, '0')}%
          </span>
        </div>
        <div className="h-[1px] w-full overflow-hidden bg-[var(--line-strong)]">
          <div
            ref={barRef}
            className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-[var(--blue)] to-[var(--cyan)]"
          />
        </div>
      </div>
    </div>
  );
};
