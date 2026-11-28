import type { Creneau, Horaires } from "../types";

/*
  LES CRÉNEAUX DE LA JOURNÉE
  Un créneau toutes les 20 minutes, entre l'ouverture et la fermeture,
  en laissant assez de temps pour la prestation choisie.
  Dans ce projet concept, les créneaux « déjà pris » sont tirés au hasard,
  mais toujours les mêmes pour un jour donné (sinon ils changeraient à chaque visite).
*/

/** "09:30" → 570 */
const enMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/** 570 → « 9 h 30 », 540 → « 9 h » */
export function formaterMinutes(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h} h ${String(m).padStart(2, "0")}` : `${h} h`;
}

/** Faux agenda stable : environ 40 % des créneaux sont pris. */
function dejaPris(jour: string, barbier: string, minutes: number): boolean {
  let h = 0;
  for (const c of `${jour}|${barbier}|${minutes}`) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h % 10 < 4;
}

interface Options {
  horaires: Horaires;
  /** Le jour voulu (seule la date compte). */
  date: Date;
  /** Identifiants des barbiers possibles (un seul, ou tous pour « le premier disponible »). */
  barbiers: string[];
  /** Durée totale des prestations, en minutes. */
  duree: number;
  /** Si c'est aujourd'hui : l'heure actuelle à Djibouti, en minutes. Les créneaux passés sont fermés. */
  maintenant?: number;
}

export function creneauxDuJour({ horaires, date, barbiers, duree, maintenant }: Options): Creneau[] {
  const plage = horaires[date.getDay()];
  if (!plage) return [];
  const [ouverture, fermeture] = plage.map(enMinutes);
  const jour = date.toDateString();
  const creneaux: Creneau[] = [];
  for (let m = ouverture; m + duree <= fermeture; m += 20) {
    const barbier = barbiers.find((b) => !dejaPris(jour, b, m));
    const passe = maintenant !== undefined && m < maintenant + 15;
    creneaux.push({ minutes: m, libre: !!barbier && !passe, barbier });
  }
  return creneaux;
}
