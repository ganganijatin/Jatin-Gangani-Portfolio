import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, Wind, Zap } from 'lucide-react';
import { TECH_STACK } from '../../data/experience';
import { useTheme } from '../../context/ThemeContext';

interface BodyPill {
  label: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  angle: number;
  va: number;
  accent: boolean;
}

/**
 * Real-time 2D Rigid-Body Physics Sandbox for Jatin's Tech Stack.
 * Uses ResizeObserver + percentage canvas width so mobile/tablet viewports never blow out.
 */
export const TechPhysicsPlayground: React.FC = () => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();

  const [zeroG, setZeroG] = useState(false);
  const zeroGRef = useRef(zeroG);
  zeroGRef.current = zeroG;

  const bodiesRef = useRef<BodyPill[]>([]);
  const paletteRef = useRef({
    bg: '#06090e',
    surface: '#0f1624',
    text: '#f5f5f2',
    cyan: '#17c1fe',
    blue: '#0c477f',
    line: 'rgba(255,255,255,0.18)',
  });

  useEffect(() => {
    const styles = getComputedStyle(document.documentElement);
    paletteRef.current = {
      bg: styles.getPropertyValue('--bg-elevated').trim() || '#06090e',
      surface: styles.getPropertyValue('--surface-solid').trim() || '#0f1624',
      text: styles.getPropertyValue('--text').trim() || '#f5f5f2',
      cyan: styles.getPropertyValue('--cyan').trim() || '#17c1fe',
      blue: styles.getPropertyValue('--blue').trim() || '#0c477f',
      line: styles.getPropertyValue('--line-strong').trim() || 'rgba(255,255,255,0.2)',
    };
  }, [theme]);

  const scatterBodies = () => {
    bodiesRef.current.forEach((b) => {
      b.vx += (Math.random() - 0.5) * 16;
      b.vy = -7 - Math.random() * 10;
      b.va = (Math.random() - 0.5) * 0.14;
    });
  };

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = Math.max(240, wrap.clientWidth);
    let height = width < 480 ? 310 : 300;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const measurePillSize = (label: string, containerWidth: number) => {
      const compact = containerWidth < 480;
      const fontSize = compact ? 10.5 : 12;
      ctx.font = `600 ${fontSize}px "JetBrains Mono", monospace`;
      const tw = ctx.measureText(label).width;
      const w = Math.min(
        containerWidth - 20,
        Math.max(compact ? 64 : 82, tw + (compact ? 22 : 34))
      );
      const h = compact ? 30 : 38;
      return { w, h, compact };
    };

    const syncCanvasMetrics = () => {
      const nextWidth = Math.max(240, wrap.clientWidth);
      const nextHeight = nextWidth < 480 ? 310 : 300;
      width = nextWidth;
      height = nextHeight;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = '100%';
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      for (const b of bodiesRef.current) {
        const sized = measurePillSize(b.label, width);
        b.w = sized.w;
        b.h = sized.h;
        const hw = b.w / 2;
        const hh = b.h / 2;
        b.x = Math.min(width - hw - 8, Math.max(hw + 8, b.x));
        b.y = Math.min(height - hh - 8, Math.max(hh + 8, b.y));
      }
    };

    syncCanvasMetrics();

    // Initialize pills cleanly inside current responsive container width
    const compactInit = width < 480;
    const colStep = compactInit ? Math.max(88, (width - 20) / 3) : 124;
    const cols = Math.max(2, Math.floor((width - 20) / colStep));

    bodiesRef.current = TECH_STACK.map((label, idx) => {
      const { w, h } = measurePillSize(label, width);
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      return {
        label,
        w,
        h,
        x: Math.min(
          width - w / 2 - 10,
          Math.max(w / 2 + 10, 48 + col * colStep + Math.random() * 12)
        ),
        y: 26 + row * (h + 10) + Math.random() * 8,
        vx: (Math.random() - 0.5) * 2.2,
        vy: Math.random() * 1.4,
        angle: (Math.random() - 0.5) * 0.12,
        va: (Math.random() - 0.5) * 0.015,
        accent: idx < 5,
      };
    });

    const resizeObserver = new ResizeObserver(() => {
      syncCanvasMetrics();
    });
    resizeObserver.observe(wrap);

    // Drag & Fling State
    let dragged: BodyPill | null = null;
    let dragOffX = 0;
    let dragOffY = 0;
    let lastMouseX = 0;
    let lastMouseY = 0;
    let mouseVX = 0;
    let mouseVY = 0;

    const getLocalCoords = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      return { x: clientX - rect.left, y: clientY - rect.top };
    };

    const pickPill = (px: number, py: number): BodyPill | null => {
      for (let i = bodiesRef.current.length - 1; i >= 0; i--) {
        const b = bodiesRef.current[i];
        if (Math.abs(px - b.x) <= b.w * 0.58 && Math.abs(py - b.y) <= b.h * 0.72) {
          return b;
        }
      }
      return null;
    };

    const onPointerDown = (e: PointerEvent) => {
      const { x, y } = getLocalCoords(e.clientX, e.clientY);
      const hit = pickPill(x, y);
      if (hit) {
        dragged = hit;
        dragOffX = hit.x - x;
        dragOffY = hit.y - y;
        lastMouseX = x;
        lastMouseY = y;
        mouseVX = 0;
        mouseVY = 0;
        canvas.style.touchAction = 'none';
        canvas.setPointerCapture(e.pointerId);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const { x, y } = getLocalCoords(e.clientX, e.clientY);
      if (!dragged) {
        canvas.style.cursor = pickPill(x, y) ? 'grab' : 'default';
        return;
      }
      canvas.style.cursor = 'grabbing';
      mouseVX = (x - lastMouseX) * 0.85;
      mouseVY = (y - lastMouseY) * 0.85;
      lastMouseX = x;
      lastMouseY = y;
      dragged.x = Math.min(width - dragged.w / 2, Math.max(dragged.w / 2, x + dragOffX));
      dragged.y = Math.min(height - dragged.h / 2, Math.max(dragged.h / 2, y + dragOffY));
      dragged.vx = mouseVX;
      dragged.vy = mouseVY;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (dragged) {
        dragged.vx = Math.max(-20, Math.min(20, mouseVX * 1.25));
        dragged.vy = Math.max(-20, Math.min(20, mouseVY * 1.25));
        dragged.va = (Math.random() - 0.5) * 0.08;
        dragged = null;
        canvas.style.cursor = 'default';
        canvas.style.touchAction = 'pan-y';
        if (canvas.hasPointerCapture(e.pointerId)) {
          canvas.releasePointerCapture(e.pointerId);
        }
      }
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);

    let rafId = 0;

    const step = () => {
      rafId = requestAnimationFrame(step);
      const bodies = bodiesRef.current;
      const isZeroG = zeroGRef.current;
      const gravity = isZeroG ? 0 : 0.38;
      const damping = isZeroG ? 0.996 : 0.992;
      const restitution = isZeroG ? 0.9 : 0.62;

      for (const b of bodies) {
        if (b === dragged) continue;

        if (isZeroG) {
          b.vx += (Math.random() - 0.5) * 0.03;
          b.vy += (Math.random() - 0.5) * 0.03;
        }

        b.vy += gravity;
        b.vx *= damping;
        b.vy *= damping;
        b.x += b.vx;
        b.y += b.vy;
        b.angle += b.va;
        b.va *= 0.96;

        if (!isZeroG && b.y >= height - b.h / 2 - 2) {
          b.angle *= 0.88;
        }

        const halfW = b.w / 2;
        const halfH = b.h / 2;

        if (b.x - halfW < 8) {
          b.x = 8 + halfW;
          b.vx = Math.abs(b.vx) * restitution;
        } else if (b.x + halfW > width - 8) {
          b.x = width - 8 - halfW;
          b.vx = -Math.abs(b.vx) * restitution;
        }

        if (b.y - halfH < 8) {
          b.y = 8 + halfH;
          b.vy = Math.abs(b.vy) * restitution;
        } else if (b.y + halfH > height - 8) {
          b.y = height - 8 - halfH;
          b.vy = -Math.abs(b.vy) * restitution;
          b.vx *= 0.94;
        }
      }

      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const a = bodies[i];
          const b = bodies[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const overlapX = (a.w + b.w) * 0.5 - Math.abs(dx);
          const overlapY = (a.h + b.h) * 0.5 - Math.abs(dy);

          if (overlapX > 0 && overlapY > 0) {
            if (overlapX < overlapY) {
              const sign = dx >= 0 ? 1 : -1;
              const push = overlapX * 0.5;
              if (a !== dragged) a.x -= sign * push;
              if (b !== dragged) b.x += sign * push;
              const avgVx = (a.vx + b.vx) * 0.5;
              const relVx = (b.vx - a.vx) * restitution;
              if (a !== dragged) a.vx = avgVx - relVx * 0.5;
              if (b !== dragged) b.vx = avgVx + relVx * 0.5;
            } else {
              const sign = dy >= 0 ? 1 : -1;
              const push = overlapY * 0.5;
              if (a !== dragged) a.y -= sign * push;
              if (b !== dragged) b.y += sign * push;
              const avgVy = (a.vy + b.vy) * 0.5;
              const relVy = (b.vy - a.vy) * restitution;
              if (a !== dragged) a.vy = avgVy - relVy * 0.5;
              if (b !== dragged) b.vy = avgVy + relVy * 0.5;
            }
          }
        }
      }

      const pal = paletteRef.current;
      ctx.clearRect(0, 0, width, height);

      ctx.strokeStyle = 'rgba(148,163,184,0.06)';
      ctx.lineWidth = 1;
      for (let gx = 48; gx < width; gx += 48) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = 48; gy < height; gy += 48) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      const activeFont = width < 480 ? 10.5 : 12;
      ctx.font = `500 ${activeFont}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (const b of bodies) {
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.angle);

        ctx.fillStyle = b.accent ? pal.blue : pal.surface;
        ctx.strokeStyle = b === dragged || b.accent ? pal.cyan : pal.line;
        ctx.lineWidth = b === dragged ? 1.8 : 1;

        ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
        ctx.strokeRect(-b.w / 2, -b.h / 2, b.w, b.h);

        ctx.fillStyle = pal.cyan;
        ctx.fillRect(-b.w / 2 + 8, -2, 3.5, 3.5);

        ctx.fillStyle = b.accent ? '#ffffff' : pal.text;
        ctx.fillText(b.label, 4, 0.5);
        ctx.restore();
      }
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
    };
  }, []);

  return (
    <div className="mt-12 w-full min-w-0 border border-[var(--line-strong)] bg-[var(--bg-elevated)]">
      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--line)] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.12em] text-[var(--text)] uppercase sm:text-[11px]">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-[var(--cyan)]" />
          <span>Tech Sandbox — Grab & Fling Skills</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZeroG((v) => !v)}
            className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono-tech text-[10px] uppercase transition-colors sm:px-3 ${
              zeroG
                ? 'border-[var(--cyan)] bg-[var(--accent)] text-[var(--accent-ink)]'
                : 'border-[var(--line-strong)] text-[var(--text-muted)] hover:border-[var(--cyan)] hover:text-[var(--text)]'
            }`}
          >
            <Wind className="h-3 w-3" />
            {zeroG ? 'Zero-G: ON' : 'Gravity: ON'}
          </button>

          <button
            type="button"
            onClick={scatterBodies}
            className="inline-flex items-center gap-1.5 border border-[var(--line-strong)] px-2.5 py-1 font-mono-tech text-[10px] text-[var(--text)] uppercase transition-colors hover:border-[var(--cyan)] hover:text-[var(--cyan)] sm:px-3"
          >
            <Zap className="h-3 w-3 text-[var(--cyan)]" />
            Shake
          </button>
        </div>
      </div>

      {/* Physics Canvas */}
      <div ref={wrapRef} className="relative w-full min-w-0 select-none overflow-hidden">
        <canvas ref={canvasRef} className="block w-full" style={{ touchAction: 'pan-y' }} />
      </div>
    </div>
  );
};
