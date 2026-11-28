/*
  CE QUE JE FAIS (Services)
  Une liste de grandes lignes, pas de cartes à icônes : un numéro, un titre, une phrase,
  et quand il existe, le projet qui le montre (chaque promesse a sa preuve).
*/
import { Link } from "react-router";
import { projets, services } from "../data";

export function Services() {
  return (
    <ol className="services">
      {services.map((s) => {
        const exemple = projets.find((p) => p.id === s.exemple);
        return (
          <li key={s.titre} className="service">
            <h3>{s.titre}</h3>
            <p>{s.detail}</p>
            {exemple && (
              <Link className="service__exemple" to={`/projets/${exemple.id}`}>
                Exemple : {exemple.nom}
              </Link>
            )}
          </li>
        );
      })}
    </ol>
  );
}
