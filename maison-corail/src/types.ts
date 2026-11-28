// Les « formes » des données du site Maison Corail.

export interface Chambre {
  id: string;
  nom: string;
  detail: string;
  /** Nombre de personnes maximum. */
  places: number;
  /** Prix d'une nuit en francs djiboutiens, petit-déjeuner compris. */
  prixNuit: number;
  photo: string;
}

export interface Etape {
  jour: string;
  titre: string;
  texte: string;
  photo: string;
  description: string;
}

export interface Question {
  question: string;
  reponse: string;
}

/** Ce que le visiteur choisit dans le calculateur. */
export interface Demande {
  chambre: Chambre;
  /** AAAA-MM-JJ */
  arrivee: string;
  nuits: number;
  personnes: number;
  excursion: boolean;
}
