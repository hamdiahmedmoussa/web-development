/*
  CE QUE L'APPAREIL PEUT AFFICHER
  Petit écran ou petit processeur : « leger » sert à choisir le niveau de qualité de départ
  (voir qualite.ts, qui ajuste ensuite la qualité selon la fluidité mesurée).
*/
const petitEcran = window.matchMedia("(max-width: 760px)").matches;
const petitProcesseur = (navigator.hardwareConcurrency ?? 8) <= 4;

export const appareil = {
  leger: petitEcran || petitProcesseur,
  mouvementReduit: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  /** Souris précise : on affiche le viseur. Pas sur un écran tactile. */
  pointeurFin: window.matchMedia("(pointer: fine)").matches,
};

