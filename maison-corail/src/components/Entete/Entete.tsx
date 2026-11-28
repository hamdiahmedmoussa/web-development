import { config } from "../../config";
import { BarreVerre } from "../Verre/BarreVerre";
import "./Entete.css";

/** La barre du haut en verre bleu mer : le nom, le menu et la réservation. */
export function Entete() {
  return (
    <BarreVerre>
      <a href="#haut" className="entete-logo">{config.nom}</a>
      <nav aria-label="Navigation principale" className="entete-menu">
        <a href="#programme">Le séjour</a>
        <a href="#chambres">Chambres</a>
        <a href="#questions">Questions</a>
      </nav>
      <a className="bouton bouton--corail petit entete-bouton" href="#reserver">Réserver</a>
    </BarreVerre>
  );
}
