import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

const RING_CIRCUMFERENCE = 2 * Math.PI * 52;

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const ringProgressRef = useRef<SVGCircleElement | null>(null);
  const firedReadyRef = useRef(false);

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
          if (!firedReadyRef.current) {
            firedReadyRef.current = true;
            onComplete();
          }
        },
      });

      // Stage 1: Kinetic name & orbital ring entrance
      tl.fromTo(
        '.pre-word',
        { yPercent: 115, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.65, stagger: 0.1, ease: 'power4.out' },
        0
      )
        .fromTo(
          '.pre-aura',
          { scale: 0.65, opacity: 0.25 },
          { scale: 1.15, opacity: 0.9, duration: 1.1, ease: 'power2.out' },
          0
        )
        // Continuous counter + circular orbital SVG sweep + hairline progress
        .to(
          counter,
          {
            value: 100,
            duration: 1.15,
            ease: 'power2.inOut',
            onUpdate: () => {
              const val = Math.round(counter.value);
              setPercent(val);
              if (barRef.current) {
                barRef.current.style.transform = `scaleX(${val / 100})`;
              }
              if (ringProgressRef.current) {
                const offset = RING_CIRCUMFERENCE * (1 - val / 100);
                ringProgressRef.current.style.strokeDashoffset = `${offset}`;
              }
            },
          },
          0.1
        )
        // Subtle dashed ring rotation
        .to(
          '.pre-orbit-spin',
          {
            rotation: 180,
            duration: 1.3,
            ease: 'power2.inOut',
          },
          0
        )
        // Stage 2: Foreground telemetry lift & fade
        .to(
          '.preloader-foreground',
          {
            y: -20,
            scale: 1.03,
            opacity: 0,
            duration: 0.3,
            ease: 'power3.in',
          },
          '+=0.06'
        )
        // Trigger hero animation right as center curtains begin parting
        .add(() => {
          if (!firedReadyRef.current) {
            firedReadyRef.current = true;
            onComplete();
          }
        })
        // Stage 3: 6-column staggered center-outward curtain reveal
        .to(
          '.pre-curtain-col',
          {
            scaleY: 0,
            transformOrigin: '50% 0%',
            duration: 0.62,
            stagger: { each: 0.045, from: 'center' },
            ease: 'power4.inOut',
          },
          '-=0.05'
        );
    }, rootRef);

    return () => ctx.revert();
  }, [onComplete]);

  if (done) return null;

  const statusText =
    percent < 40
      ? 'INITIALIZING INTERFACE'
      : percent < 80
        ? 'CALIBRATING WEBGL FIELD'
        : percent < 100
          ? 'SYNCING GSAP + LENIS'
          : 'EXPERIENCE READY';

  return (
    <div
      ref={rootRef}
      className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
      aria-hidden="true"
    >
      {/* 6-Column Vertical Architectural Curtain */}
      <div className="absolute inset-0 grid grid-cols-6">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="pre-curtain-col relative h-full w-full border-r border-[var(--line)] bg-[var(--bg)] last:border-r-0"
          >
            <span className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[var(--blue)] to-[var(--cyan)] opacity-85 shadow-[0_0_16px_var(--cyan)]" />
          </div>
        ))}
      </div>

      {/* Foreground Cinematic Stage */}
      <div className="preloader-foreground relative z-10 flex h-full w-full flex-col justify-between px-[var(--margin)] py-6 sm:py-8">
        {/* Top HUD Strip */}
        <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.18em] text-[var(--text-muted)] uppercase sm:text-[11px]">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-[var(--cyan)] shadow-[0_0_10px_var(--cyan)]" />
            JG // STUDIO 2026
          </span>
          <span>JAMNAGAR · IN</span>
        </div>

        {/* Center Monogram Ring + Masked Editorial Title */}
        <div className="relative my-auto flex flex-col items-center text-center">
          {/* Ambient Glow */}
          <div
            className="pre-aura pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px] sm:h-72 sm:w-72"
            style={{
              background:
                'radial-gradient(circle, var(--cyan) 0%, var(--blue) 55%, transparent 100%)',
            }}
          />

          {/* Orbital SVG Progress Ring with Centered Vector JG Emblem */}
          <div className="relative mb-7 flex h-32 w-32 items-center justify-center sm:mb-9 sm:h-40 sm:w-40">
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
              viewBox="0 0 120 120"
            >
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="var(--line-strong)"
                strokeWidth="1"
              />
              <circle
                ref={ringProgressRef}
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="var(--cyan)"
                strokeWidth="2"
                strokeLinecap="square"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={RING_CIRCUMFERENCE}
              />
            </svg>

            <svg
              className="pre-orbit-spin pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 120 120"
            >
              <circle
                cx="60"
                cy="60"
                r="43"
                fill="none"
                stroke="var(--blue)"
                strokeWidth="1.2"
                strokeDasharray="4 6"
              />
            </svg>

            {/* Centered Geometric JG. Monogram */}
            <svg
              className="relative z-10 h-11 w-11 sm:h-12 sm:w-12"
              viewBox="0 0 64 64"
              fill="none"
            >
              <path
                d="M23.5 18.5V37.5C23.5 41.6421 20.366 44.5 16.5 44.5C13.7 44.5 11.7 42.9 11 40.5"
                stroke="currentColor"
                className="text-[var(--text)]"
                strokeWidth="5"
                strokeLinecap="square"
                strokeLinejoin="round"
              />
              <path
                d="M47 23C45.3 19.9 42.3 18.5 38.8 18.5C32.8 18.5 29 23.4 29 31.5C29 39.6 32.8 44.5 39.2 44.5C44.5 44.5 48 41 48 35V32H39.5"
                stroke="currentColor"
                className="text-[var(--text)]"
                strokeWidth="5"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
              <rect x="51" y="40.5" width="5" height="5" fill="var(--cyan)" />
            </svg>
          </div>

          {/* Masked Wordmark Reveal */}
          <h2 className="flex flex-wrap items-baseline justify-center gap-x-3 text-[clamp(34px,6.8vw,84px)] font-bold leading-none tracking-[-0.04em] text-[var(--text)]">
            <span className="reveal-mask">
              <span className="pre-word block">Jatin</span>
            </span>
            <span className="reveal-mask">
              <em className="pre-word block text-[1.16em] text-[var(--cyan)]">Gangani.</em>
            </span>
          </h2>

          <p className="mt-4 font-mono-tech text-[10px] tracking-[0.22em] text-[var(--text-muted)] uppercase sm:text-xs">
            {statusText}
          </p>
        </div>

        {/* Bottom Progress Counter & Hairline */}
        <div className="space-y-3">
          <div className="flex items-end justify-between font-mono-tech">
            <span className="text-[10px] tracking-[0.16em] text-[var(--text-muted)] uppercase sm:text-[11px]">
              REACT · TYPESCRIPT · GSAP · LENIS · THREE.JS
            </span>
            <span className="text-3xl font-medium tabular-nums text-[var(--cyan)] sm:text-5xl">
              {String(percent).padStart(3, '0')}%
            </span>
          </div>
          <div className="h-[1.5px] w-full overflow-hidden bg-[var(--line-strong)]">
            <div
              ref={barRef}
              className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-[var(--blue)] via-[var(--cyan)] to-[var(--cyan)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
