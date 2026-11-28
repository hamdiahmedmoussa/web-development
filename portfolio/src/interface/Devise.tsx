/*
  LE SÉLECTEUR DE DEVISE : FDJ, € ou $
  Un rail de verre avec trois positions et un curseur doré qui glisse de l'une à l'autre
  (Motion « layoutId » : le même curseur se déplace au lieu d'apparaître ailleurs).
  À chaque changement, une gerbe de particules dorées part du curseur.
  Pour le clavier et les lecteurs d'écran, c'est un groupe de boutons radio
  (les flèches gauche/droite changent la devise).
*/
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useRef, useState, type KeyboardEvent } from "react";
import { appareil } from "../appareil";
import { devises } from "../data";
import { useContenu } from "../langue";

export type CodeDevise = (typeof devises)[number]["code"];

/** Convertit un prix en FDJ et l'arrondit joliment (au 5 près au-dessus de 100, à l'unité en dessous). */
export function convertir(prixFdj: number, code: CodeDevise): number {
  const d = devises.find((x) => x.code === code)!;
  const v = prixFdj / d.parFdj;
  if (code === "FDJ") return v;
  return v >= 100 ? Math.round(v / 5) * 5 : Math.round(v);
}

/** Une gerbe : 20 points qui partent en étoile, chacun avec sa distance et sa taille. */
function Gerbe() {
  const points = useMemo(
    () =>
      Array.from({ length: 20 }, (_, i) => {
        const angle = (i / 20) * Math.PI * 2 + Math.random() * 0.4;
        const distance = 26 + Math.random() * 34;
        return { x: Math.cos(angle) * distance, y: Math.sin(angle) * distance, taille: 2 + Math.random() * 3, delai: Math.random() * 0.08 };
      }),
    [],
  );
  return (
    <span className="devise__gerbe" aria-hidden="true">
      {points.map((p, i) => (
        <motion.span
          key={i}
          initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
          animate={{ x: p.x, y: p.y, opacity: 0, scale: 0.3 }}
          transition={{ duration: 1, delay: p.delai, ease: [0.16, 1, 0.3, 1] }}
          style={{ width: p.taille, height: p.taille }}
        />
      ))}
    </span>
  );
}

export function Devise({ valeur, changer }: { valeur: CodeDevise; changer: (c: CodeDevise) => void }) {
  // Chaque changement crée une nouvelle gerbe (la clé change, Motion la rejoue).
  const { ui } = useContenu();
  const [gerbe, setGerbe] = useState(0);
  const boutons = useRef<(HTMLButtonElement | null)[]>([]);

  function choisir(code: CodeDevise) {
    if (code === valeur) return;
    changer(code);
    setGerbe((n) => n + 1);
  }

  function auClavier(e: KeyboardEvent) {
    const i = devises.findIndex((d) => d.code === valeur);
    const pas = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!pas) return;
    e.preventDefault();
    const j = (i + pas + devises.length) % devises.length;
    choisir(devises[j].code);
    boutons.current[j]?.focus();
  }

  return (
    <div className="devise" role="radiogroup" aria-label={ui.deviseAria} onKeyDown={auClavier}>
      {devises.map((d, i) => {
        const actif = d.code === valeur;
        return (
          <button
            key={d.code}
            ref={(el) => {
              boutons.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={actif}
            tabIndex={actif ? 0 : -1}
            className="devise__choix"
            onClick={() => choisir(d.code)}
          >
            {actif && (
              <motion.span
                layoutId="devise-curseur"
                className="devise__curseur"
                transition={appareil.mouvementReduit ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }}
              >
                <AnimatePresence>{!appareil.mouvementReduit && gerbe > 0 && <Gerbe key={gerbe} />}</AnimatePresence>
              </motion.span>
            )}
            <span className="devise__texte">{d.symbole}</span>
          </button>
        );
      })}
    </div>
  );
}
