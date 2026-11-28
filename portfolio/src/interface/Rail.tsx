/*
  LA BARRE INCURVÉE (bord droit de l'écran ; en bas sur téléphone)
  Remplace le menu en haut : un menu en ligne fait « site ordinaire ».
  - Fermée, on ne voit que les numéros des sections et un trait doré qui monte avec le défilement.
  - Au survol (ou au clavier), le nom de chaque section apparaît à gauche de son numéro.
  - La forme courbe vient d'un « clip-path » SVG (comme les barres en verre des autres sites).
  Pour savoir quelle section est à l'écran, un IntersectionObserver surveille le milieu de l'écran.
*/
import { useEffect, useState } from "react";
import { useContenu } from "../langue";

/** Bord gauche bombé vers la page, bord droit collé à l'écran. Unités : 0 à 1 (la taille de la barre). */
const FORME = "M0.34,0 Q-0.22,0.5 0.34,1 L1,1 L1,0 Z";
const FILET = "M0.34,0 Q-0.22,0.5 0.34,1";
/** Sur téléphone : bord du haut bombé, la barre posée en bas de l'écran. */
const FORME_TEL = "M0,0.34 Q0.5,-0.22 1,0.34 L1,1 L0,1 Z";
const FILET_TEL = "M0,0.34 Q0.5,-0.22 1,0.34";

export function Rail({ visible }: { visible: boolean }) {
  const { menu, ui } = useContenu();
  const [active, setActive] = useState("accueil");

  useEffect(() => {
    const observateur = new IntersectionObserver(
      (entrees) => {
        for (const e of entrees) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((s) => observateur.observe(s));
    return () => observateur.disconnect();
  }, []);

  return (
    <nav className={`rail ${visible ? "est-visible" : ""}`} aria-label={ui.sectionsAria}>
      <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
        <clipPath id="forme-rail" clipPathUnits="objectBoundingBox">
          <path d={FORME} />
        </clipPath>
        <clipPath id="forme-rail-tel" clipPathUnits="objectBoundingBox">
          <path d={FORME_TEL} />
        </clipPath>
        <linearGradient id="filet-rail" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffe7a3" stopOpacity="0" />
          <stop offset="0.5" stopColor="#f5c451" />
          <stop offset="1" stopColor="#ff9d3d" stopOpacity="0" />
        </linearGradient>
      </svg>

      <div className="rail__verre">
        <svg className="rail__filet rail__filet--ordi" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
          <path d={FILET} vectorEffect="non-scaling-stroke" />
        </svg>
        <svg className="rail__filet rail__filet--tel" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
          <path d={FILET_TEL} vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="rail__jauge" aria-hidden="true" />
        <ul>
          {menu.map((m) => (
            <li key={m.id}>
              <a href={`#${m.id}`} aria-current={active === m.id ? "true" : undefined}>
                <span className="rail__num">{m.numero}</span>
                <span className="rail__nom">{m.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
