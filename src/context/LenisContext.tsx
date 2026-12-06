import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

interface LenisContextValue {
  scrollProgress: number;
  scrollVelocity: number;
  scrollTo: (target: string | number | HTMLElement, offset?: number) => void;
  stopScroll: () => void;
  startScroll: () => void;
}

const LenisContext = createContext<LenisContextValue>({
  scrollProgress: 0,
  scrollVelocity: 0,
  scrollTo: () => {},
  stopScroll: () => {},
  startScroll: () => {},
});

export const LenisProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const lenisRef = useRef<Lenis | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrollVelocity, setScrollVelocity] = useState(0);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.6,
    });

    lenisRef.current = lenis;

    const onScroll = ({ progress, velocity }: { progress: number; velocity: number }) => {
      ScrollTrigger.update();
      setScrollProgress(progress);
      setScrollVelocity(velocity);
    };

    lenis.on('scroll', onScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.off('scroll', onScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback((target: string | number | HTMLElement, offset = -64) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset, duration: 1.35 });
    } else if (typeof target === 'string') {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const stopScroll = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const startScroll = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  return (
    <LenisContext.Provider
      value={{ scrollProgress, scrollVelocity, scrollTo, stopScroll, startScroll }}
    >
      {children}
    </LenisContext.Provider>
  );
};

export function useLenis(): LenisContextValue {
  return useContext(LenisContext);
}
