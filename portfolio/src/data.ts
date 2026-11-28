/*
  TOUT LE CONTENU DU PORTFOLIO
  Pour changer un texte, un lien ou une section : c'est ici, jamais dans les composants.
*/

export const moi = {
  prenom: "Hamdi",
  /** Lettre du logo en haut à gauche (« H. »). */
  initiale: "H",
  /** Le sous-titre de l'accueil : une ligne par élément. Pas de ville : Hamdi vise aussi l'international (Upwork, Fiverr). */
  sousTitre: ["Étudiant en ingénierie électrique et énergétique.", "Je crée des sites et applications web."],
  ville: "Djibouti",
  annee: 2026,
  /** Numéro WhatsApp professionnel (le même que celui des démos), sans « + » ni espaces. */
  whatsapp: "25377583719",
  /** Le même numéro, lisible. */
  whatsappLisible: "+253 77 58 37 19",
  github: "https://github.com/hamdiahmedmoussa",
  /** E-mail affiché sur le site (accord de Hamdi le 28/11/2026). */
  email: "hamdiahmedmoussa@gmail.com",
};

/** Les deux mots de l'intro : le premier se forme, puis se transforme en second. */
export const intro = {
  mot1: "PORTFOLIO",
  mot2: "HAMDI",
};

/**
 * Les sections, dans l'ordre. `numero` s'affiche dans la barre incurvée ; `titre` est le grand titre
 * de la section, écrit comme une phrase (pas de « Les offres » : on dit ce qu'il y a dedans).
 */
export const sections = [
  { id: "competences", numero: "02", titre: "Ce que je sais faire, sur les doigts d'une main", court: "Compétences" },
  { id: "projets", numero: "03", titre: "Cinq sites, cinq métiers", court: "Projets" },
  { id: "services", numero: "04", titre: "Ce que je fais pour un commerce", court: "Services" },
  { id: "process", numero: "05", titre: "De la première discussion au site en ligne", court: "Étapes" },
  { id: "offres", numero: "06", titre: "Combien ça coûte", court: "Prix" },
  { id: "parcours", numero: "07", titre: "D'où je viens", court: "Parcours" },
  { id: "contact", numero: "08", titre: "Parlons de votre commerce", court: "Contact" },
];

/** La barre incurvée (bord droit) : l'accueil, puis chaque section. */
export const menu = [{ id: "accueil", numero: "01", label: "Accueil" }, ...sections.map((s) => ({ id: s.id, numero: s.numero, label: s.court }))];

/**
 * LA MAIN QUI COMPTE (section « La boîte à outils »)
 * En défilant, la main lève un doigt de plus pour chaque compétence (1 à 5).
 * `preuve` : où le visiteur peut le vérifier. Rien d'inventé : si ce n'est pas encore testé, on le dit.
 */
