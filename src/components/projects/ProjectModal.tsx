import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, CheckCircle2, Figma, Layers, Monitor, X } from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';
import { useLenis } from '../../context/LenisContext';
import { ProjectPreviewGraphic } from './ProjectPreviewGraphic';
import { RollingText } from '../motion/RollingText';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInquireSimilar: (projectTitle: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onInquireSimilar,
}) => {
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const { stopScroll, startScroll } = useLenis();
  const [showFigmaEmbed, setShowFigmaEmbed] = useState(true);
  const [activeProtoIdx, setActiveProtoIdx] = useState(0);

  useEffect(() => {
    setShowFigmaEmbed(Boolean(project?.figmaPrototypes?.length || project?.figmaEmbedUrl));
    setActiveProtoIdx(0);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    stopScroll();

    const ctx = gsap.context(() => {
      gsap.fromTo(backdropRef.current, { opacity: 0 }, { opacity: 1, duration: 0.28 });
      gsap.fromTo(
        panelRef.current,
        { y: 36, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.42, ease: 'power3.out' }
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
  }, [project, onClose, stopScroll, startScroll]);

  if (!project) return null;

  const activeProto = project.figmaPrototypes?.[activeProtoIdx];
  const activeLiveUrl = activeProto?.url || project.liveUrl;
  const activeEmbedUrl = activeProto?.embedUrl || project.figmaEmbedUrl;
  const hasFigmaView = Boolean(activeEmbedUrl);

  return (
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={(e) => {
        if (e.target === backdropRef.current) onClose();
      }}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/82 p-4 backdrop-blur-md sm:p-6"
    >
      <div
        ref={panelRef}
        data-lenis-prevent
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[var(--line-strong)] bg-[var(--bg-elevated)] text-[var(--text)] shadow-2xl"
      >
        {/* Top Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[var(--line)] bg-[var(--bg-elevated)]/95 px-6 py-4 backdrop-blur-md">
          <div className="aeruk-eyebrow flex items-center gap-3">
            <span className="text-[var(--cyan)]">{project.indexLabel}</span>
            <span>/</span>
            <span>{project.category}</span>
            <span>·</span>
            <span>{project.year}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="flex h-9 w-9 items-center justify-center border border-[var(--line-strong)] text-[var(--text)] transition-colors hover:border-[var(--cyan)] hover:text-[var(--cyan)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-8 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="aeruk-eyebrow text-[var(--cyan)]">{project.role}</p>
              <h3
                id="case-study-title"
                className="mt-2 text-3xl font-bold tracking-[-0.03em] sm:text-4xl"
              >
                {project.title}
              </h3>
              <p className="mt-1 text-base text-[var(--text-muted)]">{project.subtitle}</p>
            </div>

            {activeLiveUrl && (
              <a
                href={activeLiveUrl}
                target="_blank"
                rel="noreferrer"
                className="aeruk-btn-blue shrink-0"
              >
                <RollingText
                  text={activeProto ? `Open ${activeProto.label}` : project.liveLabel || 'Visit Live Site'}
                />
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>

          {hasFigmaView && (
            <div className="flex flex-wrap items-center justify-between gap-3 border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5">
              <span className="aeruk-eyebrow flex items-center gap-2 text-[var(--cyan)]">
                <Figma className="h-3.5 w-3.5" />
                Live Interactive Figma Design
              </span>
              <div className="flex flex-wrap gap-2">
                {project.figmaPrototypes?.length ? (
                  project.figmaPrototypes.map((proto, idx) => {
                    const selected = showFigmaEmbed && activeProtoIdx === idx;
                    return (
                      <button
                        key={proto.id}
                        type="button"
                        onClick={() => {
                          setActiveProtoIdx(idx);
                          setShowFigmaEmbed(true);
                        }}
                        className={
                          selected
                            ? 'aeruk-btn-blue !h-8 !min-h-8 !px-3 !text-[11px]'
                            : 'aeruk-btn !h-8 !min-h-8 !px-3 !text-[11px]'
                        }
                      >
                        <Figma className="h-3 w-3" />
                        {proto.label}
                      </button>
                    );
                  })
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowFigmaEmbed(true)}
                    className={
                      showFigmaEmbed
                        ? 'aeruk-btn-blue !h-8 !min-h-8 !px-3 !text-[11px]'
                        : 'aeruk-btn !h-8 !min-h-8 !px-3 !text-[11px]'
                    }
                  >
                    <Figma className="h-3 w-3" />
                    Prototype
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShowFigmaEmbed(false)}
                  className={
                    !showFigmaEmbed
                      ? 'aeruk-btn-blue !h-8 !min-h-8 !px-3 !text-[11px]'
                      : 'aeruk-btn !h-8 !min-h-8 !px-3 !text-[11px]'
                  }
                >
                  <Monitor className="h-3 w-3" />
                  Summary Card
                </button>
              </div>
            </div>
          )}

          {hasFigmaView && showFigmaEmbed && activeEmbedUrl ? (
            <div className="h-[420px] overflow-hidden border border-[var(--line-strong)] bg-black sm:h-[520px]">
              <iframe
                key={activeEmbedUrl}
                title={`${activeProto?.label || project.title} Interactive Figma Prototype`}
                src={activeEmbedUrl}
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          ) : (
            <div className="h-64 overflow-hidden border border-[var(--line)] sm:h-80">
              <ProjectPreviewGraphic project={project} />
            </div>
          )}

          <p className="text-base leading-relaxed text-[var(--text)] sm:text-lg">
            {project.summary}
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="border border-[var(--line)] bg-[var(--surface)] p-5">
              <div className="aeruk-eyebrow text-[var(--cyan)]">The Challenge</div>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                {project.challenge}
              </p>
            </div>
            <div className="border border-[var(--line)] bg-[var(--surface)] p-5">
              <div className="aeruk-eyebrow text-[var(--cyan)]">Engineering Solution</div>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6">
            <div className="aeruk-eyebrow mb-3 flex items-center gap-2">
              <Layers className="h-3.5 w-3.5 text-[var(--cyan)]" />
              Key Deliverables
            </div>
            <ul className="space-y-2.5">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--text)]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--cyan)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-[var(--line)] pt-6 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-[var(--line)] px-3 py-1 font-mono-tech text-[11px] text-[var(--text-muted)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                onInquireSimilar(project.title);
                onClose();
              }}
              className="aeruk-btn shrink-0"
            >
              <RollingText text="Build Something Similar" />
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
