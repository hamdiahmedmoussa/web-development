/*
  LE LOGO EN HAUT À GAUCHE
  Les particules de « HAMDI » volent jusqu'ici dans la scène 3D (MotEnParticules.tsx), puis
  un petit dessin identique prend le relais au premier plan (LogoParticules.tsx),
  pour que le logo reste devant le texte. Le lien ramène en haut de la page.
  Le menu est dans la barre incurvée (Rail.tsx).
*/
import { useContenu } from "../langue";
import { LogoParticules } from "./LogoParticules";

export function Entete({ visible }: { visible: boolean }) {
  const { intro, ui } = useContenu();
  return (
    <header className={`entete ${visible ? "est-visible" : ""}`}>
      <a href="#accueil" className="logo">
        <LogoParticules texte={intro.mot2} />
        <span className="sr-only">{ui.retourHaut}</span>
      </a>
    </header>
  );
}
