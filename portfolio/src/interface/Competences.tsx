/*
  LA BOÎTE À OUTILS : LA MAIN QUI COMPTE
  La section est très haute (5 écrans). Son contenu reste collé à l'écran (position: sticky)
  pendant qu'on défile : la main en or (dans la scène 3D) lève un doigt par compétence,
  et la carte de droite change en même temps.
  Le numéro (1 à 5) s'anime avec NumberFlow ; la carte change avec Motion.
  Toutes les compétences restent aussi dans une liste (pour le clavier et les lecteurs d'écran).
*/
import NumberFlow from "@number-flow/react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { appareil } from "../appareil";
import { competences, sections } from "../data";
import { defilement, surDefilement } from "../defilement";
import { doigtCourant } from "../scene/main/poses";
import { Titre } from "./Titre";

const section = sections.find((s) => s.id === "competences")!;

export function Competences() {
  const [doigt, setDoigt] = useState(0);

  // On relit l'avancée après chaque mise à jour du défilement (la même valeur que la main 3D) ;
  // React ne redessine que si le doigt change.
  useEffect(() => {
    const mettreAJour = () => setDoigt(doigtCourant(defilement.competences.avance));
    mettreAJour();
    return surDefilement(mettreAJour);
  }, []);

  const c = competences[doigt];
  const sansMouvement = appareil.mouvementReduit;

  return (
    <div className="compte">
      <Titre numero={section.numero} titre={section.titre} italique={section.italique} />

      <div className="compte__carte">
        <p className="compte__numero" aria-hidden="true">
          <NumberFlow value={doigt + 1} />
          <span>/ {competences.length}</span>
        </p>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={doigt}
            initial={sansMouvement ? false : { opacity: 0, y: 18, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={sansMouvement ? undefined : { opacity: 0, y: -14, filter: "blur(6px)" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3>{c.nom}</h3>
            <p className="compte__detail">{c.detail}</p>
            <p className="compte__preuve">{c.preuve}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <ol className="compte__liste">
        {competences.map((x, i) => (
          <li key={x.nom} aria-current={i === doigt ? "step" : undefined}>
            <span>{String(i + 1).padStart(2, "0")}</span> {x.nom}
          </li>
        ))}
      </ol>
    </div>
  );
}
