import type { Horaires } from "./types";

/*
  RÉGLAGES D'ALLO PIZZA
  Seul fait vérifié pour l'instant : Allo Pizza fait de la livraison.
  Tout ce qui est marqué « À CONFIRMER » est un exemple pour la maquette.
*/
export const config = {
  nom: "Allo Pizza",
  estUneMaquette: true,

  /**
   * Numéro qui REÇOIT les commandes.
   * Pendant la démonstration : le numéro professionnel de Hamdi.
   * Pour le vrai site : le numéro WhatsApp d'Allo Pizza.
   */
  whatsappCommandes: "25377583719",
  /** Numéro affiché sur le site. À CONFIRMER : inconnu pour l'instant (rien n'est affiché tant qu'il est vide). */
  telephone: "",

  /** L'état « ouvert / fermé » est calculé à l'heure de Djibouti, même pour un visiteur à l'étranger. */
  fuseau: "Africa/Djibouti",

  /** HORAIRES = EXEMPLE À CONFIRMER. 0 = dimanche … 6 = samedi. */
  horaires: {
    0: ["11:00", "23:00"],
    1: ["11:00", "23:00"],
    2: ["11:00", "23:00"],
    3: ["11:00", "23:00"],
    4: ["11:00", "23:00"],
    5: ["16:00", "23:00"],
    6: ["11:00", "23:00"],
  } as Horaires,

  /** Quartiers proposés dans le formulaire de commande. À CONFIRMER avec Allo Pizza. */
  quartiers: ["Plateau du Serpent", "Héron", "Centre-ville", "Haramous", "Gabode", "Quartier 7", "Balbala", "Autre"],
};
