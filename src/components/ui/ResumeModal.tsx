import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Download, ExternalLink, X } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { useLenis } from '../../context/LenisContext';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Displays Jatin's exact original PDF resume directly (`public/Jatin_Gangani_Resume.pdf`)
 * with one-click download and full-tab open options.
 */
export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const { stopScroll, startScroll } = useLenis();

  useEffect(() => {
    if (!open) return;
    stopScroll();
    const ctx = gsap.context(() => {
      gsap.fromTo(backdropRef.current, { opacity: 0 }, { opacity: 1, duration: 0.25 });
      gsap.fromTo(
        cardRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out' }
      );
    });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      ctx.revert();
      startScroll();
    };
  }, [open, onClose, stopScroll, startScroll]);

  if (!open) return null;

  return (
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-label="Jatin Gangani Original Resume"
      onClick={(e) => {
        if (e.target === backdropRef.current) onClose();
      }}
      className="fixed inset-0 z-[85] flex items-center justify-center bg-black/82 p-3 backdrop-blur-md sm:p-6"
    >
      <div
        ref={cardRef}
        data-lenis-prevent
        className="flex h-[88vh] w-full max-w-4xl flex-col border border-[var(--line-strong)] bg-[var(--bg-elevated)] text-[var(--text)] shadow-2xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] px-5 py-3.5">
          <span className="aeruk-eyebrow text-[var(--text)]">
            ORIGINAL RESUME // {PROFILE.resumeFileName}
          </span>
          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="aeruk-btn !h-9 !min-h-9 !px-3.5 !text-xs"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Open PDF
            </a>
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="aeruk-btn-blue !h-9 !min-h-9 !px-4 !text-xs"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume viewer"
              className="flex h-9 w-9 items-center justify-center border border-[var(--line-strong)] text-[var(--text)] transition-colors hover:border-[var(--cyan)] hover:text-[var(--cyan)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative flex-1 bg-neutral-900">
          <iframe
            title="Jatin Gangani Resume PDF"
            src={`${PROFILE.resumeUrl}#toolbar=1&navpanes=0`}
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
};
