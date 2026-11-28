/*
  LE LOGO EN HAUT À GAUCHE
  Le logo est dessiné dans la scène 3D : ce sont les particules de « HAMDI » qui s'y posent
  quand on quitte l'accueil (MotEnParticules.tsx). Ici, on place seulement un lien invisible
  au même endroit, pour pouvoir cliquer dessus (retour en haut) et pour les lecteurs d'écran.
  Le menu est dans la barre incurvée (Rail.tsx).
*/
import { moi } from "../data";

export function Entete({ visible }: { visible: boolean }) {
  return (
    <header className={`entete ${visible ? "est-visible" : ""}`}>
      <a href="#accueil" className="logo">
        <span className="sr-only">{moi.prenom}, retour en haut</span>
      </a>
    </header>
  );
}
