import { Link } from "react-router";
import { projets } from "../data";

/*
  LES PROJETS : des « panneaux de verre sous projecteur »
  Chaque projet est une plaque de verre dépoli posée devant la scène 3D,
  éclairée par le haut. Le texte dit clairement si c'est un vrai commerce
  ou un projet concept (commerce inventé).
*/
export function Projets() {
  return (
    <ol className="projets">
      {projets.map((p, i) => (
        <li key={p.id} className="projet">
          <div className="projet-image">
            <img src={p.image} alt={`Page d’accueil du site ${p.nom}`} width={1200} height={750} loading="lazy" decoding="async" />
          </div>
          <div className="projet-texte">
            <p className="mono">
              {String(i + 1).padStart(2, "0")} · {p.nature === "concept" ? "Projet concept" : "Maquette pour un vrai commerce"}
            </p>
            <h3>{p.nom}</h3>
            <p className="projet-metier">{p.metier}</p>
            <p className="projet-resume">{p.resume}</p>
            <ul>
              {p.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
            <div className="projet-actions">
              <Link className="projet-lien" to={`/projets/${p.id}`}>Voir le projet</Link>
              {p.lien && (
                <a className="projet-lien projet-lien--discret" href={p.lien} target="_blank" rel="noopener noreferrer">Site en ligne</a>
              )}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
