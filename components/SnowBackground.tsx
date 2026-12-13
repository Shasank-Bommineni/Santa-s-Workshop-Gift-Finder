"use client";

import { useEffect, useRef } from "react";

interface Flake {
  x: number;
  y: number;
  r: number;
  speedY: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  alpha: number;
  layer: 0 | 1 | 2;
}

interface Snowball {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  dragging: boolean;
}

interface LedgeBounds {
  left: number;
  right: number;
  top: number;
  width: number;
}

function createFlake(width: number, height: number, layer: 0 | 1 | 2): Flake {
  const configs = {
    0: { rMin: 1.2, rMax: 2.0, sMin: 0.45, sMax: 0.8, aMin: 0.28, aMax: 0.45 },
    1: { rMin: 2.1, rMax: 3.2, sMin: 0.9, sMax: 1.4, aMin: 0.5, aMax: 0.72 },
    2: { rMin: 3.3, rMax: 4.8, sMin: 1.5, sMax: 2.2, aMin: 0.75, aMax: 0.95 },
  }[layer];

  return {
    x: Math.random() * width,
    y: Math.random() * height,
    r: configs.rMin + Math.random() * (configs.rMax - configs.rMin),
    speedY: configs.sMin + Math.random() * (configs.sMax - configs.sMin),
    swayAmp: 0.25 + layer * 0.2 + Math.random() * 0.3,
    swayFreq: 0.008 + Math.random() * 0.01,
    phase: Math.random() * Math.PI * 2,
    alpha: configs.aMin + Math.random() * (configs.aMax - configs.aMin),
    layer,
  };
}

export function SnowBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const speedScale = prefersReducedMotion ? 0.35 : 1;

    let width = window.innerWidth;
    let height = window.innerHeight;
    // Cap DPR at 1.5 to keep canvas fill-rate fast on high-DPI displays
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const LEDGE_BINS = 64;
    const ledgeHeights = new Float32Array(LEDGE_BINS);
    let cachedLedge: LedgeBounds | null = null;

    const updateLedgeBounds = () => {
      const el = document.querySelector("[data-snow-ledge]");
      if (!el) {
        cachedLedge = null;
        return;
      }
      const rect = el.getBoundingClientRect();
      if (rect.width > 40 && rect.top > 0 && rect.top < height) {
        cachedLedge = {
          left: rect.left,
          right: rect.right,
          top: rect.top,
          width: rect.width,
        };
      } else {
        cachedLedge = null;
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      updateLedgeBounds();
    };

    resize();

    // Observe DOM changes (e.g., stage switch) so ledge bounds stay fresh without polling in rAF
    const observer = new MutationObserver(() => {
      updateLedgeBounds();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    const flakes: Flake[] = [
      ...Array.from({ length: 36 }, () => createFlake(width, height, 0)),
      ...Array.from({ length: 24 }, () => createFlake(width, height, 1)),
      ...Array.from({ length: 14 }, () => createFlake(width, height, 2)),
    ];

    let snowball: Snowball | null = null;
    let lastPointerX = 0;
    let lastPointerY = 0;

    const isInteractiveTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return false;
      return Boolean(
        target.closest(
          "button, input, select, textarea, a, label, form, [role='button'], .glass-card"
        )
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      if (prefersReducedMotion || isInteractiveTarget(e.target)) return;
      snowball = {
        x: e.clientX,
        y: e.clientY,
        r: 10,
        vx: 0,
        vy: 0,
        dragging: true,
      };
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!snowball || !snowball.dragging) return;
      const dx = e.clientX - lastPointerX;
      const dy = e.clientY - lastPointerY;
      const dist = Math.hypot(dx, dy);
      snowball.x = e.clientX;
      snowball.y = e.clientY;
      snowball.vx = dx * 0.45;
      snowball.vy = dy * 0.45;
      snowball.r = Math.min(34, snowball.r + dist * 0.06);
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
    };

    const onPointerUp = () => {
      if (snowball) snowball.dragging = false;
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", updateLedgeBounds, { passive: true });
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    let tick = 0;
    let rafId = 0;

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      tick += 1;

      const ledge = cachedLedge;

      for (const f of flakes) {
        const prevY = f.y;
        f.y += f.speedY * speedScale;
        f.x += Math.sin(tick * f.swayFreq + f.phase) * f.swayAmp * speedScale;

        if (
          ledge &&
          prevY <= ledge.top &&
          f.y >= ledge.top &&
          f.x >= ledge.left + 16 &&
          f.x <= ledge.right - 16
        ) {
          const norm =
            (f.x - (ledge.left + 16)) / Math.max(1, ledge.width - 32);
          const bin = Math.min(
            LEDGE_BINS - 1,
            Math.max(0, Math.floor(norm * LEDGE_BINS))
          );
          const add = f.r * 0.45;
          ledgeHeights[bin] = Math.min(12, ledgeHeights[bin] + add);
          if (bin > 0)
            ledgeHeights[bin - 1] = Math.min(
              12,
              ledgeHeights[bin - 1] + add * 0.55
            );
          if (bin < LEDGE_BINS - 1)
            ledgeHeights[bin + 1] = Math.min(
              12,
              ledgeHeights[bin + 1] + add * 0.55
            );

          f.y = -8;
          f.x = Math.random() * width;
        } else {
          if (f.y > height + 8) {
            f.y = -8;
            f.x = Math.random() * width;
          }
          if (f.x > width + 8) f.x = -8;
          if (f.x < -8) f.x = width + 8;
        }

        ctx.fillStyle = `rgba(248, 250, 252, ${f.alpha})`;
        if (f.layer === 0) {
          ctx.fillRect(f.x, f.y, f.r * 1.6, f.r * 1.6);
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (ledge) {
        const startX = ledge.left + 16;
        const spanW = ledge.width - 32;
        const baseY = ledge.top + 1;

        ctx.beginPath();
        ctx.moveTo(startX, baseY);
        for (let i = 0; i < LEDGE_BINS; i++) {
          const x = startX + (i / (LEDGE_BINS - 1)) * spanW;
          const h = ledgeHeights[i];
          ctx.lineTo(x, baseY - h);
          if (h > 1.5 && tick % 5 === 0) {
            ledgeHeights[i] = Math.max(1.5, h - 0.018);
          }
        }
        ctx.lineTo(startX + spanW, baseY);
        ctx.closePath();
        ctx.fillStyle = "rgba(248, 250, 252, 0.88)";
        ctx.fill();
      }

      if (snowball && !prefersReducedMotion) {
        if (!snowball.dragging) {
          snowball.vy += 0.35;
          snowball.x += snowball.vx;
          snowball.y += snowball.vy;
          snowball.vx *= 0.985;

          const floorY = height - snowball.r - 6;
          if (snowball.y >= floorY) {
            snowball.y = floorY;
            snowball.vy *= -0.35;
            if (Math.abs(snowball.vy) < 0.6) snowball.vy = 0;
            snowball.r = Math.min(36, snowball.r + Math.abs(snowball.vx) * 0.02);
          }

          if (snowball.x < -50 || snowball.x > width + 50) {
            snowball = null;
          }
        }

        if (snowball) {
          ctx.beginPath();
          ctx.arc(snowball.x, snowball.y, snowball.r, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(241, 245, 249, 0.92)";
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(drawFrame);
    };

    rafId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", updateLedgeBounds);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10"
    />
  );
}
