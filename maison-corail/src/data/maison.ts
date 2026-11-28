import { config } from "../config";
import type { Chambre, Etape, Question } from "../types";

/* PROJET CONCEPT : chambres, prix et programme sont fictifs. Photos d'illustration (Unsplash). */

export const chambres: Chambre[] = [
  { id: "jardin", nom: "Chambre Jardin", detail: "Lit double, climatisation, salle d’eau privée. Donne sur le jardin.", places: 2, prixNuit: 28000, photo: "1791444057586-ee2fe9a19571" },
  { id: "patio", nom: "Chambre Patio", detail: "Un lit double et un lit simple, climatisation, salle d’eau privée, accès au patio.", places: 3, prixNuit: 32000, photo: "1774280954999-9758f11f3d41" },
  { id: "plage", nom: "Cabane de plage", detail: "Sur le sable, à 20 mètres de l’eau. Lit double, ventilateur, douche extérieure.", places: 2, prixNuit: 45000, photo: "1784278918525-f652833c918a" },
];

export const programme: Etape[] = [
  { jour: "Jour 1", titre: "Arrivée et dîner sur la terrasse", photo: "1765265432607-cdc1060294ba", description: "Poisson grillé aux épices et citron vert",
    texte: "Transfert en bateau depuis Djibouti en fin de matinée. Le soir, poisson grillé pêché le jour même." },
  { jour: "Jour 2, le matin", titre: "Sortie requins-baleines", photo: "1544552866-49ce864ff896", description: "Un requin-baleine nage dans l’eau bleue",
    texte: "Départ à 7 h avec un guide. Mise à l’eau à côté des requins-baleines, sans les toucher, par petits groupes." },
  { jour: "Jour 2, l’après-midi", titre: "Snorkeling sur le récif", photo: "1778342666790-f1b7b6343cce", description: "Une tortue de mer près des coraux",
    texte: "Le récif commence à 100 mètres de la plage. Masques et palmes prêtés gratuitement." },
  { jour: "Jour 3", titre: "Nuit sous les étoiles", photo: "1527419105721-af1f23c86dec", description: "Des lits installés dehors sous un ciel étoilé",
    texte: "Excursion en 4x4 vers l’intérieur des terres en option, et nuit sur la terrasse du toit si vous le souhaitez." },
];

const fdj = (n: number) => `${new Intl.NumberFormat("fr-FR").format(n)} Fdj`;

export const questions: Question[] = [
  { question: "Quand voir les requins-baleines ?", reponse: "De novembre à février. En dehors de cette période, la sortie est remplacée par du snorkeling sur le récif." },
  { question: "Comment venir depuis Djibouti ?", reponse: "En bateau rapide depuis le port de Djibouti (environ 1 h 30, transfert organisé sur demande) ou par la route (environ 3 h)." },
  { question: "Que comprend le prix ?", reponse: `La nuit et le petit-déjeuner. Le dîner est à ${fdj(config.diner)} par personne, la sortie requins-baleines à ${fdj(config.excursionRequins)} par personne.` },
  { question: "Faut-il payer à l’avance ?", reponse: `Non. Vous confirmez sur WhatsApp et vous réglez sur place. Annulation gratuite jusqu’à ${config.annulationJours} jours avant l’arrivée.` },
];
