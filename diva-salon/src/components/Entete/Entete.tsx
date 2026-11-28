import { config } from "../../config";
import { Statut } from "../PiedDePage/Statut";
import { BarreVerre } from "../Verre/BarreVerre";
import "./Entete.css";

/** Une ligne fine pour la maquette, puis la barre en verre prune : le nom du salon et l'état de la boutique. */
export function Entete() {
  return (
    <>
      {config.estUneMaquette && <p className="entete__maquette">Maquette de démonstration, site non officiel.</p>}
      <BarreVerre>
        <a className="entete__logo" href="#haut">
          Diva <span>Salon</span>
        </a>
        <a href="#salon" className="entete__statut">
          <Statut compact />
        </a>
      </BarreVerre>
    </>
  );
}
