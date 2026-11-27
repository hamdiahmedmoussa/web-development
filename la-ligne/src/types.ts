// Les « formes » des données du site La Ligne.

/** Horaires : jour (0 = dimanche … 6 = samedi) → [ouverture, fermeture] ou null. */
export type Horaires = Record<number, [string, string] | null>;

export interface Prestation {
  id: string;
  nom: string;
  detail: string;
  /** Durée en minutes. */
  duree: number;
  /** Prix en francs djiboutiens. */
  prix: number;
}

export interface Barbier {
  id: string;
  nom: string;
  specialite: string;
  depuis: number;
}

export interface Creneau {
  /** Minutes depuis minuit (ex. 600 = 10 h). */
  minutes: number;
  libre: boolean;
  /** Le barbier disponible à ce moment-là. */
  barbier?: string;
}
