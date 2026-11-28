# Notes du projet (à lire au début de chaque session)

## Qui et pourquoi

- Hamdi, étudiant à Djibouti, développeur web débutant (HTML, CSS, JS, React, TypeScript avec Vite).
  Travaille en **français**. Veut **comprendre le code** : expliquer simplement chaque choix.
- Objectif : décrocher des missions web payées auprès de commerces de Djibouti, puis en freelance
  (Upwork, Fiverr, Malt). Modèle visé : site + fiche Google + **abonnement mensuel** (revenus récurrents).
- Les démos envoient les commandes au numéro professionnel de Hamdi (voir `config.ts` de chaque projet).
- Branche de travail : `claude/bonsoir-dfiqdz` (ne pas toucher `main`). Un commit par étape, puis push.
- Mention de co-auteur dans les commits : Hamdi la garde (il a changé d'avis le 16/11/2026), ne pas réécrire l'historique.
- Sur son PC (Windows, Git Bash / VS Code) : `git pull`, puis `npm install`, puis `npm run dev`.

## Apprentissage (`cours/`)

- Hamdi veut comprendre chaque projet en détail, puis le **reconstruire seul** dans `entrainement/` (ignoré par Git).
- Ordre : Diva Salon (cours 1 écrit) → Han'sCake → drone → bras → portfolio, puis Python (détecteur, labo Modbus).
- Format d'un cours : conception, notions React avec renvoi aux fichiers, tableau d'étapes de reconstruction,
  questions avec réponses repliées, variante personnelle.

## Règles de style décidées avec Hamdi

- **Pas de design générique « fait par une IA »** : pas de slogans vides, pas d'emojis décoratifs,
  pas de pastilles partout, pas d'animations partout (un seul moment fort par page).
- Textes concrets, tirés des **vrais faits** du commerce. Une seule voix : « **nous** ».
- Jamais de faux avis, de produits inventés présentés comme réels, ni de liens morts.
- Pensé téléphone d'abord, accessible (clavier, contrastes, `prefers-reduced-motion`), léger (WebP).
- CSS simple (pas Tailwind), Motion (`motion/react`) pour les animations.

## Projet 1 : `hanscake/` (pâtisserie Han'sCake) · le plus avancé

Faits vérifiés :
- Pâtisserie & Café, **deux boutiques** : rue de Rome et Cité Saoudi (inaugurée le 15 mai 2022).
- Instagram : @hanscake.cafeteria. Téléphone boutique : +253 77 52 52 93.
- Vrai métier : **gâteaux personnalisés en pâte à sucre** (héros d'enfants, prénom, âge),
  mariages à étages, 40e jour, diplômes, douceurs de l'Aïd.
- Règles (conversation WhatsApp réelle) : 8 parts minimum à 3 500 FDJ, commande la veille,
  paiement CAC + capture d'écran, carton fourni, pas de bougies chiffres, pas de fondant au chocolat.
- Le gâteau « chocolat perles dorées » (photo « Diwali ») est **à eux** : seul prix vérifié (8 parts, 3 500 FDJ).
- **Ne jamais publier leur numéro CAC.**

Le site :
- Deux versions : **Rétro** par défaut (arc 3D de leurs gâteaux), **Cinéma** avec `?version=cinema`
  (film, qui n'est PAS tourné chez eux).
- Sections : galerie par occasion (« Je veux celui-ci »), « Dans notre frigo aujourd'hui »,
  calculateur de parts, vitrine en ardoise, boîte de trois, « Bon à savoir », boutiques (ouvert/fermé,
  Google Maps), contacts avec icônes, bulle « Un gâteau pour quand ? », aperçu du message WhatsApp.
- Photos recadrées depuis leur Instagram (accord à demander avant mise en ligne publique).
- `config.whatsappCommandes` = numéro de Hamdi pendant la démo ; remettre `25377525293` pour le vrai site.
- À confirmer avec eux : noms et prix des gâteaux, horaires, adresse Cité Saoudi, liens Facebook/TikTok, logo.

En ligne : https://web-development.hamdiahmedmoussa.workers.dev (Cloudflare Workers, construit depuis `main`,
dossier `hanscake`). Pour publier : fusionner la branche de travail dans `main`.

Prospection : Han'sCake n'a pas acheté, mais **a accepté que Hamdi montre le site comme exemple** (portfolio, prospection) : c'est aussi une publicité pour eux.

## Projet 2 : `diva-salon/` (salon de beauté)

- Faits vérifiés : **réservé aux femmes**, au **Bawadi Mall**, Instagram @divasalondjibouti (~1 500 abonnés), Facebook « Diva Salon ».
- Identité : prune, henné, or ; titres Gloock ; motif de henné qui se dessine à l'ouverture.
- Sections : prestations à réserver d'un toucher, réalisations par thème (« Je veux ce style »),
  demande de rendez-vous (jour + matin / après-midi / fin de journée), aperçu WhatsApp, bon à savoir, salon.
- Manque : **photos** (Hamdi doit envoyer des captures de leur Instagram), liste exacte des prestations,
  horaires, téléphone. Aucun prix affiché volontairement.

## Projet 3 : `portfolio/` (portfolio de Hamdi)

- Scène 3D (Three.js via @react-three/fiber) : étoiles, mer de nuages, poussière, caméra pilotée par le défilement (Lenis).
- Intro : « PORTFOLIO » en particules dorées → « HAMDI ». Noir chaud + or vif (dégradé or → ambre) ; une seule police, Manrope (titres 800, petites indications 600). Plus de police mono (zéro barré, capitales espacées = « fait par IA » selon Hamdi), plus de numéros « (07) » ni de mot en or dans les titres : titres = phrases.
- Main en or (`src/scene/main/`, modèle WebXR MIT, squelette « à plat » → cinématique faite à la main) : monte des nuages, index levé, rayons au bout du doigt.
- Logo : plus de « H. ». Quand on quitte l'accueil, les particules de HAMDI volent en haut à gauche et forment le logo (uLogo dans MotEnParticules.tsx) ; une fois posé, LogoParticules.tsx (canvas 2D dans l'en-tête) prend le relais au premier plan, avec un fondu sombre en haut de l'écran.
- Bilingue FR / EN : textes FR dans `src/data.ts`, EN dans `src/data.en.ts` (mêmes noms, mêmes formes ; prix, liens, images repris de data.ts). Petits textes d'interface dans `ui`. Contexte `src/langue.tsx` (useContenu), bouton en haut à droite. Langue du navigateur au départ ; en anglais, prix en dollars par défaut. Changer un texte = changer les deux fichiers.
- Accueil : pas de ville dans le sous-titre (Hamdi vise aussi Upwork et Fiverr), deux lignes.
- Menu : plus de barre en haut ; barre incurvée en verre sur le bord droit (`interface/Rail.tsx`, en bas sur téléphone).
- Étape 2 faite : section « boîte à outils » (500vh, sticky), la main vient devant la caméra et compte 1 à 5 (`competences` dans data.ts, `poseDuCompte` dans poses.ts).
- Étape 3 faite : section Projets « collée » (un écran par projet), la main ouverte en plateau présente la carte (capture + vrai chiffre de `details`).
- Offres faites (`offres` et `devises` dans data.ts, recopiés de offre/offre.md) : sélecteur FDJ / € / $ avec particules ; dollar au taux officiel 177,721, euro indicatif (à mettre à jour).
- Services, Process, Contact (WhatsApp pro), pied de page (HAMDI géant) faits.
- Parcours (dit par Hamdi le 28/11/2026) : bac au lycée LAFA ; Université de Djibouti, école d'ingénieurs : 2 années validées (2024-2026), 3e année en cours (2026-2027) pour la licence en ingénierie électrique et énergétique ; sites en autodidacte depuis 2 ans ; premier stage prévu avril-mai 2027.
- Faites : étapes 1, 2 et 4 (projets). À venir : accueil + photo, manifeste, compétences,
  parcours, contact. Chiffres et certifications : uniquement des vrais.
- En ligne : https://hamdi-portfolio.hamdiahmedmoussa.workers.dev (Worker Cloudflare « hamdi-portfolio », construit depuis `main`, dossier `portfolio`). Publier = pull request de la branche vers main. Cache : `public/_headers`. PageSpeed 28/11 : téléphone 49, ordinateur 59, le reste 100.
- Contenu dans `src/data.ts`.
- Chargement découpé (vite.config.ts, codeSplitting) : page + React + animations d'abord (~160 Ko gzip), Three.js chargé quand le navigateur est au repos (requestIdleCallback), effets de lumière seulement si la qualité les demande. L'intro démarre quand la scène est prête (horloge.demarrer). Lighthouse local (Performance) : 32 → 48 ; mesure fiable = PageSpeed Insights une fois en ligne.
- Qualité adaptative (`src/qualite.ts`, `scene/Surveillance.tsx`) : 3 niveaux (bas, moyen, haut). Départ selon carte graphique (rendu logiciel SwiftShader/llvmpipe → bas), connexion (2G, économie de données, 3G), mémoire et appareil ; puis mesure des images/s toutes les 2 s (< 40 deux fois : on baisse ; > 57 quatre fois : on remonte, 2 fois max). Change particules, étoiles, netteté, effets de lumière. Test : `?qualite=bas|moyen|haut`.
- Contact : WhatsApp pro, téléphone, e-mail hamdiahmedmoussa@gmail.com (publié avec l'accord de Hamdi). À ajouter quand il les envoie : liens Upwork et Fiverr.

## Projets 4 à 6 : `allo-pizza/`, `la-ligne/`, `maison-corail/`

- Même structure que `diva-salon/` (config.ts, data/, components/, lib/ testé, horaires de Djibouti).
- **Allo Pizza** : vrai commerce (seul fait vérifié : la livraison). Carte, prix et horaires = **exemples** affichés comme tels.
  Panier, quartier + repère, commande WhatsApp. À confirmer avant de leur montrer : carte, prix, horaires, téléphone, quartiers livrés.
- **La Ligne** (barbier) et **Maison Corail** (maison d'hôtes à Tadjourah) : **projets concept**, commerces inventés,
  bandeau « Projet concept » visible. Servent d'exemples pour prospecter barbiers et hébergements.
- Photos d'illustration Unsplash (chargées depuis Unsplash, en WebP/AVIF).
- Portfolio, étape 4 faite : les 5 projets en « panneaux de verre » (`projets` dans `portfolio/src/data.ts`).
- Portfolio : pages `/projets/:id` (React Router) avec la barre latérale incurvée en verre (`src/projet/`), données dans `details`.
  Fusion avec le prompt « main 3D » demandée par Hamdi : garder le portfolio actuel, prendre le meilleur du prompt
  (barre incurvée, Services, Process, Offres avec les vrais prix de `offre/offre.md`, Contact). Main 3D : il faut un `hand.glb`.

## Projets d'ingénierie : dépôt séparé `hamdiahmedmoussa/engineering-project`

- Branche de travail : **`claude/projets-ingenierie`** (contient tout ; `claude/drone-gestes` = ancienne).
- `compteur-energie/` : ESP32 + pince SCT-013-030, tableau de bord web servi par l'ESP32 (W, kWh, FDJ selon
  le tarif saisi), mode simulation, tests des calculs en C++. Pas encore compilé pour ESP32 (outils Arduino
  inaccessibles depuis cette session) : premier téléversement à faire par Hamdi. Suite prévue : PZEM-004T.
- `suivi-solaire/` : ESP32 + INA219 + DS18B20, production, perte due à la chaleur, puissance à 25 °C,
  courbe du jour, repère de nettoyage (poussière). Même style d'interface que le compteur (sable, terre cuite, phrases).
- Interfaces des projets ESP32 : chaleureuses et douces (demande de Hamdi), pas de tableau de bord sombre générique.
- `coupure-clim/` : ESP32 + LED et récepteur infrarouge (IRremoteESP8266, protocole selon la marque) + radar LD2410 + DHT22.
  Aucun 220 V. Règles testées (pièce vide 15 min, jamais la nuit 22 h-7 h, éco 24 °C une fois, alerte surchauffe).
- `bras-gestes/` : bras + main à 5 doigts (9 servos) : React + MediaPipe (points image + 3D) → Web Serial (USB) → ESP32 → PCA9685.
  Doigts = somme des angles des articulations (3D), poignet = rotation type poignée de porte.
  Limites en double (reglages.ts et limites.h), un test vérifie qu'elles sont identiques ; l'ESP32 refuse tout hors limites.
- `station-meteo/` : ESP32 + BME280 + PMS5003 (réveillé 30 s / 5 min), ressenti NOAA, niveaux PM EPA 2024, tendance pression.
- Les 5 projets prévus sont faits (code + tests ; aucun encore compilé pour ESP32 ni testé avec du vrai matériel).
- Sécurité (`SECURITE.md`, `commun/securite.h` recopié par `outils/verifier-securite.sh`) : Digest auth sur chaque page,
  compilation refusée avec mots de passe d'exemple, en-tête X-Tableau contre CSRF (clim).
  Règle cyber : jamais sans autorisation écrite.
- `detecteur-arnaques/` : règles explicables + Bayes naïf maison (Python stdlib), page locale port 8090.
  L'IA seule ne peut pas accuser. Données = exemples écrits pour l'apprentissage (à compléter, anonymisés).
- `labo-ot/` : poste électrique simulé (Modbus écrit à la main, Python sans dépendance), pare-feu Modbus
  (regles.py), supervision web soft, démo d'attaque bornée (--labo, IP privées). 13 tests.
  Version ESP32 faite (firmware/automate-esp32, réseau Wi-Fi isolé « Labo-OT », poste.h testé). Suite : pare-feu sur Raspberry Pi.
- `drone-gestes/` : simulateur de drone piloté par les gestes
  (webcam + MediaPipe + 3D, 15 tests). Suite : vrai drone DJI Tello via un pont Python (`djitellopy`).
  Vérifier la réglementation drones à Djibouti avant achat.
- Ce dépôt-ci (`web-development`) reste réservé aux sites web.

## Autres prospects repérés (à vérifier avant contact)

- Pâtisseries : Sweet Home Bakery (@shbakery_253), La Maison Sucrée (Facebook), L'Ô Délices, Le Fournil, Le Moulin.
- Restaurants : L'Atypique (@atypique_djibouti). Concurrence à connaître : DJIBMENU (menus), BALAAN (réservation).
- Restaurants connus (à vérifier : site ? Instagram ?) : La Chaumière (place du 27-Juin), Chez Marco, Les Sept Frères (yéménite), Janateyn, Sushi-Do, Allo Pizza (livraison). Exclu : Melting Pot (a un site, meltingpotdj.com).
- Salles de sport : Moulk Center, Olympus Gym. Traiteurs : demander des recommandations à Han'sCake.
- Exclus (ont déjà un site) : Bunna House, Naan-STOP.

## Prochaines étapes

1. Restaurants : vérifier les candidats, choisir le premier, adapter une démo (carte + commande/réservation WhatsApp).
2. Diva Salon : récupérer les photos, puis préparer l'aperçu et le message.
3. Offre écrite : `offre/offre.md` (3 formules 35 000 / 60 000 / 100 000 FDJ, 3 abonnements 2 500 / 5 000 / 15 000 FDJ). Reste : version image une page pour WhatsApp.
