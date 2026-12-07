import React from 'react';
import type { ProjectItem } from '../../types/portfolio';

interface ProjectPreviewGraphicProps {
  project: ProjectItem;
}

/**
 * Sharp, atmospheric dark-studio project visual frame modeled after aerukart.com's
 * #0c1721 media containers. Uses real dropped screenshots (`mediaImage`) if provided,
 * or renders high-contrast editorial product frames.
 */
export const ProjectPreviewGraphic: React.FC<ProjectPreviewGraphicProps> = ({ project }) => {
  if (project.mediaImage) {
    return (
      <img
        src={project.mediaImage}
        alt={`${project.title} preview`}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.06]"
      />
    );
  }

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#081018] p-6 transition-transform duration-1000 ease-out group-hover:scale-[1.03] sm:p-8"
      style={{
        backgroundImage: `radial-gradient(circle at 82% 18%, ${project.accentColor}36, transparent 54%), radial-gradient(circle at 18% 88%, ${project.secondaryColor}26, transparent 50%)`,
      }}
    >
      {/* Subtle architectural hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '42px 42px',
        }}
      />

      {/* Top minimal spec bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3 font-mono-tech text-[10px] tracking-[0.18em] text-slate-300/80 uppercase">
        <span>
          {project.indexLabel} // {project.category}
        </span>
        <span className="max-w-[55%] truncate">
          {project.figmaPrototypes?.length
            ? 'FIGMA // VR ZONE & E-COMMERCE'
            : project.liveUrl
              ? project.liveUrl.includes('figma.com')
                ? 'FIGMA // PROTOTYPE'
                : project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
              : 'FIGMA CONCEPT'}
        </span>
      </div>

      {/* Editorial Product Frame */}
      <div className="relative z-10 my-auto py-4">
        {project.mockupStyle === 'erp' && (
          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-4 border border-white/10 bg-black/50 p-3">
              <div className="font-mono-tech text-[9px] text-cyan-300">CLIENTRA ERP</div>
              <div className="mt-3 space-y-2">
                {['CRM Pipeline', 'Inventory', 'Invoicing', 'Analytics'].map((item, idx) => (
                  <div
                    key={item}
                    className={`border-l-2 pl-2 font-mono-tech text-[9px] ${
                      idx === 0 ? 'border-cyan-400 text-white' : 'border-white/15 text-slate-400'
                    }`}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="col-span-8 flex flex-col justify-between border border-white/10 bg-black/50 p-4">
              <div className="flex items-baseline justify-between">
                <span className="font-mono-tech text-[10px] text-slate-400">OPERATIONS</span>
                <span className="text-xl font-bold tracking-tight text-white">
                  Unified <em>Workspace</em>
                </span>
              </div>
              <div className="mt-4 flex h-14 items-end gap-1.5">
                {[35, 58, 48, 82, 68, 96, 86].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1"
                    style={{
                      height: `${h}%`,
                      background: `linear-gradient(to top, ${project.accentColor}, ${project.secondaryColor})`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {project.mockupStyle === 'builder' && (
          <div className="border border-white/10 bg-black/50 p-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <span className="font-mono-tech text-[10px] text-purple-300">
                PORTIFY // THEME ENGINE
              </span>
              <div className="flex gap-1.5">
                {['#17c1fe', '#c084fc', '#34d399', '#fbbf24'].map((c) => (
                  <span key={c} className="h-2.5 w-2.5" style={{ backgroundColor: c }} />
                ))}
              </div>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2.5">
              {['Hero Block', 'Case Grid', 'Theme Tokens'].map((lbl) => (
                <div key={lbl} className="border border-white/10 bg-white/[0.03] p-2.5">
                  <div
                    className="h-7"
                    style={{
                      background: `linear-gradient(135deg, ${project.accentColor}88, ${project.secondaryColor}55)`,
                    }}
                  />
                  <div className="mt-2 font-mono-tech text-[9px] text-slate-300">{lbl}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {project.mockupStyle === 'corporate' && (
          <div className="border border-white/10 bg-black/50 p-5">
            <div className="font-mono-tech text-[10px] tracking-[0.2em] text-emerald-300 uppercase">
              NARIYA.IN // PRODUCTION
            </div>
            <div className="mt-2 text-2xl font-bold tracking-tight text-white">
              Chartered <em>Accountancy</em>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {['Tax Advisory', 'Audit & GST', 'Compliance'].map((s) => (
                <div
                  key={s}
                  className="border border-white/10 bg-white/[0.03] px-2.5 py-2 font-mono-tech text-[9px] text-slate-200"
                >
                  {s}
                </div>
              ))}
            </div>
          </div>
        )}

        {project.mockupStyle === 'agency' && (
          <div className="border border-white/10 bg-black/50 p-5">
            <div className="flex items-center justify-between font-mono-tech text-[10px] text-amber-300">
              <span>TECH WORLD CREATOR</span>
              <span>CUSTOM WP</span>
            </div>
            <div className="mt-2.5 text-2xl font-bold tracking-tight text-white">
              Mobile & Web <em>Studio</em>
            </div>
            <div className="mt-4 flex gap-2 font-mono-tech text-[9px] text-slate-200">
              <span className="border border-amber-400/35 px-2.5 py-1">Client Forms</span>
              <span className="border border-white/15 px-2.5 py-1">Feedback Flow</span>
            </div>
          </div>
        )}

        {project.mockupStyle === 'collective' && (
          <div className="border border-white/10 bg-black/50 p-5">
            <div className="font-mono-tech text-[10px] tracking-[0.18em] text-cyan-300 uppercase">
              ENGINEERING COLLECTIVE
            </div>
            <div className="mt-2 text-2xl font-bold tracking-tight text-white">
              World-Class <em>Developers</em>
            </div>
            <div className="mt-4 flex items-center gap-2 font-mono-tech text-[10px] text-slate-300">
              {['REACT', 'NODE', 'PYTHON', 'UI/UX'].map((t) => (
                <span key={t} className="border border-cyan-400/30 px-2 py-0.5 text-cyan-200">
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}

        {project.mockupStyle === 'figma' && (
          <div className="grid grid-cols-2 gap-3">
            <div className="border border-white/15 bg-black/55 p-3.5">
              <span className="font-mono-tech text-[9px] text-fuchsia-300">FIGMA // 01</span>
              <div className="mt-2 text-lg font-bold text-white">
                VR Zone <em>UI</em>
              </div>
              <div className="mt-3 h-7 bg-gradient-to-r from-fuchsia-500/45 to-violet-500/45" />
            </div>
            <div className="border border-white/15 bg-black/55 p-3.5">
              <span className="font-mono-tech text-[9px] text-sky-300">FIGMA // 02</span>
              <div className="mt-2 text-lg font-bold text-white">
                E-Commerce <em>Web</em>
              </div>
              <div className="mt-3 h-7 bg-gradient-to-r from-sky-500/45 to-emerald-500/45" />
            </div>
          </div>
        )}
      </div>

      {/* Bottom subtle CTA cue */}
      <div className="relative z-10 flex items-center justify-between pt-2 font-mono-tech text-[10px] tracking-[0.16em] text-slate-400 uppercase">
        <span>{project.role}</span>
        <span className="text-[var(--cyan)]">Case Study ↗</span>
      </div>
    </div>
  );
};
