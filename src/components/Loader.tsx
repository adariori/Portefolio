import { motion } from 'motion/react';

// Loader: the initials "AA" draw themselves as SVG strokes, then the whole
// screen lifts away as a curtain (clip-path) — the hero is already alive
// behind it, so the loader *becomes* the opening shot rather than a detour.
// Duration is driven by real load completion in App.tsx (min ~900ms).

// Two geometric "A" glyphs: two legs + a crossbar each, drawn left-to-right.
const A_PATH = (x: number) => `M ${x + 12} 92 L ${x + 50} 8 L ${x + 88} 92 M ${x + 28} 60 L ${x + 72} 60`;

export default function Loader() {
  return (
    <motion.div
      initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
      transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-6 bg-bg"
      role="status"
    >
      <svg width="196" height="100" viewBox="0 0 196 100" fill="none" aria-hidden>
        {[0, 96].map((x, i) => (
          <motion.path
            key={i}
            d={A_PATH(x)}
            stroke="var(--color-accent)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: i * 0.18, duration: 0.7, ease: 'easeInOut' }}
          />
        ))}
      </svg>
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.5 }}
        className="type-label text-dim"
      >
        Adéliyi Ariori Olorounko
      </motion.p>
    </motion.div>
  );
}
