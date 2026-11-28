/*
  THE PORTFOLIO IN ENGLISH
  Same names and same shapes as data.ts (French). Only the words change:
  prices, links, images and numbers are taken from data.ts so they never drift apart.
  To change a text: change it in both files.
*/
import * as fr from "./data";

export const moi = {
  ...fr.moi,
  sousTitre: ["Electrical and energy engineering student.", "I build websites and web apps."],
};

export const intro = fr.intro;

export const sections = [
  { id: "competences", numero: "02", titre: "What I can do, on the fingers of one hand", court: "Skills" },
  { id: "projets", numero: "03", titre: "Five websites, five trades", court: "Projects" },
  { id: "services", numero: "04", titre: "What I do for a business", court: "Services" },
  { id: "process", numero: "05", titre: "From the first chat to a live website", court: "Steps" },
  { id: "offres", numero: "06", titre: "What it costs", court: "Pricing" },
  { id: "parcours", numero: "07", titre: "Where I come from", court: "Background" },
  { id: "contact", numero: "08", titre: "Let's talk about your business", court: "Contact" },
];

export const menu = [{ id: "accueil", numero: "01", label: "Home" }, ...sections.map((s) => ({ id: s.id, numero: s.numero, label: s.court }))];

export const competences = [
  {
    nom: "HTML & CSS",
    detail: "Pages built for phones first, usable with a keyboard, and light (WebP images).",
    preuve: "The 5 websites in the Projects section",
  },
  {
    nom: "JavaScript & TypeScript",
    detail: "The logic a business relies on: cart totals, free time slots, the price of a stay, open or closed.",
    preuve: "Logic checked by automated tests",
  },
  {
    nom: "React",
    detail: "Interfaces made of components, animated with Motion, built with Vite.",
    preuve: "This portfolio and the ordering pages",
  },
  {
    nom: "3D in the browser",
    detail: "Three.js: the sea of clouds, the particles and this golden hand. Still learning.",
    preuve: "The scene of this portfolio",
  },
  {
    nom: "Electrical & energy engineering",
    detail: "My degree. An energy meter and a solar panel monitor on ESP32.",
    preuve: "Code written and tested in simulation, not yet on real hardware",
  },
];

/** The projects: same ids, images and links as data.ts, English text. */
const textesProjets: Record<string, Pick<fr.Projet, "metier" | "resume" | "points">> = {
  hanscake: {
    metier: "Bakery and café, two shops in Djibouti",
    resume:
      "A mock-up for a real bakery: custom fondant cakes are ordered on WhatsApp, following the shop's own rules (8 servings minimum, order the day before).",
    points: ["3D arc of their own cakes", "Servings calculator", "Shops open or closed, on Djibouti time", "WhatsApp message ready to send"],
  },
  "diva-salon": {
    metier: "Women-only beauty salon, Bawadi Mall",
    resume:
      "A mock-up for a beauty salon: the client picks a service or a style from the gallery, then asks for an appointment on WhatsApp.",
    points: ["Henna pattern drawn on opening", "Book with one tap", "“I want this style” from the gallery", "Morning, afternoon or evening"],
  },
  "allo-pizza": {
    metier: "Pizzeria with delivery, Djibouti City",
    resume:
      "An online ordering mock-up: the customer fills a cart, gives their neighbourhood, and the order is sent fully written on WhatsApp. Sample menu and prices, to be replaced by the real ones.",
    points: ["Cart with animated total", "Photo flies to the cart", "Neighbourhood and landmark for the driver", "Opening hours on Djibouti time"],
  },
  "la-ligne": {
    metier: "Barber shop (made-up business)",
    resume: "A concept booking project: the client picks services, a barber and a free slot. Total price and duration update live.",
    points: ["Three-step booking", "Free slots by time and barber", "Friday afternoon only", "Summary sent on WhatsApp"],
  },
  "maison-corail": {
    metier: "Guest house in Tadjourah (made-up business)",
    resume:
      "A concept hospitality project: the visitor picks a room, dates and the whale-shark trip, and sees the price of the stay before asking on WhatsApp.",
    points: ["Live price of the stay", "Whale-shark season from the date", "Three-day programme", "Frequently asked questions"],
  },
};

export const projets: fr.Projet[] = fr.projets.map((p) => ({ ...p, ...textesProjets[p.id] }));

