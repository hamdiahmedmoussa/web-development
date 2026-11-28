/*
  LE BOUTON FR / EN (en haut à droite, sur toutes les pages)
  Même idée que le sélecteur de devise : un petit rail de verre, un curseur doré qui glisse.
  Pas de particules ici : un seul effet fort par endroit.
*/
import { motion } from "motion/react";
import { appareil } from "../appareil";
import { useContenu, useLangue, type Langue } from "../langue";

const LANGUES: { code: Langue; libelle: string; nom: string }[] = [
  { code: "fr", libelle: "FR", nom: "Français" },
  { code: "en", libelle: "EN", nom: "English" },
];

export function ChoixLangue() {
  const { langue, changer } = useLangue();
  const { ui } = useContenu();
  return (
    <div className="langue" role="radiogroup" aria-label={ui.langueAria}>
      {LANGUES.map((l) => {
        const actif = l.code === langue;
        return (
          <button
            key={l.code}
            type="button"
            role="radio"
            aria-checked={actif}
            lang={l.code}
            aria-label={l.nom}
            className="langue__choix"
            onClick={() => changer(l.code)}
          >
            {actif && (
              <motion.span
                layoutId="langue-curseur"
                className="langue__curseur"
                transition={appareil.mouvementReduit ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }}
              />
            )}
            <span className="langue__texte">{l.libelle}</span>
          </button>
        );
      })}
    </div>
  );
}
