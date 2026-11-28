import { config } from "../../config";
import { useMaintenant } from "../../hooks/useMaintenant";
import { etatBoutique, lienMaps, resumerHoraires } from "../../lib/horaires";
import "./Infos.css";

/** Horaires, état ouvert / fermé à l'heure de Djibouti, téléphone (s'il est connu) et lien Google Maps. */
export function Infos() {
  const etat = etatBoutique(config.horaires, useMaintenant(), config.fuseau);
  return (
    <section className="infos" id="infos" aria-labelledby="infos-titre">
      <div className="conteneur infos-grille">
        <h2 id="infos-titre">Infos pratiques</h2>
        <dl>
          <div>
            <dt>En ce moment</dt>
            <dd className={etat.ouvert ? "infos-ouvert" : ""}>{etat.phrase}</dd>
          </div>
          <div>
            <dt>Horaires</dt>
            <dd>{resumerHoraires(config.horaires).map((l) => <span key={l}>{l}</span>)}</dd>
          </div>
          <div>
            <dt>Livraison</dt>
            <dd>Dans Djibouti-ville. Délai et frais confirmés sur WhatsApp selon votre quartier.</dd>
          </div>
          {config.telephone && (
            <div>
              <dt>Téléphone</dt>
              <dd><a href={`tel:+${config.telephone}`}>+{config.telephone}</a></dd>
            </div>
          )}
          <div>
            <dt>Nous trouver</dt>
            <dd><a href={lienMaps(`${config.nom}, Djibouti`)} target="_blank" rel="noopener noreferrer">Ouvrir dans Google Maps</a></dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