export const details: Record<string, fr.DetailProjet> = {
  hanscake: {
    ...fr.details.hanscake,
    chiffre: { valeur: "2", libelle: "shops in Djibouti, rue de Rome and Cité Saoudi" },
    fonctionnalites: [
      { titre: "3D arc of cakes", detail: "Their real cakes, as cards that turn as you scroll." },
      { titre: "Servings calculator", detail: "Number of servings from the number of guests, with the 8-serving minimum." },
      { titre: "Open or closed", detail: "The status of both shops, computed on Djibouti time." },
      { titre: "WhatsApp order", detail: "The message is ready to send, with a preview before sending." },
    ],
    verifie: ["Ordering rules taken from a real WhatsApp conversation with the shop", "Website live on Cloudflare"],
  },
  "diva-salon": {
    ...fr.details["diva-salon"],
    chiffre: { valeur: "1,500", libelle: "Instagram followers, roughly: the audience the site is for" },
    fonctionnalites: [
      { titre: "Henna pattern", detail: "The only animated moment: a pattern that draws itself on opening." },
      { titre: "One-tap booking", detail: "Each service is added to the appointment request." },
      { titre: "“I want this style”", detail: "From the gallery, the client sends the look she likes." },
      { titre: "Time of day", detail: "Morning, afternoon or evening, confirmed by the salon." },
    ],
    verifie: ["Women only, at Bawadi Mall (the salon's Instagram and Facebook)", "No prices shown until they are confirmed"],
  },
  "allo-pizza": {
    ...fr.details["allo-pizza"],
    chiffre: { valeur: "16", libelle: "automated tests on the cart, the message and the opening hours" },
    fonctionnalites: [
      { titre: "Cart", detail: "Quantities, animated total, the photo flies to the cart." },
      { titre: "Delivery", detail: "First name, neighbourhood and a landmark for the driver." },
      { titre: "WhatsApp order", detail: "The restaurant gets a complete order, ready to confirm." },
      { titre: "Opening hours", detail: "“Open until 11 pm” or “We open at 4 pm”, on Djibouti time." },
    ],
    verifie: ["The only verified fact about Allo Pizza: they deliver", "Menu and prices shown as examples"],
  },
  "la-ligne": {
    ...fr.details["la-ligne"],
    chiffre: { valeur: "17", libelle: "automated tests, including Friday afternoon slots" },
    fonctionnalites: [
      { titre: "Services", detail: "One or more, with live total and duration." },
      { titre: "Barber", detail: "A specific barber, or the first one available." },
      { titre: "Time slots", detail: "Every 20 minutes, based on the duration and the current time." },
      { titre: "Summary", detail: "Sent on WhatsApp with one tap." },
    ],
    verifie: ["Concept project: the barber shop does not exist, and the site says so"],
  },
  "maison-corail": {
    ...fr.details["maison-corail"],
    chiffre: { valeur: "7", libelle: "automated tests on the price of a stay and the season" },
    fonctionnalites: [
      { titre: "Price of the stay", detail: "Room, nights, guests and trip: the price updates live." },
      { titre: "Whale-shark season", detail: "Shown from today's date (November to February)." },
      { titre: "Programme", detail: "Three days in Tadjourah, every activity is optional." },
      { titre: "FAQ", detail: "Getting there, what the price includes, paying on site." },
    ],
    verifie: ["Concept project: the guest house does not exist, and the site says so"],
  },
};

export const services = [
  {
    titre: "A website built for phones",
    detail: "Your products, your prices, your opening hours with “open” or “closed” in your local time, and a button to message you, call you or find you.",
    exemple: "hanscake",
  },
  {
    titre: "Orders and bookings on WhatsApp",
    detail: "The customer chooses, the website writes the message. You receive a complete request: what, how many, when, where.",
    exemple: "allo-pizza",
  },
  {
    titre: "Your Google Maps listing",
    detail: "Created or updated, with your photos and opening hours, so people find you when they look for you.",
    exemple: "",
  },
  {
    titre: "Monthly updates",
    detail: "New products, new prices, busy seasons: I keep the website up to date for you.",
    exemple: "",
  },
];

export const etapes = [
  { titre: "We talk on WhatsApp", detail: "You tell me what you sell and to whom. I suggest a plan." },
  { titre: "You send me the content", detail: "Your photos, your products or services with prices, your opening hours, your address, your logo if you have one." },
  { titre: "I build the website", detail: "7, 10 or 14 days depending on the plan, once I have your photos and information." },
  { titre: "You approve before paying the balance", detail: "You try the website on your phone. The remaining 50% is paid when it goes live." },
  { titre: "It goes live, in your name", detail: "The domain name is yours. If you stop the subscription, you keep everything." },
];

const textesFormules = [
  {
    pourQui: "Be found on Google and reached in one tap",
    delai: "7 days",
    inclus: ["One-page website, built for phones", "Up to 10 products or services", "WhatsApp, call, Google Maps directions", "Open / closed in your local time", "Google Maps listing and domain name"],
  },
  {
    pourQui: "Receive requests that are already complete",
    delai: "10 days",
    inclus: ["Everything in Essential, up to 30 products", "Order or booking prepared on WhatsApp", "“I want this one” gallery", "Answers to frequent questions"],
  },
  {
    pourQui: "A brand people remember",
    delai: "14 days",
    inclus: ["Everything in Orders, unlimited products", "An opening animation made for you", "A photo shoot on site", "Website in French and English"],
  },
];
const nomsFormules = ["Essential", "Orders", "Signature"];

