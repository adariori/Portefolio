/**
 * Couche de fond purement décorative : un grain de film très léger (4 %).
 *
 * L'ancienne lueur qui suivait le curseur et la grille de points réactive ont
 * été retirées : elles sont explicitement interdites par DESIGN.md (§8) et
 * rendaient le texte moins lisible. Seul le grain subsiste (DESIGN.md §6).
 */
export default function BackgroundLayers() {
  return <div aria-hidden className="grain-overlay pointer-events-none fixed inset-0 z-[60]" />;
}
