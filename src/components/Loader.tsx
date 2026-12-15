import { motion } from 'motion/react';
import { PROFILE } from '../data';
import { useLanguage } from '../i18n';

// Loader « porte qui s'ouvre » : deux battants crème fendus par un trait
// encre, une plaque "AA" au centre, puis les battants s'écartent et
// révèlent le hero déjà rendu derrière. ~700 ms, piloté par App.tsx.
export default function Loader() {
  const { t } = useLanguage();

  return (
    <motion.div
      role="status"
      data-testid="loader"
      aria-label={t.loaderAria(PROFILE.displayName)}
      className="fixed inset-0 z-[90] overflow-hidden"
      exit={{ opacity: 0, transition: { delay: 0.68, duration: 0.12 } }}
    >
      <motion.div
        initial={{ x: 0 }}
        exit={{ x: '-101%' }}
        transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-y-0 left-0 w-1/2 border-r-[3px] border-ink bg-cream"
      />
      <motion.div
        initial={{ x: 0 }}
        exit={{ x: '101%' }}
        transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-y-0 right-0 w-1/2 bg-cream"
      />

      <div className="absolute inset-0 grid place-items-center px-6">
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="flex flex-col items-center gap-4 text-center"
        >
          <div className="flex h-28 w-28 items-center justify-center rounded-[28px] border-[3px] border-ink bg-yellow shadow-[6px_6px_0_var(--color-ink)]">
            <span className="font-display text-4xl uppercase text-ink">AA</span>
          </div>
          <span className="rounded-full border-[3px] border-ink bg-paper px-4 py-2 font-mono text-sm uppercase tracking-[0.06em] text-ink">
            {t.hero.avatarPlaceholder}
          </span>
          <p className="type-label max-w-[80vw] text-ink/70">
            {PROFILE.displayName}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
