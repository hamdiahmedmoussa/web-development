import { config } from "../../config";
import { useMaintenant } from "../../hooks/useMaintenant";
import { etatBoutique } from "../../lib/horaires";
import { photo } from "../../lib/photo";
import "./Accueil.css";

/**
 * L'ouverture, avec le seul moment animé de la page :
 * un trait de rasoir doré qui se dessine sous le titre (la « ligne » du nom).
 */
export function Accueil() {
  const etat = etatBoutique(config.horaires, useMaintenant(), config.fuseau);
  return (
    <section className="accueil" id="haut">
      <img {...photo("1717089256239-dc2ed4d9dfc6", 1800, "100vw")} alt="Un barbier trace le contour d’une barbe au rasoir (photo d’illustration)" fetchPriority="high" />
      <div className="conteneur accueil-texte">
        <header className="accueil-barre">
          <a href="#haut" className="logo">{config.nom}</a>
          <nav aria-label="Navigation principale">
            <a href="#reserver">Tarifs</a>
            <a href="#equipe">L’équipe</a>
            <a href="#infos">Infos</a>
          </nav>
          <p className="accueil-etat">{etat.phrase}</p>
        </header>
        <h1>Barbier au Héron, sur rendez&#8209;vous ou sans</h1>
        <span className="trait-rasoir" aria-hidden="true" />
        <p className="accueil-phrase">
          Coupes, dégradés, taille de barbe et rasage au rasoir droit. Réservez votre créneau en une minute, ou passez
          directement au salon.
        </p>
        <a className="bouton bouton--laiton" href="#reserver">Réserver un créneau</a>
      </div>
    </section>
  );
}
