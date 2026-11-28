import { Accueil } from "./components/Accueil/Accueil";
import { Entete } from "./components/Entete/Entete";
import { Reservation } from "./components/Reservation/Reservation";
import { Salon } from "./components/Salon/Salon";
import { config } from "./config";

/** Le site La Ligne : ouverture, tarifs et réservation, réalisations, équipe, infos. */
export default function App() {
  return (
    <>
      {config.estUnConcept && (
        <p className="bandeau-maquette">Projet concept : salon fictif, créé pour montrer une réservation en ligne.</p>
      )}
      <Entete />
      <main>
        <Accueil />
        <Reservation />
        <Salon />
      </main>
      <footer className="pied conteneur">
        <p>{config.nom}, barbier à Djibouti-ville. Projet concept de Hamdi. Photos d’illustration : Unsplash.</p>
      </footer>
    </>
  );
}
