import { Accueil } from "./components/Accueil/Accueil";
import { Entete } from "./components/Entete/Entete";
import { Chambres, Programme, Questions } from "./components/Maison/Maison";
import { Sejour } from "./components/Sejour/Sejour";
import { config } from "./config";

/** Le site Maison Corail : ouverture, séjour type, chambres, calculateur de prix, questions. */
export default function App() {
  return (
    <>
      {config.estUnConcept && (
        <p className="bandeau-maquette">Projet concept : maison d’hôtes fictive, créée pour montrer un calcul de séjour en ligne.</p>
      )}
      <Entete />
      <main>
        <Accueil />
        <Programme />
        <Chambres />
        <Sejour />
        <Questions />
      </main>
      <footer className="pied conteneur">
        <p>{config.nom}, {config.lieu}. Projet concept de Hamdi. Photos d’illustration : Unsplash.</p>
      </footer>
    </>
  );
}
