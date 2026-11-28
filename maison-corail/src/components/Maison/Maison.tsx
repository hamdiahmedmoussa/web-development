import { chambres, programme, questions } from "../../data/maison";
import { formaterPrix } from "../../lib/sejour";
import { photo } from "../../lib/photo";
import "./Maison.css";

export function Programme() {
  return (
    <section className="conteneur programme" id="programme" aria-labelledby="programme-titre">
      <h2 id="programme-titre">Le séjour de trois jours</h2>
      <p className="doux">Le programme le plus demandé. Chaque activité est facultative.</p>
      <ol>
        {programme.map((e) => (
          <li key={e.titre}>
            <img {...photo(e.photo, 800, "(min-width: 900px) 25vw, 100vw")} alt={e.description} loading="lazy" />
            <p className="programme-jour">{e.jour}</p>
            <h3>{e.titre}</h3>
            <p className="doux">{e.texte}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Chambres() {
  return (
    <section className="chambres" id="chambres" aria-labelledby="chambres-titre">
      <div className="conteneur">
        <h2 id="chambres-titre">Les chambres</h2>
        <ul>
          {chambres.map((c) => (
            <li key={c.id}>
              <img {...photo(c.photo, 900, "(min-width: 900px) 33vw, 100vw")} alt={c.nom} loading="lazy" />
              <h3>{c.nom}</h3>
              <p className="doux">{c.detail}</p>
              <p><b>{formaterPrix(c.prixNuit)}</b> la nuit, petit-déjeuner compris</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Questions() {
  return (
    <section className="conteneur questions" id="questions" aria-labelledby="questions-titre">
      <h2 id="questions-titre">Questions fréquentes</h2>
      <div>
        {questions.map((q) => (
          <details key={q.question}>
            <summary>{q.question}</summary>
            <p className="doux">{q.reponse}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
