import type { Barbier, Prestation } from "../types";

/* PROJET CONCEPT : prestations, prix et barbiers sont fictifs. */

export const prestations: Prestation[] = [
  { id: "coupe", nom: "Coupe", detail: "Shampoing, coupe aux ciseaux ou à la tondeuse, coiffage", duree: 30, prix: 1500 },
  { id: "degrade", nom: "Dégradé", detail: "Fondu à la tondeuse, contours au rasoir", duree: 40, prix: 2000 },
  { id: "barbe", nom: "Taille de barbe", detail: "Mise en forme, contours au rasoir, huile", duree: 20, prix: 1000 },
  { id: "coupe-barbe", nom: "Coupe et barbe", detail: "Les deux, serviette chaude incluse", duree: 60, prix: 2800 },
  { id: "rasage", nom: "Rasage au rasoir droit", detail: "Serviette chaude, mousse, rasoir, baume", duree: 30, prix: 2000 },
  { id: "enfant", nom: "Coupe enfant", detail: "Jusqu’à 12 ans", duree: 25, prix: 1000 },
];

export const barbiers: Barbier[] = [
  { id: "abdi", nom: "Abdi", specialite: "Dégradés et contours au rasoir", depuis: 2011 },
  { id: "moussa", nom: "Moussa", specialite: "Barbes longues et rasage au rasoir droit", depuis: 2016 },
  { id: "ilyas", nom: "Ilyas", specialite: "Coupes texturées et coupes enfant", depuis: 2020 },
];

/** Photos d'illustration (Unsplash). */
export const realisations = [
  { photo: "1567894340315-735d7c361db0", texte: "Coupe texturée aux ciseaux" },
  { photo: "1686671805337-7d8aa64b965f", texte: "Dégradé bas, contours au rasoir" },
  { photo: "1653758265969-b048bb0b328a", texte: "Waves, finition à la tondeuse" },
];
