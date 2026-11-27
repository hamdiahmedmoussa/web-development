/*
  RÉGLAGES DE MAISON CORAIL
  Projet concept : la maison d'hôtes n'existe pas. Elle sert à montrer à un hébergement
  ce que donne un calcul de prix en direct et une demande de réservation sur WhatsApp.
*/
export const config = {
  nom: "Maison Corail",
  estUnConcept: true,

  /** Numéro qui REÇOIT les demandes : le numéro professionnel de Hamdi pendant la démo. */
  whatsappReservations: "25377583719",

  fuseau: "Africa/Djibouti",
  lieu: "Tadjourah, République de Djibouti",

  /** Prix en francs djiboutiens. */
  excursionRequins: 15000,
  diner: 3500,
  /** Annulation gratuite jusqu'à ce nombre de jours avant l'arrivée. */
  annulationJours: 7,
};
