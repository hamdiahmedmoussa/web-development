import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { appareil } from "./appareil";
import { moi, sections } from "./data";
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
import { FIN_INTRO } from "./scene/MotEnParticules";
import { Scene } from "./scene/Scene";

export default function App() {
  // Retour depuis une page projet (« /#projets ») : on ne refait pas attendre l'intro.
  const { hash } = useLocation();
  // L'interface (menu, sous-titre) apparaît quand « HAMDI » est formé.
  const [introFinie, setIntroFinie] = useState(appareil.mouvementReduit || hash !== "");

  useEffect(() => demarrerDefilement(appareil.mouvementReduit), []);

  // On descend jusqu'à la section demandée une fois la page affichée.
  useEffect(() => {
    if (!hash) return;
    const minuteur = window.setTimeout(() => document.querySelector(hash)?.scrollIntoView(), 50);
    return () => window.clearTimeout(minuteur);
  }, [hash]);

  useEffect(() => {
    if (introFinie) return;
    const minuteur = window.setTimeout(() => setIntroFinie(true), (FIN_INTRO - 0.6) * 1000);
    return () => window.clearTimeout(minuteur);
  }, [introFinie]);

  return (
    <>
      <Scene />
      <Entete visible={introFinie} />
      <Rail visible={introFinie} />
      {appareil.pointeurFin && !appareil.mouvementReduit && <Viseur />}

      <main>
        {/* Accueil : le nom en particules est dans la scène 3D, derrière ce bloc. */}
        <section id="accueil" className={`accueil ${introFinie ? "est-visible" : ""}`}>
          <h1 className="sr-only">{moi.prenom}, portfolio</h1>
          <p className="accueil-sous-titre">{moi.sousTitre}</p>
          <p className="accueil-coin mono">
            <span>{moi.domaines.join(" · ")}</span>
            <span>
              {moi.ville} — {moi.annee}
            </span>
          </p>
          <p className="accueil-defiler mono">Défiler</p>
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
              <Titre numero={s.numero} titre={s.titre} italique={s.italique} />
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
