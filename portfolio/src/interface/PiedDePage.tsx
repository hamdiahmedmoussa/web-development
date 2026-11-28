/*
  LE PIED DE PAGE
  Le prénom en très grand, en or dégradé, qui se dévoile en montant quand on arrive en bas.
*/
import { motion } from "motion/react";
import { appareil } from "../appareil";
import { useContenu } from "../langue";

export function PiedDePage() {
  const { moi, ui } = useContenu();
  return (
    <footer className="pied">
      <div className="pied__ligne">
        <span>
          {ui.faitMain(moi.ville, moi.annee)}
        </span>
        <a href={`mailto:${moi.email}`}>{ui.email}</a>
        <a href={moi.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href="#accueil">{ui.retourEnHaut}</a>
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
