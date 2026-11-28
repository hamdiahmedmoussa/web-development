/*
  LES POSES DE LA MAIN
  Une pose dit, pour chaque doigt, à quel point il est replié (0 = tendu, 1 = poing fermé),
  et comment le poignet est tourné. La main passe d'une pose à l'autre en douceur (interpolation).

  Les os du modèle (main libre, licence MIT, profil « generic-hand » du W3C) s'appellent par exemple
  « index-finger-phalanx-proximal ». Chaque doigt a trois articulations qui se plient :
  proximale (près de la paume), intermédiaire, distale (le bout).
*/

export const DOIGTS = ["thumb", "index-finger", "middle-finger", "ring-finger", "pinky-finger"] as const;
export type Doigt = (typeof DOIGTS)[number];

export interface Pose {
  /** De 0 (tendu) à 1 (replié), pour chaque doigt. */
  plie: Record<Doigt, number>;
  /** Rotation du poignet, en radians : [penché avant/arrière, tourné, incliné]. */
  poignet: [number, number, number];
}

const tendu = { thumb: 0, "index-finger": 0, "middle-finger": 0, "ring-finger": 0, "pinky-finger": 0 };

export const POSES = {
  /** Accueil : l'index levé vers le nom, les autres doigts repliés. */
  accueil: {
    plie: { thumb: 0.65, "index-finger": 0, "middle-finger": 0.95, "ring-finger": 1, "pinky-finger": 1 },
    poignet: [0, 0, 0],
  },
  /** Main ouverte, paume vers le haut (pour les offres, plus tard). */
  ouverte: { plie: tendu, poignet: [0, 0, 0] },
  /** La main présente un projet : paume ouverte, doigts à peine arrondis, comme un plateau. */
  presente: {
    plie: { thumb: 0.15, "index-finger": 0.12, "middle-finger": 0.14, "ring-finger": 0.18, "pinky-finger": 0.22 },
    poignet: [0, 0, 0],
  },
} satisfies Record<string, Pose>;

/** Mélange deux poses : t = 0 donne a, t = 1 donne b. */
export function melanger(a: Pose, b: Pose, t: number): Pose {
  const plie = { ...a.plie };
  for (const d of DOIGTS) plie[d] = a.plie[d] + (b.plie[d] - a.plie[d]) * t;
  const poignet = a.poignet.map((v, i) => v + (b.poignet[i] - v) * t) as Pose["poignet"];
  return { plie, poignet };
}

/** Compter sur ses doigts : 1 = l'index, 2 = + le majeur, 3 = + l'annulaire, 4 = + l'auriculaire, 5 = + le pouce. */
const pouceReplie = 0.9;
export const COMPTE: Pose[] = [
  POSES.accueil,
  { plie: { thumb: pouceReplie, "index-finger": 0, "middle-finger": 0, "ring-finger": 1, "pinky-finger": 1 }, poignet: [0, 0, 0] },
  { plie: { thumb: pouceReplie, "index-finger": 0, "middle-finger": 0, "ring-finger": 0, "pinky-finger": 1 }, poignet: [0, 0, 0] },
  { plie: { thumb: pouceReplie, "index-finger": 0, "middle-finger": 0, "ring-finger": 0, "pinky-finger": 0 }, poignet: [0, 0, 0] },
  { plie: tendu, poignet: [0, 0, 0] },
];

/** Quel doigt (0 à 4) selon l'avancée dans la section : chaque doigt occupe 1/5 du défilement. */
export function doigtCourant(avance: number): number {
  return Math.min(COMPTE.length - 1, Math.floor(avance * COMPTE.length));
}

/**
 * La pose selon l'avancée : la main garde chaque compte un moment,
 * puis lève le doigt suivant dans le dernier quart de chaque tranche.
 */
export function poseDuCompte(avance: number): Pose {
  const n = COMPTE.length;
  const x = Math.min(avance * n, n - 0.0001);
  const i = Math.floor(x);
  if (i >= n - 1) return COMPTE[n - 1];
  const t = Math.min(1, Math.max(0, (x - i - 0.75) / 0.25));
  const doux = t * t * (3 - 2 * t);
  return melanger(COMPTE[i], COMPTE[i + 1], doux);
}
