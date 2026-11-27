/*
  TOUT LE CONTENU DU PORTFOLIO
  Pour changer un texte, un lien ou une section : c'est ici, jamais dans les composants.
*/

export const moi = {
  prenom: "Hamdi",
  /** Lettre du logo en haut à gauche (« H. »). */
  initiale: "H",
  sousTitre: "Étudiant en Électricité & Énergie · Développeur web",
  /** Micro-texte en bas à droite de l'accueil. */
  domaines: ["Web", "Énergie", "Interfaces"],
  ville: "Djibouti",
  annee: 2026,
};

/** Les deux mots de l'intro : le premier se forme, puis se transforme en second. */
export const intro = {
  mot1: "PORTFOLIO",
  mot2: "HAMDI",
};

/** Le menu en haut à droite. Chaque « id » correspond à une section de la page. */
export const menu = [
  { id: "projets", label: "Projets" },
  { id: "competences", label: "Compétences" },
  { id: "parcours", label: "Parcours" },
  { id: "contact", label: "Contact" },
];

/** Les sections, dans l'ordre. Le numéro s'affiche en petit devant le titre : (02), (03)… */
export const sections = [
  { id: "projets", numero: "02", titre: "Projets", italique: "choisis" },
  { id: "competences", numero: "03", titre: "La", italique: "boîte à outils" },
  { id: "parcours", numero: "05", titre: "Le", italique: "parcours" },
  { id: "contact", numero: "07", titre: "Construisons", italique: "quelque chose" },
];

/**
 * LES PROJETS (section « Projets choisis »)
 * - « vrai commerce » : maquette faite pour un commerce qui existe, avec ses vrais faits.
 * - « concept » : commerce inventé, pour montrer un type de site (dit clairement sur la carte).
 * `lien` : adresse du site en ligne. Laisser vide tant qu'il n'est pas publié (pas de lien mort).
 */
export interface Projet {
  id: string;
  nom: string;
  nature: "vrai commerce" | "concept";
  metier: string;
  resume: string;
  points: string[];
  image: string;
  lien: string;
}

export const projets: Projet[] = [
  {
    id: "hanscake",
    nom: "Han'sCake",
    nature: "vrai commerce",
    metier: "Pâtisserie et café, deux boutiques à Djibouti",
    resume:
      "Maquette pour une vraie pâtisserie : les gâteaux en pâte à sucre se commandent sur WhatsApp, avec les règles de la boutique (8 parts minimum, commande la veille).",
    points: ["Arc 3D de leurs gâteaux", "Calculateur de parts", "Boutiques ouvertes ou fermées à l'heure de Djibouti", "Message WhatsApp prêt à envoyer"],
    image: "/projets/hanscake.webp",
    lien: "",
  },
  {
    id: "diva-salon",
    nom: "Diva Salon",
    nature: "vrai commerce",
    metier: "Salon de beauté réservé aux femmes, Bawadi Mall",
    resume:
      "Maquette pour un salon de beauté : la cliente choisit une prestation ou un style vu dans les réalisations, puis demande un rendez-vous sur WhatsApp.",
    points: ["Motif de henné qui se dessine à l'ouverture", "Réservation d'un toucher", "« Je veux ce style » depuis la galerie", "Matin, après-midi ou fin de journée"],
    image: "/projets/diva-salon.webp",
    lien: "",
  },
  {
    id: "allo-pizza",
    nom: "Allo Pizza",
    nature: "vrai commerce",
    metier: "Pizzeria avec livraison, Djibouti-ville",
    resume:
      "Maquette de commande en ligne : le client remplit son panier, indique son quartier, et la commande part toute rédigée sur WhatsApp. Carte et prix d'exemple, à remplacer par les vrais.",
    points: ["Panier avec total animé", "Photo qui rejoint le panier à l'ajout", "Quartier et repère pour le livreur", "Horaires à l'heure de Djibouti"],
    image: "/projets/allo-pizza.webp",
    lien: "",
  },
  {
    id: "la-ligne",
    nom: "La Ligne",
    nature: "concept",
    metier: "Barbier (salon inventé)",
    resume:
      "Projet concept de réservation : le client choisit ses prestations, son barbier et un créneau libre. Le total et la durée se calculent en direct.",
    points: ["Réservation en trois étapes", "Créneaux libres selon l'heure et le barbier", "Vendredi après-midi seulement", "Récapitulatif envoyé sur WhatsApp"],
    image: "/projets/la-ligne.webp",
    lien: "",
  },
  {
    id: "maison-corail",
    nom: "Maison Corail",
    nature: "concept",
    metier: "Maison d'hôtes à Tadjourah (établissement inventé)",
    resume:
      "Projet concept d'hébergement : le visiteur choisit sa chambre, ses dates et l'excursion requins-baleines, et voit le prix du séjour avant de demander sur WhatsApp.",
    points: ["Calcul du séjour en direct", "Saison des requins-baleines selon la date", "Programme de trois jours", "Questions fréquentes"],
    image: "/projets/maison-corail.webp",
    lien: "",
  },
];
