import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useLenis } from '../context/LenisContext';
import { useTheme } from '../context/ThemeContext';
import { RollingText } from './motion/RollingText';
import { SocialIcon } from './ui/SocialIcon';

export const Footer: React.FC = () => {
  const { scrollTo } = useLenis();
  const { theme } = useTheme();
  const year = new Date().getFullYear();

  return (
    <footer className="footer-glow overflow-hidden border-t border-[var(--line-strong)] pt-[clamp(64px,8vw,100px)] pb-12">
      <div className="aeruk-container relative z-10 flex flex-col gap-10">
        {/* Aerukart Footer Invitation CTA + Giant Cyan Arrow */}
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('#contact', -84);
          }}
          className="group flex items-start justify-between gap-6"
        >
          <div>
            <h2 className="text-[clamp(40px,4.8vw,78px)] font-bold leading-[1.1] tracking-[-0.04em] text-[var(--text)]">
              Have something
              <br />
              <em className="text-[1.34em] leading-[0.85] text-[var(--text)]">in mind?</em>
            </h2>
            <p className="mt-5 max-w-[560px] text-base leading-[1.55] text-[var(--text-muted)]">
              Tell me about your freelance build, startup team, or creative collaboration and what
              you need help shipping.
            </p>
          </div>

          <span
            aria-hidden="true"
            className="font-sans text-[56px] leading-none text-[var(--cyan)] transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-2 sm:text-[92px]"
          >
            ↗
          </span>
        </a>

        {/* Underlined Direct Email Link (Aerukart signature) */}
        <div className="flex flex-wrap items-center gap-6">
          <a
            href={`mailto:${PROFILE.email}`}
            className="text-xl font-medium text-[var(--text)] underline decoration-[var(--line-strong)] underline-offset-8 transition-colors hover:text-[var(--cyan)] hover:decoration-[var(--cyan)] sm:text-[26px]"
          >
            {PROFILE.email}
          </a>

          <a
            href={`https://wa.me/${PROFILE.whatsappDigits}`}
            target="_blank"
            rel="noreferrer"
            className="font-mono-tech text-xs tracking-[0.14em] text-emerald-400 uppercase hover:underline"
          >
            WhatsApp {PROFILE.phoneDisplay} ↗
          </a>
        </div>

        {/* Monumental Italic Serif Signature */}
        <div className="my-4 select-none overflow-hidden text-center">
          <span className="font-serif-italic block whitespace-nowrap text-[clamp(48px,12.2vw,196px)] leading-[0.94] tracking-[-0.035em] text-[var(--text)]">
            Jatin Gangani
          </span>
        </div>

        {/* Bottom Metadata Bar */}
        <div className="flex flex-col justify-between gap-5 border-t border-[var(--line)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[11px]">
            <span>© {year} Jatin Gangani</span>
            <span>·</span>
            <span>{PROFILE.location}</span>
            <span>·</span>
            <span className="text-[var(--cyan)]">{theme.name}</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {PROFILE.socials.map((soc) => (
              <a
                key={soc.id}
                href={soc.url}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
              >
                <SocialIcon platform={soc.platform} className="h-3.5 w-3.5" />
                <RollingText text={soc.label} />
              </a>
            ))}

            <button
              type="button"
              onClick={() => scrollTo(0)}
              aria-label="Back to top"
              className="aeruk-btn !h-8 !min-h-8 !px-3 !font-mono-tech !text-[10px] uppercase"
            >
              Top
              <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
