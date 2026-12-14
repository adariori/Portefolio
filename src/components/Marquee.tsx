import { SKILLS } from '../data';
import { useLanguage } from '../i18n';

// One marquee per page: the skills strip, between hero and about. Content is
// duplicated twice so the -50% loop is seamless; the visual strip is
// aria-hidden and a plain sr-only list carries the meaning.
export default function Marquee() {
  const { lang } = useLanguage();
  const names = [...new Set(SKILLS.map((s) => s.name[lang]))];

  const strip = (hidden: boolean) => (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {names.map((name) => (
        <span key={name} className="flex items-center">
          <span className="font-display text-lg font-bold uppercase tracking-wide text-dim md:text-xl">
            {name}
          </span>
          <span aria-hidden className="mx-6 inline-block h-1.5 w-1.5 rotate-45 bg-accent/70" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="relative left-1/2 right-1/2 -mx-[50vw] w-screen overflow-hidden border-y border-line bg-surface/50 py-4">
      <p className="sr-only">{names.join(', ')}</p>
      <div className="marquee-track flex w-max hover:[animation-play-state:paused]">
        {strip(false)}
        {strip(true)}
      </div>
    </div>
  );
}
