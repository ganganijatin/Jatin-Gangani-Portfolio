import React, { useEffect, useRef, useState } from 'react';
import { Check, Palette } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface ThemeSwitcherProps {
  compact?: boolean;
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ compact = false }) => {
  const { themeId, theme, themes, setThemeId } = useTheme();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    window.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onEsc);
    };
  }, []);

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Switch portfolio theme"
        title={`Theme: ${theme.name}`}
        className={`flex items-center justify-center rounded-full border border-[var(--line-strong)] bg-[var(--surface)] text-xs text-[var(--text)] transition-all duration-300 hover:border-[var(--cyan)] ${
          compact ? 'h-8 w-8 p-0' : 'h-8 gap-2 px-3'
        }`}
      >
        <span
          className="h-3.5 w-3.5 rounded-full ring-1 ring-white/25"
          style={{
            background: `linear-gradient(135deg, ${theme.swatchPrimary}, ${theme.swatchSecondary})`,
          }}
        />
        {!compact && (
          <>
            <span className="hidden font-mono-tech text-[10px] tracking-wider uppercase xl:inline">
              {theme.name}
            </span>
            <Palette className="hidden h-3 w-3 text-[var(--text-muted)] sm:block" />
          </>
        )}
      </button>

      {open && (
        <div className="aeruk-panel absolute right-0 top-full z-50 mt-3 w-64 rounded-2xl p-2 shadow-2xl">
          <div className="mb-1.5 flex items-center justify-between border-b border-[var(--line)] px-2.5 pb-1.5">
            <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
              Themes ({themes.length})
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--cyan)]" />
          </div>

          <div className="space-y-1">
            {themes.map((item) => {
              const active = item.id === themeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setThemeId(item.id);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left transition-colors ${
                    active
                      ? 'border border-[var(--cyan)] bg-[var(--bg-elevated)]'
                      : 'border border-transparent hover:bg-[var(--bg-elevated)]/70'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-5 w-5 shrink-0 rounded-full border border-white/20"
                      style={{
                        background: `linear-gradient(135deg, ${item.swatchBg} 35%, ${item.swatchPrimary} 68%, ${item.swatchSecondary})`,
                      }}
                    />
                    <div>
                      <div className="text-xs font-medium text-[var(--text)]">{item.name}</div>
                      <div className="text-[10px] text-[var(--text-muted)]">{item.tagline}</div>
                    </div>
                  </div>
                  {active && <Check className="h-3.5 w-3.5 text-[var(--cyan)]" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
