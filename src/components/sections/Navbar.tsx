import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Download } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { useLenis } from '../../context/LenisContext';
import { RollingText } from '../motion/RollingText';
import { ThemeSwitcher } from '../ui/ThemeSwitcher';
import { SocialIcon } from '../ui/SocialIcon';

interface NavbarProps {
  onOpenResume: () => void;
}

const NAV_ITEMS = [
  { id: 'work', num: '01', label: 'Work', href: '#work' },
  { id: 'about', num: '02', label: 'About', href: '#about' },
  { id: 'approach', num: '03', label: 'Approach', href: '#approach' },
  { id: 'collaborate', num: '04', label: 'Collaborate', href: '#collaborate' },
  { id: 'contact', num: '05', label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const { scrollTo, scrollProgress } = useLenis();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [menuOpen, setMenuOpen] = useState(false);

  const indicatorRef = useRef<HTMLSpanElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const sectionIds = ['hero', 'work', 'about', 'approach', 'collaborate', 'contact'];

    const updateNavState = () => {
      const y = window.scrollY;
      setScrolled(y > 56);

      const probeY = y + window.innerHeight * 0.34;
      let current = 'hero';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probeY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateNavState();
    window.addEventListener('scroll', updateNavState, { passive: true });
    window.addEventListener('resize', updateNavState);
    return () => {
      window.removeEventListener('scroll', updateNavState);
      window.removeEventListener('resize', updateNavState);
    };
  }, []);

  // GSAP smooth sliding underline tracking the active section
  useLayoutEffect(() => {
    const indicator = indicatorRef.current;
    const activeBtn = itemRefs.current[activeSection];
    if (!indicator) return;

    if (!activeBtn) {
      gsap.to(indicator, {
        opacity: 0,
        duration: 0.3,
        ease: 'power2.out',
      });
      return;
    }

    gsap.to(indicator, {
      x: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth,
      opacity: 1,
      duration: 0.5,
      ease: 'power3.out',
    });
  }, [activeSection, scrolled]);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    scrollTo(href, -88);
  };

  return (
    <>
      {/* Top viewport razor-thin progress beam */}
      <div
        aria-hidden="true"
        className="fixed left-0 top-0 z-[60] h-[2px] bg-gradient-to-r from-[var(--blue)] via-[var(--cyan)] to-[var(--cyan)] transition-[width] duration-150 ease-out"
        style={{ width: `${Math.min(100, Math.max(0, scrollProgress * 100))}%` }}
      />

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[padding] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled ? 'px-4 pt-3 sm:px-[var(--margin)]' : 'px-0 pt-0'
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between gap-4 border transition-[max-width,height,border-radius,padding,background-color,border-color,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? 'h-[66px] max-w-[1260px] rounded-[36px] border-[var(--line-strong)] bg-[var(--surface)] px-5 shadow-[0_20px_55px_rgba(0,0,0,0.52),0_0_24px_var(--glow)] backdrop-blur-2xl sm:px-7'
              : 'h-[86px] max-w-[1920px] rounded-[0px] border-x-0 border-t-0 border-b border-[var(--line)] bg-transparent px-[var(--margin)] backdrop-blur-none lg:h-[92px]'
          }`}
        >
          {/* Left: Same Brand Wordmark Before & After Scroll */}
          <button
            type="button"
            onClick={() => scrollTo(0)}
            className="group flex shrink-0 items-baseline gap-1.5 text-left"
          >
            <span className="text-lg font-bold tracking-[-0.04em] text-[var(--text)] transition-all duration-500 sm:text-xl">
              Jatin
            </span>
            <em className="text-xl text-[var(--cyan)] transition-colors duration-300 group-hover:text-[var(--text)] sm:text-2xl">
              Gangani
            </em>
          </button>

          {/* Center: Same Text Menu Links Before & After Scroll */}
          <nav
            aria-label="Primary navigation"
            className="relative hidden items-center gap-6 lg:flex xl:gap-8"
          >
            {/* Smooth GSAP sliding cyan underline */}
            <span
              ref={indicatorRef}
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-0.5 left-0 h-[1.5px] bg-[var(--cyan)]"
              style={{ opacity: 0, width: 0 }}
            />

            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.href}
                  ref={(el) => {
                    itemRefs.current[item.id] = el;
                  }}
                  type="button"
                  onClick={() => handleNav(item.href)}
                  className={`group relative py-1 text-[14px] font-medium transition-colors duration-300 ${
                    isActive
                      ? 'text-[var(--text)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  <RollingText text={item.label} />
                </button>
              );
            })}
          </nav>

          {/* Right: Consistent Controls Before & After Scroll */}
          <div className="flex shrink-0 items-center gap-2.5">
            <ThemeSwitcher />

            <button
              type="button"
              onClick={onOpenResume}
              title="Preview / Download Resume PDF"
              aria-label="Preview or download resume"
              className="hidden h-8 items-center gap-1.5 rounded-full border border-[var(--line-strong)] bg-[var(--surface)] px-3.5 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--cyan)] hover:text-[var(--cyan)] md:inline-flex"
            >
              <Download className="h-3.5 w-3.5 shrink-0" />
              <RollingText text="Resume" />
            </button>

            <button
              type="button"
              onClick={() => handleNav('#contact')}
              className="hidden h-8 items-center gap-1.5 rounded-full bg-gradient-to-r from-[var(--blue)] to-[var(--cyan)] px-4 text-xs font-medium text-[var(--accent-ink)] shadow-[0_0_20px_var(--glow)] transition-all hover:brightness-110 sm:inline-flex"
            >
              <RollingText text="Start a project" />
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </button>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[var(--cyan)] lg:hidden"
            >
              {menuOpen ? (
                <span className="font-mono-tech text-xs leading-none text-[var(--cyan)]">✕</span>
              ) : (
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M2 2H10V6V10H6H2ZM22 2V10H18H14V6V2ZM22 22H14V18V14H18H22ZM2 22V14H6H10V18V22Z"
                    fill="currentColor"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Smooth Animated Mobile Drawer */}
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[var(--bg)]/95 px-[var(--margin)] pb-10 pt-28 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          menuOpen
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-4 opacity-0'
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="space-y-4">
          <p className="aeruk-eyebrow">Navigation</p>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => handleNav(item.href)}
              className="flex w-full items-baseline justify-between border-b border-[var(--line)] pb-3 text-left text-3xl font-bold tracking-[-0.03em] text-[var(--text)]"
            >
              <span>{item.label}</span>
              <em className="text-xl text-[var(--cyan)]">{item.num}</em>
            </button>
          ))}

          <div className="flex flex-wrap gap-3 pt-4">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenResume();
              }}
              className="aeruk-btn !text-xs"
            >
              <Download className="h-3.5 w-3.5" />
              Resume PDF
            </button>
            <button
              type="button"
              onClick={() => handleNav('#contact')}
              className="aeruk-btn-blue !text-xs"
            >
              Start a project
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 border-t border-[var(--line)] pt-5">
          {PROFILE.socials.map((soc) => (
            <a
              key={soc.id}
              href={soc.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-[var(--line)] px-3 py-1.5 text-xs text-[var(--text-muted)] hover:border-[var(--cyan)] hover:text-[var(--text)]"
            >
              <SocialIcon platform={soc.platform} className="h-3.5 w-3.5" />
              {soc.label}
            </a>
          ))}
        </div>
      </div>
    </>
  );
};
