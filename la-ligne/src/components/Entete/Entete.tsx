import { config } from "../../config";
import { useMaintenant } from "../../hooks/useMaintenant";
import { etatBoutique } from "../../lib/horaires";
import { BarreVerre } from "../Verre/BarreVerre";
import "./Entete.css";

/** La barre du haut en verre fumé : le nom, le menu, l'état du salon et la réservation. */
export function Entete() {
  const etat = etatBoutique(config.horaires, useMaintenant(), config.fuseau);
  return (
    <BarreVerre>
      <a href="#haut" className="entete-logo">{config.nom}</a>
      <nav aria-label="Navigation principale" className="entete-menu">
        <a href="#reserver">Tarifs</a>
        <a href="#equipe">L’équipe</a>
        <a href="#infos">Infos</a>
      </nav>
      <p className="entete-etat">{etat.phrase}</p>
      <a className="bouton bouton--laiton entete-bouton" href="#reserver">Réserver</a>
    </BarreVerre>
  );
}
