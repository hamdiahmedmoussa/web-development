import { config } from "../../config";
import { Statut } from "../PiedDePage/Statut";
import { BarreVerre } from "../Verre/BarreVerre";
import "./Entete.css";

/**
 * En-tête dans une barre en verre : le logo et l'état de la boutique.
 * Le verre prend la teinte de la version affichée (vanille en Rétro, brun en Cinéma).
 * (La version Cinéma reste accessible avec ?version=cinema, sans lien visible.)
 */
export function Entete() {
  return (
    <BarreVerre>
      {/* Logo provisoire en texte : remplacer par public/images/logo/logo.png */}
      <a className="entete__logo" href="#haut" aria-label={`${config.nom}, retour en haut`}>
        Han's <span>Cake</span>
      </a>
      {/* État de la boutique principale ; un clic mène aux boutiques en bas de page */}
      <a href="#boutiques" className="entete__statut">
        <Statut horaires={config.boutiques[0].horaires} compact />
      </a>
    </BarreVerre>
  );
}
