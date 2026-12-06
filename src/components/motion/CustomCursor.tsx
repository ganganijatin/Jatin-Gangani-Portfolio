import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export const CustomCursor: React.FC = () => {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const [cursorLabel, setCursorLabel] = useState<string>('');
  const [isInteractive, setIsInteractive] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    document.body.classList.add('has-custom-cursor');
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    const ringX = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' });
    const dotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power2.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power2.out' });

    const onMove = (e: MouseEvent) => {
      setIsVisible(true);
      ringX(e.clientX);
      ringY(e.clientY);
      dotX(e.clientX);
      dotY(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest('[data-cursor]') as HTMLElement | null;
      const interactiveEl = target?.closest('a, button, input, textarea, select, [role="button"]');

      if (cursorEl) {
        setCursorLabel(cursorEl.getAttribute('data-cursor') || '');
        setIsInteractive(true);
      } else if (interactiveEl) {
        setCursorLabel('');
        setIsInteractive(true);
      } else {
        setCursorLabel('');
        setIsInteractive(false);
      }
    };

    const onLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches) {
    return null;
  }

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height,background-color,border-color,opacity] duration-200 flex items-center justify-center ${
          !isVisible ? 'opacity-0' : 'opacity-100'
        } ${
          cursorLabel
            ? 'h-20 w-20 bg-[var(--cyan)] text-black shadow-[0_0_28px_var(--glow)]'
            : isInteractive
              ? 'h-10 w-10 border border-[var(--cyan)] bg-[var(--glow)]'
              : 'h-7 w-7 border border-[var(--line-strong)] bg-transparent'
        }`}
      >
        {cursorLabel && (
          <span className="font-mono-tech text-[10px] font-semibold tracking-[0.16em] uppercase">
            {cursorLabel}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[91] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--cyan)] transition-opacity duration-200 ${
          !isVisible || cursorLabel ? 'opacity-0' : 'opacity-100'
        }`}
      />
    </>
  );
};
