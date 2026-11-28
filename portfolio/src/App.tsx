import { lazy, Suspense, useEffect, useState } from "react";
import { useLocation } from "react-router";
import { appareil } from "./appareil";
import { useContenu } from "./langue";
import { demarrerDefilement } from "./defilement";
import { Competences } from "./interface/Competences";
import { Entete } from "./interface/Entete";
import { Contact } from "./interface/Contact";
import { Offres } from "./interface/Offres";
import { Parcours } from "./interface/Parcours";
import { PiedDePage } from "./interface/PiedDePage";
import { Process } from "./interface/Process";
import { Projets } from "./interface/Projets";
import { Rail } from "./interface/Rail";
import { Services } from "./interface/Services";
import { Titre } from "./interface/Titre";
import { Viseur } from "./interface/Viseur";
import { FIN_INTRO } from "./scene/temps";

// La scène 3D (Three.js) est un fichier à part, chargé juste après la page :
// le texte et les boutons n'attendent pas le gros morceau.
const Scene = lazy(() => import("./scene/Scene").then((m) => ({ default: m.Scene })));

export default function App() {
  // Retour depuis une page projet (« /#projets ») : on ne refait pas attendre l'intro.
  const { moi, sections, ui } = useContenu();
  const { hash } = useLocation();
  // L'interface (menu, sous-titre) apparaît quand « HAMDI » est formé.
  // Le titre de l'onglet (il change sur les pages projets).
  useEffect(() => {
    document.title = ui.titrePage;
  }, [ui]);

  const [introFinie, setIntroFinie] = useState(appareil.mouvementReduit || hash !== "");

  useEffect(() => demarrerDefilement(appareil.mouvementReduit), []);

  // On descend jusqu'à la section demandée une fois la page affichée.
  useEffect(() => {
    if (!hash) return;
    const minuteur = window.setTimeout(() => document.querySelector(hash)?.scrollIntoView(), 50);
    return () => window.clearTimeout(minuteur);
  }, [hash]);

  // L'intro commence quand la scène 3D est prête (elle arrive un peu après la page).
  // Sécurité : si la 3D ne vient pas (ancien appareil, erreur), l'interface s'affiche quand même.
  const [scenePrete, setScenePrete] = useState(false);

  // On ne demande la 3D qu'une fois la page dessinée et le navigateur au repos :
  // le texte et les boutons s'affichent d'abord, sans attendre le gros fichier Three.js.
  const [chargerScene, setChargerScene] = useState(false);
  useEffect(() => {
    const lancer = () => setChargerScene(true);
    // Safari n'a pas requestIdleCallback : petit délai à la place.
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(lancer, { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }
    const minuteur = setTimeout(lancer, 300);
    return () => clearTimeout(minuteur);
  }, []);
  useEffect(() => {
    if (introFinie) return;
    const attente = scenePrete ? (FIN_INTRO - 0.6) * 1000 : 6000 + FIN_INTRO * 1000;
    const minuteur = window.setTimeout(() => setIntroFinie(true), attente);
    return () => window.clearTimeout(minuteur);
  }, [introFinie, scenePrete]);

  return (
    <>
      {chargerScene && (
        <Suspense fallback={null}>
          <Scene surPret={() => setScenePrete(true)} />
        </Suspense>
      )}
      <Entete visible={introFinie} />
      <Rail visible={introFinie} />
      {appareil.pointeurFin && !appareil.mouvementReduit && <Viseur />}

      <main>
        {/* Accueil : le nom en particules est dans la scène 3D, derrière ce bloc. */}
        <section id="accueil" className={`accueil ${introFinie ? "est-visible" : ""}`}>
          <h1 className="sr-only">{ui.h1}</h1>
          <p className="accueil-sous-titre">
            {moi.sousTitre.map((ligne: string) => (
              <span key={ligne}>{ligne}</span>
            ))}
          </p>
          {/* Pas de texte : seule la fine ligne dorée invite à descendre. */}
          <p className="accueil-defiler" aria-hidden="true" />
        </section>

        {/* Les sections : la boîte à outils et les projets ont leur propre mise en page (avec la main). */}
        {sections.map((s) =>
          s.id === "competences" || s.id === "projets" ? (
            // Sections « collées » : un écran de défilement par doigt ou par projet.
            <section key={s.id} id={s.id} className="section-collee">
              {s.id === "competences" ? <Competences /> : <Projets />}
            </section>
          ) : (
            <section key={s.id} id={s.id} className="section">
              <Titre titre={s.titre} />
              {s.id === "services" && <Services />}
              {s.id === "process" && <Process />}
              {s.id === "offres" && <Offres />}
              {s.id === "parcours" && <Parcours />}
              {s.id === "contact" && <Contact />}
            </section>
          ),
        )}
      </main>
      <PiedDePage />
    </>
  );
}
