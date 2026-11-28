import { config } from "../../config";
import { photo } from "../../lib/photo";
import "./Accueil.css";

/** L'ouverture : ce que fait Allo Pizza, en une phrase, et les deux actions possibles. */
export function Accueil() {
  return (
    <section className="accueil conteneur" id="haut">
      <div className="accueil-texte">
        <h1>Vos pizzas livrées chez vous, partout à Djibouti-ville</h1>
        <p>
          Choisissez vos pizzas sur la carte, envoyez la commande sur WhatsApp, et nous vous confirmons le délai de
          livraison dans la foulée.
        </p>
        <div className="accueil-actions">
          <a className="bouton bouton--plein" href="#carte">Voir la carte</a>
          <a className="bouton bouton--trait" href={`https://wa.me/${config.whatsappCommandes}`} target="_blank" rel="noopener noreferrer">
            Écrire sur WhatsApp
          </a>
        </div>
      </div>
      <img
        className="accueil-photo"
        {...photo("1622880833523-7cf1c0bd4296", 1280, "(min-width: 860px) 45vw, 100vw")}
        alt="Une pizza sort du four (photo d’illustration)"
        fetchPriority="high"
      />
    </section>
  );
}
