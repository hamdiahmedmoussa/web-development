/*
  LE DÉFILEMENT, PARTAGÉ ENTRE LA PAGE ET LA SCÈNE 3D
  Lenis rend le défilement fluide (avec de l'inertie). À chaque mouvement, on écrit
  la progression (0 = haut de page, 1 = bas de page) dans l'objet « defilement ».
  La caméra 3D lit cet objet à chaque image : pas besoin de passer par React,
  ce qui évite de redessiner les composants 60 fois par seconde.
*/
import Lenis from "lenis";

/** Où en est une section « collée » à l'écran (chaque valeur va de 0 à 1). */
export interface Avancee {
  /** La section arrive : 0 quand son haut touche le bas de l'écran, 1 quand il touche le haut. */
  entree: number;
  /** Le défilement à l'intérieur de la section. */
  avance: number;
  /** La section s'en va : 0 quand son bas touche le bas de l'écran, 1 quand il touche le haut. */
  sortie: number;
}

const zero = (): Avancee => ({ entree: 0, avance: 0, sortie: 0 });

export const defilement = {
  /** 0 en haut de la page, 1 tout en bas. */
  progression: 0,
  /** On quitte l'accueil : 0 tout en haut, 1 après presque un écran (le nom part en haut à gauche). */
  quitteAccueil: 0,
  /** « La boîte à outils » : la main compte. */
  competences: zero(),
  /** « Projets choisis » : la main présente chaque projet. */
  projets: zero(),
};

/** Fonctions appelées après chaque mise à jour du défilement (pour l'interface React). */
const abonnes = new Set<() => void>();

/** S'abonner aux mises à jour du défilement. Renvoie la fonction pour se désabonner. */
export function surDefilement(f: () => void): () => void {
  abonnes.add(f);
  return () => abonnes.delete(f);
}

const borne = (v: number) => Math.min(1, Math.max(0, v));

function suivre(id: string, c: Avancee) {
  const el = document.getElementById(id);
  if (!el) return;
  const r = el.getBoundingClientRect();
  const h = window.innerHeight;
  c.entree = borne((h - r.top) / h);
  c.avance = borne(-r.top / Math.max(1, r.height - h));
  c.sortie = borne((h - r.bottom) / h);
}

/** Position de la souris, de -1 à 1 sur chaque axe (pour la parallaxe). */
export const souris = { x: 0, y: 0 };

function mettreAJour(y: number) {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  defilement.progression = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
  // La barre fine sur le bord droit lit cette variable CSS.
  document.documentElement.style.setProperty("--progression", String(defilement.progression));
  defilement.quitteAccueil = borne(y / (window.innerHeight * 0.85));
  suivre("competences", defilement.competences);
  suivre("projets", defilement.projets);
  abonnes.forEach((f) => f());
}

/** Démarre le défilement fluide. Renvoie une fonction qui l'arrête. */
export function demarrerDefilement(mouvementReduit: boolean): () => void {
  const surSouris = (e: PointerEvent) => {
    souris.x = (e.clientX / window.innerWidth) * 2 - 1;
    souris.y = (e.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener("pointermove", surSouris);

  // Mouvement réduit demandé : défilement normal du navigateur, sans inertie.
  if (mouvementReduit) {
    const surDefilement = () => mettreAJour(window.scrollY);
    window.addEventListener("scroll", surDefilement, { passive: true });
    surDefilement();
    return () => {
      window.removeEventListener("scroll", surDefilement);
      window.removeEventListener("pointermove", surSouris);
    };
  }

  const lenis = new Lenis({ autoRaf: true, lerp: 0.08, anchors: true });
  lenis.on("scroll", () => mettreAJour(lenis.scroll));
  mettreAJour(0);
  return () => {
    lenis.destroy();
    window.removeEventListener("pointermove", surSouris);
  };
}

// En développement seulement : lisible depuis la console (window.__defilement) pour régler les animations.
if (import.meta.env.DEV) (window as unknown as { __defilement: typeof defilement }).__defilement = defilement;
