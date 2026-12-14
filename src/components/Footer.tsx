import { PROFILE } from '../data';

// A single name, a single copyright — the editorial footer is a full stop,
// not another section. The big email lives in Contact; nothing competes here.
export default function Footer() {
  return (
    <footer className="flex flex-col items-start justify-between gap-6 border-t border-line py-12 sm:flex-row sm:items-end">
      <p className="font-display text-lg font-bold text-text">
        {PROFILE.firstName} {PROFILE.lastName}
      </p>
      <p className="font-mono text-xs text-dim">
        © {new Date().getFullYear()} — Cotonou, Bénin
      </p>
    </footer>
  );
}
