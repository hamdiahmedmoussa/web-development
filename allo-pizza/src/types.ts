// Les « formes » des données du site Allo Pizza.

/** Horaires : jour (0 = dimanche … 6 = samedi) → [ouverture, fermeture] ou null. */
export type Horaires = Record<number, [string, string] | null>;

/** Une pizza ou un produit de la carte. */
export interface Produit {
  id: string;
  nom: string;
  detail: string;
  /** Prix en francs djiboutiens (EXEMPLE pour la maquette). */
  prix: number;
  /** Identifiant de la photo Unsplash (photo d'illustration, pas celle d'Allo Pizza). */
  photo: string;
}

export interface Rubrique {
  id: string;
  nom: string;
  produits: Produit[];
}

/** Le panier : identifiant du produit → quantité. */
export type Panier = Record<string, number>;

/** Ce que le client saisit pour la livraison. */
export interface InfosLivraison {
  prenom: string;
  quartier: string;
  repere: string;
}
