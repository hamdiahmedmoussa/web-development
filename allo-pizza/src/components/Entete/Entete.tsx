import NumberFlow from "@number-flow/react";
import { config } from "../../config";
import { usePanier } from "../../context/PanierContext";
import { useMaintenant } from "../../hooks/useMaintenant";
import { etatBoutique } from "../../lib/horaires";
import { nombreArticles } from "../../lib/commande";
import "./Entete.css";

/** La barre du haut : le nom, l'état du restaurant et le bouton du panier, toujours visible. */
export function Entete() {
  const { panier, ouvrir } = usePanier();
  const etat = etatBoutique(config.horaires, useMaintenant(), config.fuseau);
  const n = nombreArticles(panier);

  return (
    <header className="entete">
      <div className="conteneur entete-ligne">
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
