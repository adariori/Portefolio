import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';

// Editorial cursor: an 8px dot (instant) + a 36px ring (inertia) that grows
// over links and becomes a "Voir ↗" label over projects. Desktop fine-pointer
// only — never mounts on touch, and keeps the native cursor visible.

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<'default' | 'link' | 'view'>('default');
  const reduce = useReducedMotion();

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 300, damping: 30, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 300, damping: 30, mass: 0.4 });

  useEffect(() => {
    if (reduce) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine) return;
    setEnabled(true);

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('[data-cursor="view"]')) setMode('view');
      else if (target.closest('a, button, [role="button"]')) setMode('link');
      else setMode('default');
    };

    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('mouseover', over, { passive: true });
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', over);
    };
  }, [reduce, x, y]);

  if (!enabled) return null;

  return (
    <>
      {/* Point 8px, instantané */}
      <motion.div
        aria-hidden
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        className="pointer-events-none fixed left-0 top-0 z-[100] h-2 w-2 rounded-full bg-accent"
      />
      {/* Anneau 36px, inertie ; grossit et affiche « Voir » sur les projets */}
      <motion.div
        aria-hidden
        style={{ left: ringX, top: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: mode === 'view' ? 80 : mode === 'link' ? 56 : 36,
          height: mode === 'view' ? 80 : mode === 'link' ? 56 : 36,
          borderColor: mode === 'view' ? 'rgba(255,90,31,0.9)' : 'rgba(237,235,228,0.5)',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        className="pointer-events-none fixed left-0 top-0 z-[99] flex items-center justify-center rounded-full border"
      >
        {mode === 'view' && (
          <span className="font-mono text-[10px] uppercase tracking-wide text-accent">Voir ↗</span>
        )}
      </motion.div>
    </>
  );
}
