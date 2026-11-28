/*
  LES PROJETS : LA MAIN PRÉSENTE CHAQUE PROJET
  Comme la boîte à outils, la section est haute (un écran par projet) et son contenu reste
  collé à l'écran. La main en or (scène 3D) s'ouvre en plateau, à gauche ; au-dessus d'elle
  flotte la carte du projet (capture + un chiffre VRAI, tiré de `details`). À droite : le texte.
  La carte et le texte changent quand on passe au projet suivant.
  En bas, la liste de tous les projets reste accessible (clavier, lecteurs d'écran).
*/
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { appareil } from "../appareil";
import * as donnees from "../data";
import { useContenu } from "../langue";
import { prechargerPetites, srcSet } from "../lib-images";
import { defilement, surDefilement } from "../defilement";
import { Titre } from "./Titre";


/** Quel projet (0 à 4) selon l'avancée : chaque projet occupe la même part du défilement. */
function projetCourant(avance: number) {
  return Math.min(donnees.projets.length - 1, Math.floor(avance * donnees.projets.length));
}

/** Défile jusqu'au projet n (pour la liste du bas). */
function allerAuProjet(n: number) {
  const el = document.getElementById("projets");
  if (!el) return;
  const haut = el.getBoundingClientRect().top + window.scrollY;
  const pas = (el.offsetHeight - window.innerHeight) / donnees.projets.length;
  window.scrollTo({ top: haut + pas * (n + 0.5), behavior: appareil.mouvementReduit ? "auto" : "smooth" });
}

export function Projets() {
  const { details, projets, sections, ui } = useContenu();
  const section = sections.find((s) => s.id === "projets")!;
  const [n, setN] = useState(0);
  useEffect(() => {
    const mettreAJour = () => {
      setN(projetCourant(defilement.projets.avance));
      // La section approche : on prépare les 5 petites captures (environ 25 Ko chacune).
      if (defilement.competences.avance > 0.5) prechargerPetites(donnees.projets.map((x) => x.image));
    };
    mettreAJour();
    return surDefilement(mettreAJour);
  }, []);

  const p = projets[n];
  const d = details[p.id];
  const sansMouvement = appareil.mouvementReduit;
  const apparition = {
    initial: sansMouvement ? false : { opacity: 0, y: 24, filter: "blur(8px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    exit: sansMouvement ? undefined : { opacity: 0, y: -18, filter: "blur(8px)" },
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  };

  return (
    <div className="vitrine">
      <Titre titre={section.titre} />

      {/* La carte posée au-dessus de la main */}
      <div className="vitrine__plateau">
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure key={p.id} className="vitrine__carte" {...apparition}>
            <img
              src={p.image}
              srcSet={srcSet(p.image)}
              sizes="(max-width: 760px) 78vw, 380px"
              alt={ui.altCapture(p.nom)}
              width={1200}
              height={750}
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              <strong>{d.chiffre.valeur}</strong>
              <span>{d.chiffre.libelle}</span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      <div className="vitrine__texte">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={p.id} {...apparition}>
            <p className="mono vitrine__nature">
              {p.nature === "concept" ? ui.natureConcept : ui.natureVrai}
            </p>
            <h3>{p.nom}</h3>
            <p className="vitrine__metier">{p.metier}</p>
            <p className="vitrine__resume">{p.resume}</p>
            <ul className="vitrine__points">
              {p.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="projet-actions">
              <Link className="projet-lien" to={`/projets/${p.id}`}>
                {ui.voirProjet}
              </Link>
              {p.lien && (
                <a className="projet-lien projet-lien--discret" href={p.lien} target="_blank" rel="noopener noreferrer">
                  {ui.siteEnLigne}
                </a>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <ol className="vitrine__liste" aria-label={ui.tousLesProjets}>
        {projets.map((x, i) => (
          <li key={x.id}>
            <button type="button" aria-current={i === n ? "true" : undefined} onClick={() => allerAuProjet(i)}>
              {x.nom}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
