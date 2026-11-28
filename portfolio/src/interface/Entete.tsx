/*
  LE LOGO, SEUL EN HAUT À GAUCHE
  Le menu a quitté le haut de l'écran : il est maintenant dans la barre incurvée (Rail.tsx).
*/
import { moi } from "../data";

export function Entete({ visible }: { visible: boolean }) {
  return (
    <header className={`entete ${visible ? "est-visible" : ""}`}>
      <a href="#accueil" className="logo" aria-label={`${moi.prenom}, retour en haut`}>
        {moi.initiale}
        <span>.</span>
      </a>
    </header>
  );
}