export const competences = [
  {
    nom: "HTML & CSS",
    detail: "Des pages pensées pour le téléphone d'abord, lisibles au clavier, légères (images en WebP).",
    preuve: "Les 5 sites de la section Projets",
  },
  {
    nom: "JavaScript & TypeScript",
    detail: "Les calculs qui comptent pour un commerce : total du panier, créneaux libres, prix d'un séjour, ouvert ou fermé.",
    preuve: "Calculs vérifiés par des tests automatiques",
  },
  {
    nom: "React",
    detail: "Des interfaces en composants, animées avec Motion, construites avec Vite.",
    preuve: "Ce portfolio et les pages de commande",
  },
  {
    nom: "3D dans le navigateur",
    detail: "Three.js : la mer de nuages, les particules et cette main en or. En apprentissage.",
    preuve: "La scène de ce portfolio",
  },
  {
    nom: "Électricité & énergie",
    detail: "Ma formation : ingénierie électrique et énergétique. Compteur d'énergie et suivi de panneau solaire sur ESP32.",
    preuve: "Code écrit et testé en simulation, pas encore sur du vrai matériel",
  },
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
    lien: "https://web-development.hamdiahmedmoussa.workers.dev",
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

/**
 * PAGES DÉTAILLÉES DES PROJETS (/projets/:id)
 * `barre` : true = page avec la barre latérale incurvée, false = page simple plein écran.
 * `chiffre` : UNIQUEMENT un fait vrai et vérifiable (pas de « 2.4x » inventé).
 */
export interface DetailProjet {
  barre: boolean;
  dossier: string;
  chiffre: { valeur: string; libelle: string };
  fonctionnalites: { titre: string; detail: string }[];
  stack: string[];
  verifie: string[];
}

export const details: Record<string, DetailProjet> = {
  hanscake: {
    barre: false,
    dossier: "hanscake",
    chiffre: { valeur: "2", libelle: "boutiques à Djibouti, rue de Rome et Cité Saoudi" },
    fonctionnalites: [
      { titre: "Arc 3D des gâteaux", detail: "Leurs vrais gâteaux, en cartes qui tournent au défilement." },
      { titre: "Calculateur de parts", detail: "Le nombre de parts selon les invités, avec le minimum de 8 parts." },
      { titre: "Ouvert ou fermé", detail: "L'état des deux boutiques, calculé à l'heure de Djibouti." },
      { titre: "Commande WhatsApp", detail: "Le message est prêt à envoyer, avec un aperçu avant l'envoi." },
    ],
    stack: ["React", "Vite", "TypeScript", "Motion", "CSS simple", "Cloudflare Workers"],
    verifie: ["Règles de commande tirées d'une vraie conversation WhatsApp avec la boutique", "Site en ligne sur Cloudflare"],
  },
  "diva-salon": {
    barre: true,
    dossier: "diva-salon",
    chiffre: { valeur: "1 500", libelle: "abonnées Instagram environ, la clientèle visée par le site" },
    fonctionnalites: [
      { titre: "Motif de henné", detail: "Le seul moment animé : un motif qui se dessine à l'ouverture." },
      { titre: "Réservation d'un toucher", detail: "Chaque prestation s'ajoute à la demande de rendez-vous." },
      { titre: "« Je veux ce style »", detail: "Depuis la galerie, la cliente envoie le modèle qu'elle aime." },
      { titre: "Moment de la journée", detail: "Matin, après-midi ou fin de journée, confirmé par le salon." },
    ],
    stack: ["React", "Vite", "TypeScript", "Motion", "CSS simple", "Vitest"],
    verifie: ["Réservé aux femmes, au Bawadi Mall (Instagram et Facebook du salon)", "Aucun prix affiché tant qu'il n'est pas confirmé"],
  },
  "allo-pizza": {
    barre: true,
    dossier: "allo-pizza",
    chiffre: { valeur: "16", libelle: "tests automatiques sur le panier, le message et les horaires" },
    fonctionnalites: [
      { titre: "Panier", detail: "Quantités, total animé, photo qui rejoint le panier à l'ajout." },
      { titre: "Livraison", detail: "Prénom, quartier et repère pour le livreur." },
      { titre: "Commande WhatsApp", detail: "Le restaurant reçoit une commande complète, prête à confirmer." },
      { titre: "Horaires", detail: "« Ouvert jusqu'à 23 h » ou « Nous ouvrons à 16 h », à l'heure de Djibouti." },
    ],
    stack: ["React", "Vite", "TypeScript", "Motion", "NumberFlow", "Vitest"],
    verifie: ["Seul fait vérifié sur Allo Pizza : la livraison", "Carte et prix affichés comme exemples"],
  },
  "la-ligne": {
    barre: true,
    dossier: "la-ligne",
    chiffre: { valeur: "17", libelle: "tests automatiques, dont les créneaux du vendredi après-midi" },
    fonctionnalites: [
      { titre: "Prestations", detail: "Une ou plusieurs, avec le total et la durée en direct." },
      { titre: "Barbier", detail: "Un barbier précis, ou le premier disponible." },
      { titre: "Créneaux", detail: "Toutes les 20 minutes, en tenant compte de la durée et de l'heure actuelle." },
      { titre: "Récapitulatif", detail: "Envoyé sur WhatsApp en un toucher." },
    ],
    stack: ["React", "Vite", "TypeScript", "Motion", "NumberFlow", "Vitest"],
    verifie: ["Projet concept : le salon n'existe pas, c'est écrit sur le site"],
  },
  "maison-corail": {
    barre: true,
    dossier: "maison-corail",
    chiffre: { valeur: "7", libelle: "tests automatiques sur le prix du séjour et la saison" },
    fonctionnalites: [
      { titre: "Calcul du séjour", detail: "Chambre, nuits, voyageurs et excursion : le prix change en direct." },
      { titre: "Saison des requins-baleines", detail: "Affichée selon la date du jour (novembre à février)." },
      { titre: "Programme", detail: "Trois jours à Tadjourah, chaque activité est facultative." },
      { titre: "Questions fréquentes", detail: "Accès, ce que comprend le prix, paiement sur place." },
    ],
    stack: ["React", "Vite", "TypeScript", "Motion", "NumberFlow", "Vitest"],
    verifie: ["Projet concept : la maison d'hôtes n'existe pas, c'est écrit sur le site"],
  },
};

/**
 * LES OFFRES (section « Offres »), recopiées de `offre/offre.md` : si un prix change là-bas, le changer ici aussi.
 * Les prix sont en francs de Djibouti (FDJ). Le visiteur peut les voir en euros ou en dollars (voir `devises`).
 */
export const offres = {
  creation: [
    {
      nom: "Essentiel",
      pourQui: "Être trouvé sur Google et joint en un clic",
      prix: 35000,
      prixNormal: 50000,
      delai: "7 jours",
      inclus: ["Site sur une page, pensé téléphone", "Jusqu'à 10 produits ou prestations", "WhatsApp, appel, itinéraire Google Maps", "Ouvert / fermé à votre heure locale", "Fiche Google Maps et nom de domaine"],
      enAvant: false,
    },
    {
      nom: "Commandes",
      pourQui: "Recevoir des demandes déjà complètes",
      prix: 60000,
      prixNormal: 80000,
      delai: "10 jours",
      inclus: ["Tout Essentiel, jusqu'à 30 produits", "Commande ou rendez-vous préparé sur WhatsApp", "Galerie « Je veux celui-ci »", "Réponses aux questions fréquentes"],
      enAvant: true,
    },
    {
      nom: "Signature",
      pourQui: "Une marque qui marque les esprits",
      prix: 100000,
      prixNormal: 130000,
      delai: "14 jours",
      inclus: ["Tout Commandes, produits sans limite", "Une animation d'ouverture faite pour vous", "Une séance photo sur place", "Site en français et en anglais"],
      enAvant: false,
    },
  ],
  /** Prix de lancement : pour les 3 premiers clients, en échange d'un avis et de l'accord de montrer le site. */
  conditionLancement: "Prix de lancement pour mes 3 premiers clients, en échange d'un avis.",
  paiement: "Paiement en deux fois : 50 % au lancement, 50 % à la mise en ligne, après votre validation.",
  abonnements: [
    { nom: "Tranquille", prix: 2500, detail: "Hébergement et domaine renouvelés, 1 modification par mois" },
    { nom: "Suivi", prix: 5000, detail: "4 modifications, périodes fortes, fiche Google, bilan du mois" },
    { nom: "Croissance", prix: 15000, detail: "8 modifications et 8 publications Instagram par mois" },
  ],
  options: [
    { nom: "Séance photo", prix: 8000 },
    { nom: "Modification en plus", prix: 1000 },
  ],
};

/**
 * LES DEVISES DU SÉLECTEUR
 * `parFdj` : combien de FDJ pour 1 unité de la devise.
 * - Dollar : taux fixe officiel (le franc de Djibouti est rattaché au dollar), 177,721 FDJ.
 * - Euro : taux INDICATIF, il bouge chaque jour. À mettre à jour de temps en temps (date ci-dessous).
 */
export const devises = [
  { code: "FDJ", symbole: "FDJ", parFdj: 1 },
  { code: "EUR", symbole: "€", parFdj: 206 },
  { code: "USD", symbole: "$", parFdj: 177.721 },
] as const;
export const tauxEuroMisAJour: string = "novembre 2026";

/**
 * CE QUE JE FAIS (section « Services »)
 * `exemple` : l'id d'un projet qui le montre (lien vers sa page), pour que chaque promesse ait une preuve.
 */
export const services = [
  {
    titre: "Un site pensé pour le téléphone",
    detail: "Vos produits, vos prix, vos horaires avec « ouvert » ou « fermé » à votre heure locale, et un bouton pour vous écrire, vous appeler ou venir.",
    exemple: "hanscake",
  },
  {
    titre: "Les commandes et rendez-vous sur WhatsApp",
    detail: "Le client choisit, le site prépare le message. Vous recevez une demande complète : quoi, combien, quand, où.",
    exemple: "allo-pizza",
  },
  {
    titre: "Votre fiche Google Maps",
    detail: "Créée ou remise à jour, avec vos photos et vos horaires, pour que l'on vous trouve quand on vous cherche.",
    exemple: "",
  },
  {
    titre: "Le suivi chaque mois",
    detail: "Nouveaux produits, nouveaux prix, périodes fortes (Ramadan, Aïd, fin d'année) : je mets le site à jour pour vous.",
    exemple: "",
  },
];

/** COMMENT ÇA SE PASSE (section « Process ») : les étapes, de la première discussion au suivi. */
export const etapes = [
  { titre: "On en parle sur WhatsApp", detail: "Vous me dites ce que vous vendez et à qui. Je vous conseille une formule." },
  { titre: "Vous m'envoyez le contenu", detail: "Vos photos, vos produits ou prestations avec leurs prix, vos horaires, votre adresse, votre logo si vous en avez un." },
  { titre: "Je construis le site", detail: "7, 10 ou 14 jours selon la formule, après réception de vos photos et informations." },
  { titre: "Vous validez avant de payer le solde", detail: "Vous testez le site sur votre téléphone. Le solde de 50 % se paie à la mise en ligne." },
  { titre: "Mise en ligne, à votre nom", detail: "Le nom de domaine est à votre nom. Si vous arrêtez l'abonnement, vous gardez tout." },
];

/**
 * LE PARCOURS (dit par Hamdi le 28/11/2026). Ne rien ajouter qui ne soit pas vrai.
 * `maintenant` : l'étape en cours (marquée en or). `avenir` : prévu, pas encore fait.
 */
export const parcours = [
  { quand: "Lycée", titre: "Baccalauréat", lieu: "Lycée LAFA, Djibouti", detail: "" },
  {
    quand: "2024 – 2026",
    titre: "Deux années validées",
    lieu: "Université de Djibouti, école d'ingénieurs",
    detail: "Ingénierie électrique et énergétique.",
  },
  {
    quand: "Depuis 2 ans",
    titre: "Conception de sites, en autodidacte",
    lieu: "Formations en ligne et projets",
    detail: "HTML, CSS, JavaScript, puis React et TypeScript. Les sites de la section Projets en sont le résultat.",
  },
  {
    quand: "2026 – 2027",
    titre: "Troisième année, pour la licence",
    lieu: "Université de Djibouti, école d'ingénieurs",
    detail: "Licence en ingénierie électrique et énergétique : la dernière année avant le bac+3.",
    maintenant: true,
  },
  { quand: "Avril – mai 2027", titre: "Premier stage", lieu: "À venir", detail: "", avenir: true },
];

/**
 * LES PETITS TEXTES DE L'INTERFACE (boutons, étiquettes, textes pour lecteurs d'écran).
 * La version anglaise est dans data.en.ts, avec exactement les mêmes clés.
 */
export const ui = {
  titrePage: "Hamdi · Portfolio",
  h1: "Hamdi, portfolio",
  retourHaut: "Hamdi, retour en haut",
  sectionsAria: "Sections",
  langueAria: "Langue du site",
  // Projets
  natureConcept: "Projet concept : le commerce est inventé",
  natureVrai: "Maquette pour un vrai commerce",
  altCapture: (nom: string) => `Page d'accueil du site ${nom}`,
  voirProjet: "Voir le projet",
  siteEnLigne: "Site en ligne",
  tousLesProjets: "Tous les projets",
  exemple: "Exemple :",
  // Prix
  conseillee: "Celle que je conseille aux commerces",
  prixNormal: "prix normal",
  pret: (delai: string) => `Prêt en ${delai} après réception de vos photos`,
  abonnement: "Abonnement mensuel",
  engagement: "Engagement de 3 mois, puis sans engagement.",
  enOption: "En option",
  noteTaux: (date: string, prenom: string) =>
    `Prix fixés en FDJ. Dollar : taux officiel (1 $ = 177,721 FDJ). Euro : taux indicatif de ${date}. Une seule personne à contacter : ${prenom}, sur WhatsApp.`,
  deviseAria: "Devise des prix",
  // Parcours
  enCours: "en cours",
  // Contact
  contactPhrase:
    "Vous avez un commerce ou une activité ? Dites-moi ce que vous vendez : je vous réponds dans la journée, avec la formule qui vous convient.",
  contactMessage: "Bonjour Hamdi, j'ai vu votre portfolio. J'ai une activité et je voudrais un site : ",
  contactBouton: "Écrire sur WhatsApp",
  contactAppeler: "ou appeler le",
  contactEcrire: "ou écrire à",
  // Pied de page
  faitMain: (ville: string, annee: number) => `Fait à la main, à ${ville}, en ${annee}.`,
  retourEnHaut: "Retour en haut",
  email: "E-mail",
  // Pages projets
  projet: {
    apercu: "Aperçu",
    fonctionnalites: "Fonctionnalités",
    stack: "Stack technique",
    verifie: "Ce qui est vérifié",
    code: "Code source",
    demo: "Démo",
    natureConcept: "Projet concept",
    natureVrai: "Vrai commerce",
    titre: (nom: string) => `${nom} · Projet de Hamdi`,
    introuvable: "Ce projet n’existe pas.",
    introuvableTitre: "Projet introuvable",
    retourPortfolio: "Retour au portfolio",
    themeClair: "Thème clair",
    themeSombre: "Thème sombre",
    changerTheme: "Changer de thème",
    codePublic: "Le code est public, dans ce dossier de mon dépôt GitHub :",
    voirCode: "Voir le code sur GitHub",
    ouvrirSite: "Ouvrir le site en ligne",
    pasEnLigne: "Pas encore en ligne. Le site tourne en local avec npm run dev, dans ce dossier :",
    sectionsAria: "Sections du projet",
    navAria: (nom: string) => `Navigation du projet ${nom}`,
    replier: "Replier la barre",
    deplier: "Déplier la barre",
  },
};