export const offres = {
  ...fr.offres,
  creation: fr.offres.creation.map((o, i) => ({ ...o, nom: nomsFormules[i], ...textesFormules[i] })),
  conditionLancement: "Launch prices for my first 3 clients, in exchange for a review.",
  paiement: "Paid in two parts: 50% at the start, 50% when the website goes live, after you approve it.",
  abonnements: [
    { nom: "Easy", prix: 2500, detail: "Hosting and domain renewed, 1 change per month" },
    { nom: "Follow-up", prix: 5000, detail: "4 changes, busy seasons, Google listing, monthly report" },
    { nom: "Growth", prix: 15000, detail: "8 changes and 8 Instagram posts per month" },
  ],
  options: [
    { nom: "Photo shoot", prix: 8000 },
    { nom: "Extra change", prix: 1000 },
  ],
};

export const devises = fr.devises;
export const tauxEuroMisAJour = "November 2026";

export const parcours = [
  { quand: "High school", titre: "Baccalauréat", lieu: "LAFA high school, Djibouti", detail: "" },
  {
    quand: "2024 – 2026",
    titre: "Two years completed",
    lieu: "University of Djibouti, engineering school",
    detail: "Electrical and energy engineering.",
  },
  {
    quand: "For 2 years",
    titre: "Web design, self-taught",
    lieu: "Online courses and projects",
    detail: "HTML, CSS, JavaScript, then React and TypeScript. The websites in the Projects section are the result.",
  },
  {
    quand: "2026 – 2027",
    titre: "Third year, for the bachelor's degree",
    lieu: "University of Djibouti, engineering school",
    detail: "Bachelor's in electrical and energy engineering: the final year.",
    maintenant: true,
  },
  { quand: "April – May 2027", titre: "First internship", lieu: "Coming up", detail: "", avenir: true },
];

export const ui: typeof fr.ui = {
  titrePage: "Hamdi · Portfolio",
  h1: "Hamdi, portfolio",
  retourHaut: "Hamdi, back to top",
  sectionsAria: "Sections",
  langueAria: "Website language",
  natureConcept: "Concept project: the business is made up",
  natureVrai: "Mock-up for a real business",
  altCapture: (nom) => `Home page of the ${nom} website`,
  voirProjet: "See the project",
  siteEnLigne: "Live website",
  tousLesProjets: "All projects",
  exemple: "Example:",
  conseillee: "The one I recommend for shops",
  prixNormal: "regular price",
  pret: (delai) => `Ready ${delai} after I receive your photos`,
  abonnement: "Monthly subscription",
  engagement: "3-month commitment, then cancel anytime.",
  enOption: "Add-ons",
  noteTaux: (date, prenom) =>
    `Prices are set in Djibouti francs (FDJ). Dollar: official rate (1 $ = 177.721 FDJ). Euro: indicative rate from ${date}. One person to talk to: ${prenom}, on WhatsApp.`,
  deviseAria: "Price currency",
  enCours: "now",
  contactPhrase: "Do you run a shop or a business? Tell me what you sell: I reply within the day, with the plan that fits you.",
  contactMessage: "Hello Hamdi, I saw your portfolio. I run a business and I would like a website: ",
  contactBouton: "Message me on WhatsApp",
  contactAppeler: "or call",
  contactEcrire: "or email",
  faitMain: (ville, annee) => `Handmade in ${ville}, ${annee}.`,
  retourEnHaut: "Back to top",
  email: "Email",
  projet: {
    apercu: "Overview",
    fonctionnalites: "Features",
    stack: "Tech stack",
    verifie: "What is verified",
    code: "Source code",
    demo: "Demo",
    natureConcept: "Concept project",
    natureVrai: "Real business",
    titre: (nom) => `${nom} · A project by Hamdi`,
    introuvable: "This project does not exist.",
    introuvableTitre: "Project not found",
    retourPortfolio: "Back to the portfolio",
    themeClair: "Light theme",
    themeSombre: "Dark theme",
    changerTheme: "Switch theme",
    codePublic: "The code is public, in this folder of my GitHub repository:",
    voirCode: "See the code on GitHub",
    ouvrirSite: "Open the live website",
    pasEnLigne: "Not online yet. The website runs locally with npm run dev, in this folder:",
    sectionsAria: "Project sections",
    navAria: (nom) => `${nom} project navigation`,
    replier: "Collapse the sidebar",
    deplier: "Expand the sidebar",
  },
};
