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
      {services.map((s, i) => {
        const exemple = projets.find((p) => p.id === s.exemple);
        return (
          <li key={s.titre} className="service">
            <span className="service__num">{String(i + 1).padStart(2, "0")}</span>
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
