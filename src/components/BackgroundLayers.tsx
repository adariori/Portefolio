import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';

// The quiet, persistent ground layer of the editorial site: a whisper of film
// grain (CSS), a 600px accent glow that trails the cursor with inertia, and a
// 1px dot grid (canvas 2D) whose dots swell and brighten within 160px of the
// pointer. All three are decorative and aria-hidden; text sits above them.
//
// Reduced motion: only the static grain remains — no glow, no live dots.

const SPACING = 32;   // px between dots
const RADIUS = 160;   // cursor influence radius
const BASE_ALPHA = 0.06;

function DotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const DPR = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;
    const resize = () => {
      w = Math.round(window.innerWidth * DPR);
      h = Math.round(window.innerHeight * DPR);
      canvas.width = w;
      canvas.height = h;
    };
    resize();
    window.addEventListener('resize', resize);

    let mx = -1e9;
    let my = -1e9;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX * DPR;
      my = e.clientY * DPR;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    let raf = 0;
    let running = true;
    const draw = () => {
      if (!running) return;
      raf = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, w, h);
      const spacing = SPACING * DPR;
      const radius = RADIUS * DPR;
      const startX = 0;
      const startY = 0;
      ctx.fillStyle = '#EDEBE4';
      for (let x = startX; x <= w; x += spacing) {
        for (let y = startY; y <= h; y += spacing) {
          const dx = x - mx;
          const dy = y - my;
          const d = Math.hypot(dx, dy);
          let r = DPR * 0.5;         // base radius ~0.5 CSS px (1px dot)
          let alpha = BASE_ALPHA;
          if (d < radius) {
            const t = 1 - d / radius;
            r = DPR * 0.5 + t * DPR * 1.1;   // grow up to ~1.6px
            alpha = BASE_ALPHA + t * 0.22;   // brighten to ~28%
          }
          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(draw);

    const onVis = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        raf = requestAnimationFrame(draw);
      }
    };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-0" />;
}

export default function BackgroundLayers() {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 120, damping: 30, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 120, damping: 30, mass: 0.4 });

  useEffect(() => {
    if (reduce) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [reduce, x, y]);

  return (
    <>
      <div aria-hidden className="grain-overlay pointer-events-none fixed inset-0 z-[60]" />
      {!reduce && (
        <>
          <DotGrid />
          <motion.div
            aria-hidden
            style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
            className="cursor-glow pointer-events-none fixed left-0 top-0 z-0"
          />
        </>
      )}
    </>
  );
}
