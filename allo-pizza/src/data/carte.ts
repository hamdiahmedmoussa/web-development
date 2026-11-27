import type { Produit, Rubrique } from "../types";

/*
  LA CARTE (EXEMPLE POUR LA MAQUETTE)
  Les noms et les prix sont des exemples : on les remplace par la vraie carte d'Allo Pizza.
  Les photos sont des photos d'illustration (Unsplash), pas celles du restaurant.
*/
export const carte: Rubrique[] = [
  {
    id: "tomate",
    nom: "Base tomate",
    produits: [
      { id: "margherita", nom: "Margherita", detail: "Sauce tomate, mozzarella, basilic", prix: 1500, photo: "1574071318508-1cdbab80d002" },
      { id: "reine", nom: "Reine", detail: "Sauce tomate, mozzarella, jambon de dinde, champignons", prix: 1800, photo: "1590947132387-155cc02f3212" },
      { id: "pepperoni", nom: "Pepperoni", detail: "Sauce tomate, mozzarella, pepperoni de bœuf", prix: 2000, photo: "1628840042765-356cda07504e" },
      { id: "thon", nom: "Thon", detail: "Sauce tomate, mozzarella, thon, oignons, olives", prix: 1900, photo: "1571997478779-2adcbbe9ab2f" },
    ],
  },
  {
    id: "creme",
    nom: "Base crème",
    produits: [
      { id: "4fromages", nom: "Quatre fromages", detail: "Crème, mozzarella, emmental, chèvre, bleu", prix: 2200, photo: "1513104890138-7c749659a591" },
      { id: "poulet", nom: "Poulet", detail: "Crème, mozzarella, poulet, poivrons, oignons", prix: 2200, photo: "1565299624946-b28f40a0ae38" },
      { id: "vegetarienne", nom: "Végétarienne", detail: "Crème, mozzarella, épinards, tomates cerises", prix: 1900, photo: "1593560708920-61dd98c46a4e" },
    ],
  },
  {
    id: "boissons",
    nom: "Boissons",
    produits: [
      { id: "soda", nom: "Soda 33 cl", detail: "Au choix, selon disponibilité", prix: 300, photo: "1556679343-c7306c1976bc" },
      { id: "eau", nom: "Eau 1,5 L", detail: "Plate", prix: 250, photo: "1556679343-c7306c1976bc" },
    ],
  },
];

/** Toutes les pizzas et boissons, pour retrouver un produit par son identifiant. */
export const tousLesProduits: Produit[] = carte.flatMap((r) => r.produits);
