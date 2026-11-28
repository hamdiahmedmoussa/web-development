import { useMaintenant } from "../../hooks/useMaintenant";
import { estLaSaison } from "../../lib/sejour";
import { photo } from "../../lib/photo";
import "./Accueil.css";

/** L'ouverture : le requin-baleine, la saison en cours (selon la date du jour) et le bouton de réservation. */
export function Accueil() {
  const saison = estLaSaison(useMaintenant());
  return (
    <section className="accueil" id="haut">
      <img {...photo("1782919832212-69794e1b4ec8", 1800, "100vw")} alt="Un requin-baleine nage juste sous la surface (photo d’illustration)" fetchPriority="high" />
      <div className="conteneur accueil-texte">
        <p className="saison">
          {saison ? "Saison des requins-baleines en cours, jusqu’à fin février" : "Prochaine saison des requins-baleines : à partir de novembre"}
        </p>
        <h1>Maison d’hôtes à Tadjourah, face au golfe</h1>
        <p className="accueil-phrase">
          Trois chambres au bord de l’eau, petit-déjeuner compris. Sorties requins-baleines de novembre à février, snorkeling
          toute l’année.
        </p>
        <a className="bouton bouton--corail" href="#reserver">Calculer le prix du séjour</a>
      </div>
    </section>
  );
}
