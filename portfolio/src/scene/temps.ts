/*
  LES MOMENTS DE L'INTRO (en secondes depuis le début de l'intro)
  À part de MotEnParticules.tsx : la page en a besoin sans charger toute la 3D.
*/
export const TEMPS = {
  debutMot1: 0.8,
  dureeMot1: 2.8,
  debutMot2: 5.2,
  dureeMot2: 2.8,
};

/** Durée totale de l'intro : l'interface apparaît après. */
export const FIN_INTRO = TEMPS.debutMot2 + TEMPS.dureeMot2;
