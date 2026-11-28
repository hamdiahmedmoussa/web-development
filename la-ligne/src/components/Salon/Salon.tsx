import { config } from "../../config";
import { barbiers, realisations } from "../../data/salon";
import { resumerHoraires } from "../../lib/horaires";
import { photo } from "../../lib/photo";
import "./Salon.css";

/** Réalisations, équipe et infos pratiques. */
export function Salon() {
  return (
    <>
      <section className="conteneur realisations" aria-labelledby="realisations-titre">
        <h2 id="realisations-titre">Réalisations</h2>
        <ul>
          {realisations.map((r) => (
            <li key={r.photo}>
              <img {...photo(r.photo, 900, "(min-width: 900px) 33vw, 100vw")} alt={r.texte} loading="lazy" />
              <p>{r.texte}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="equipe" id="equipe" aria-labelledby="equipe-titre">
        <div className="conteneur equipe-grille">
          <img {...photo("1512864084360-7c0c4d0a0845", 1200, "(min-width: 900px) 45vw, 100vw")} alt="Un barbier au travail (photo d’illustration)" loading="lazy" />
          <div>
            <h2 id="equipe-titre">L’équipe</h2>
            <ul>
              {barbiers.map((b) => (
                <li key={b.id}>
                  <span className="initiale" aria-hidden="true">{b.nom[0]}</span>
                  <div>
                    <h3>{b.nom}</h3>
                    <p>{b.specialite}</p>
                    <small>Barbier depuis {b.depuis}</small>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="conteneur infos" id="infos" aria-labelledby="infos-titre">
        <h2 id="infos-titre">Infos pratiques</h2>
        <dl>
          <div><dt>Adresse</dt><dd>{config.quartier}</dd></div>
          <div><dt>Horaires</dt><dd>{resumerHoraires(config.horaires).map((l) => <span key={l}>{l}</span>)}</dd></div>
          <div><dt>Sans rendez-vous</dt><dd>Possible, selon les fauteuils libres. Le rendez-vous reste prioritaire.</dd></div>
          <div><dt>Hygiène</dt><dd>Lame neuve pour chaque client, outils désinfectés entre chaque passage.</dd></div>
        </dl>
      </section>
    </>
  );
}
