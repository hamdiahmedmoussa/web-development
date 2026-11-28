/*
  LE PIED DE PAGE
  Le prénom en très grand, en or dégradé, qui se dévoile en montant quand on arrive en bas.
*/
import { motion } from "motion/react";
import { appareil } from "../appareil";
import { moi } from "../data";

export function PiedDePage() {
  return (
    <footer className="pied">
      <div className="pied__ligne">
        <span>
          Fait à la main, à {moi.ville}, en {moi.annee}.
        </span>
        <a href={moi.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href="#accueil">Retour en haut</a>
      </div>
      <motion.p
        className="pied__nom"
        aria-hidden="true"
        initial={appareil.mouvementReduit ? false : { y: "40%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        {moi.prenom.toUpperCase()}
      </motion.p>
    </footer>
  );
}
