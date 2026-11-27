import { Accueil } from "./components/Accueil/Accueil";
import { Carte } from "./components/Carte/Carte";
import { Commander } from "./components/Commander/Commander";
import { Entete } from "./components/Entete/Entete";
import { Infos } from "./components/Infos/Infos";
import { Panier } from "./components/Panier/Panier";
import { config } from "./config";
import { PanierProvider } from "./context/PanierContext";

/** Le site Allo Pizza : ouverture, carte, comment commander, infos pratiques, et le tiroir de commande. */
export default function App() {
  return (
    <PanierProvider>
      {config.estUneMaquette && (
        <p className="bandeau-maquette">Maquette de démonstration, site non officiel : la carte et les prix sont des exemples.</p>
      )}
      <Entete />
      <main>
        <Accueil />
        <Carte />
        <Commander />
        <Infos />
      </main>
      <footer className="pied conteneur">
        <p>{config.nom}, livraison de pizzas à Djibouti-ville. Photos d’illustration : Unsplash.</p>
      </footer>
      <Panier />
    </PanierProvider>
  );
}
