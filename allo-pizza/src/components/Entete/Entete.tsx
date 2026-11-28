import NumberFlow from "@number-flow/react";
import { config } from "../../config";
import { usePanier } from "../../context/PanierContext";
import { useMaintenant } from "../../hooks/useMaintenant";
import { etatBoutique } from "../../lib/horaires";
import { nombreArticles } from "../../lib/commande";
import "./Entete.css";

/*
  LA BARRE EN VERRE
  Une barre qui « flotte » au-dessus de la page, détachée des bords, en verre dépoli couleur farine :
  la carte et les photos passent derrière en flou. Ses deux bouts sont creusés vers l'intérieur
  (clip-path SVG). Le même chemin dessine le filet lumineux, en dégradé tomate.
*/
const FORME = "M0,0 Q0.012,0.5 0,1 L1,1 Q0.988,0.5 1,0 Z";

/** Le nom, l'état du restaurant et le bouton du panier, toujours visibles. */
export function Entete() {
  const { panier, ouvrir } = usePanier();
  const etat = etatBoutique(config.horaires, useMaintenant(), config.fuseau);
  const n = nombreArticles(panier);

  return (
    <header className="entete">
      <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
        <clipPath id="forme-entete" clipPathUnits="objectBoundingBox"><path d={FORME} /></clipPath>
        <linearGradient id="filet-entete" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="var(--rouge)" stopOpacity="0.1" />
          <stop offset="0.5" stopColor="var(--rouge)" stopOpacity="0.7" />
          <stop offset="1" stopColor="var(--rouge)" stopOpacity="0.1" />
        </linearGradient>
      </svg>
      <div className="entete-verre">
        <svg className="entete-filet" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
          <path d={FORME} vectorEffect="non-scaling-stroke" />
        </svg>
        <a href="#haut" className="entete-nom">{config.nom}</a>
        <nav aria-label="Navigation principale" className="entete-menu">
          <a href="#carte">La carte</a>
          <a href="#commander">Commander</a>
          <a href="#infos">Infos</a>
        </nav>
        <p className="entete-etat">{etat.phrase}</p>
        <button id="bouton-panier" type="button" className="entete-panier" onClick={ouvrir} aria-label={`Ma commande : ${n} article${n > 1 ? "s" : ""}`}>
          Ma commande <span className="entete-nombre"><NumberFlow value={n} /></span>
        </button>
      </div>
    </header>
  );
}
