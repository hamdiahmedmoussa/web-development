/*
  LA SURVEILLANCE DE LA FLUIDITÉ
  Toutes les 2 secondes, on calcule le nombre moyen d'images par seconde.
  - Deux mesures de suite sous 40 images/s : on baisse la qualité d'un niveau.
  - Cinq mesures de suite au-dessus de 57 images/s : on la remonte d'un niveau
    (une seule fois, pour ne pas faire le yo-yo entre deux niveaux).
  On ne compte pas quand l'onglet est caché (le navigateur ralentit alors exprès).
  Pour éviter les sauts : un changement n'est appliqué que lorsque le visiteur ne défile pas
  (0,8 s sans défilement), et la netteté (pixels) reste celle du départ.
*/
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { surDefilement } from "../defilement";
import { changerNiveau, qualite, type Niveau } from "../qualite";

const FENETRE = 2; // secondes par mesure

export function Surveillance() {
  const setDpr = useThree((s) => s.setDpr);
  const mesure = useRef({ temps: 0, images: 0, lents: 0, rapides: 0, montees: 0, pause: 0, enAttente: null as Niveau | null });
  const dernierDefilement = useRef(0);

  // Netteté choisie une fois pour toutes (la changer redimensionne l'image : ça saute).
  useEffect(() => {
    setDpr(Math.min(window.devicePixelRatio || 1, qualite.dpr));
  }, [setDpr]);

  useEffect(() => surDefilement(() => (dernierDefilement.current = performance.now())), []);

  // Après un retour sur l'onglet, on attend un peu avant de mesurer.
  useEffect(() => {
    const surVisibilite = () => {
      mesure.current.pause = 1.5;
      mesure.current.temps = 0;
      mesure.current.images = 0;
    };
    document.addEventListener("visibilitychange", surVisibilite);
    return () => document.removeEventListener("visibilitychange", surVisibilite);
  }, []);

  useFrame((_, delta) => {
    const m = mesure.current;
    if (qualite.fixe || document.hidden) return;
    // Un changement décidé attend que le visiteur arrête de défiler.
    if (m.enAttente !== null && performance.now() - dernierDefilement.current > 800) {
      changerNiveau(m.enAttente);
      m.enAttente = null;
      m.pause = 1.5; // le temps que le changement prenne effet
      return;
    }
    if (m.pause > 0) {
      m.pause -= delta;
      return;
    }
    m.temps += Math.min(delta, 0.25); // une image très longue (onglet en veille) ne fausse pas tout
    m.images++;
    if (m.temps < FENETRE) return;

    const ips = m.images / m.temps;
    m.temps = 0;
    m.images = 0;
    if (ips < 40) {
      m.rapides = 0;
      if (++m.lents >= 2 && qualite.niveau > 0 && m.enAttente === null) {
        m.enAttente = (qualite.niveau - 1) as Niveau;
        m.lents = 0;
      }
    } else if (ips > 57) {
      m.lents = 0;
      // Remonter : une seule fois, après 10 s très fluides (5 mesures de suite).
      if (++m.rapides >= 5 && qualite.niveau < 2 && m.montees < 1 && m.enAttente === null) {
        m.enAttente = (qualite.niveau + 1) as Niveau;
        m.rapides = 0;
        m.montees++;
      }
    } else {
      m.lents = 0;
      m.rapides = 0;
    }
  });

  return null;
}
