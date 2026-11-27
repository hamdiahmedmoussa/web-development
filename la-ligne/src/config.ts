import type { Horaires } from "./types";

/*
  RÉGLAGES DE LA LIGNE
  Projet concept : le salon n'existe pas. Il sert à montrer à un barbier
  ce que donne une réservation en ligne, avec des créneaux et des prix en Fdj.
*/
export const config = {
  nom: "La Ligne",
  estUnConcept: true,

  /** Numéro qui REÇOIT les réservations : le numéro professionnel de Hamdi pendant la démo. */
  whatsappReservations: "25377583719",

  fuseau: "Africa/Djibouti",

  /** Samedi au jeudi 9 h – 21 h, vendredi 15 h – 21 h. 0 = dimanche … 6 = samedi. */
  horaires: {
    0: ["09:00", "21:00"],
    1: ["09:00", "21:00"],
    2: ["09:00", "21:00"],
    3: ["09:00", "21:00"],
    4: ["09:00", "21:00"],
    5: ["15:00", "21:00"],
    6: ["09:00", "21:00"],
  } as Horaires,

  quartier: "Quartier du Héron, Djibouti-ville",
};
