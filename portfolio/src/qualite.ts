/*
  LA QUALITÉ S'ADAPTE À L'APPAREIL ET À LA CONNEXION
  Trois niveaux : 0 = bas, 1 = moyen, 2 = haut.
  1. Au départ, on devine : pas de carte graphique (rendu logiciel), connexion lente
     ou « économie de données » → bas ;
     connexion moyenne (3G) ou petit appareil → moyen ; sinon → haut.
  2. Pendant la visite, on mesure la fluidité (images par seconde, voir Surveillance.tsx) :
     si ça rame, on descend d'un niveau ; si ça redevient très fluide, on remonte.
  Ce qui change d'un niveau à l'autre : le nombre de particules et d'étoiles, la netteté
  (pixels) et les effets de lumière. La main, les rayons et les animations restent partout.
  Pour tester un niveau : ajouter ?qualite=bas, ?qualite=moyen ou ?qualite=haut à l'adresse.
*/
import { useSyncExternalStore } from "react";
import { appareil } from "./appareil";

export type Niveau = 0 | 1 | 2;

export const REGLAGES = [
  { nom: "bas", particules: 0.25, etoiles: 0.3, dpr: 1, effets: "aucun" },
  { nom: "moyen", particules: 0.5, etoiles: 0.6, dpr: 1.25, effets: "halo" },
  { nom: "haut", particules: 1, etoiles: 1, dpr: 1.5, effets: "tous" },
] as const;

/** Informations réseau (Chrome, Edge, Android) ; absentes sur Safari et Firefox. */
interface Connexion {
  effectiveType?: string;
  saveData?: boolean;
}

/**
 * La 3D est-elle calculée sans carte graphique ? (« rendu logiciel » : SwiftShader, llvmpipe…)
 * C'est le cas des vieux ordinateurs, de certains PC de bureau et des serveurs de test.
 * On crée un petit contexte WebGL jetable, on lit le nom du moteur de rendu, puis on le libère.
 */
function sansCarteGraphique(): boolean {
  try {
    const toile = document.createElement("canvas");
    const gl = toile.getContext("webgl2") ?? toile.getContext("webgl");
    if (!gl) return true; // pas de WebGL du tout : le plus léger possible
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const moteur = String(info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(moteur);
  } catch {
    return false;
  }
}

function depart(): { niveau: Niveau; fixe: boolean } {
  const demande = new URLSearchParams(window.location.search).get("qualite");
  const parNom = REGLAGES.findIndex((r) => r.nom === demande);
  if (parNom >= 0) return { niveau: parNom as Niveau, fixe: true };

  // Sans carte graphique, chaque particule coûte cher au processeur : niveau bas dès le départ.
  if (sansCarteGraphique()) return { niveau: 0, fixe: false };

  const connexion = (navigator as Navigator & { connection?: Connexion }).connection;
  const memoire = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  if (connexion?.saveData || /2g/.test(connexion?.effectiveType ?? "")) return { niveau: 0, fixe: false };
  if (memoire !== undefined && memoire <= 2) return { niveau: 0, fixe: false };
  if (connexion?.effectiveType === "3g" || appareil.leger) return { niveau: 1, fixe: false };
  return { niveau: 2, fixe: false };
}

const debut = depart();

export const qualite = {
  niveau: debut.niveau as Niveau,
  /** Niveau imposé par l'adresse (?qualite=…) : la surveillance ne le change pas. */
  fixe: debut.fixe,
  /** La netteté (pixels) est choisie une fois au départ : la changer en cours de route fait sauter l'image. */
  dpr: REGLAGES[debut.niveau].dpr as number,
};

// Le CSS lit le niveau (<html data-qualite="bas">) : en dessous de « haut », on coupe le flou
// derrière les plaques de verre (backdrop-filter), très coûteux au-dessus d'une scène 3D qui bouge.
document.documentElement.dataset.qualite = REGLAGES[debut.niveau].nom;

const abonnes = new Set<() => void>();

export function changerNiveau(n: Niveau) {
  if (n === qualite.niveau) return;
  qualite.niveau = n;
  document.documentElement.dataset.qualite = REGLAGES[n].nom;
  if (import.meta.env.DEV) console.info(`Qualité : ${REGLAGES[n].nom}`);
  abonnes.forEach((f) => f());
}

function abonner(f: () => void) {
  abonnes.add(f);
  return () => abonnes.delete(f);
}

/** Les réglages du niveau actuel ; le composant se redessine quand le niveau change. */
export function useQualite() {
  const niveau = useSyncExternalStore(abonner, () => qualite.niveau);
  return REGLAGES[niveau];
}

if (import.meta.env.DEV) (window as unknown as { __qualite: typeof qualite }).__qualite = qualite;
