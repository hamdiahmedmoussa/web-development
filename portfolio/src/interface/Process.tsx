/*
  COMMENT ÇA SE PASSE (Process)
  Les étapes reliées par un fil doré qui se remplit pendant qu'on défile la liste
  (Motion « useScroll » : la progression du défilement à l'intérieur de la liste).
*/
import { motion, useScroll } from "motion/react";
import { useRef } from "react";
import { appareil } from "../appareil";
import { useContenu } from "../langue";

export function Process() {
  const { etapes } = useContenu();
  const liste = useRef<HTMLOListElement>(null);
  // 0 quand le haut de la liste passe au milieu de l'écran, 1 quand son bas y passe.
  const { scrollYProgress } = useScroll({ target: liste, offset: ["start 60%", "end 60%"] });

  return (
    <ol ref={liste} className="process">
      <span className="process__fil" aria-hidden="true">
        <motion.span style={{ scaleY: appareil.mouvementReduit ? 1 : scrollYProgress }} />
      </span>
      {etapes.map((e, i) => (
        <li key={e.titre} className="etape">
          <span className="etape__num">{i + 1}</span>
          <div>
            <h3>{e.titre}</h3>
            <p>{e.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
