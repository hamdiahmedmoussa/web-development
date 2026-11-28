/*
  LA SURVEILLANCE DE LA FLUIDITÉ
  Toutes les 2 secondes, on calcule le nombre moyen d'images par seconde.
  - Deux mesures de suite sous 40 images/s : on baisse la qualité d'un niveau.
  - Quatre mesures de suite au-dessus de 57 images/s : on la remonte d'un niveau
    (au plus deux fois, pour ne pas faire le yo-yo entre deux niveaux).
  On ne compte pas quand l'onglet est caché (le navigateur ralentit alors exprès).
  Ici aussi on applique la netteté (nombre de pixels) du niveau choisi.
*/
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { changerNiveau, qualite, useQualite, type Niveau } from "../qualite";

const FENETRE = 2; // secondes par mesure

export function Surveillance() {
  const reglage = useQualite();
  const setDpr = useThree((s) => s.setDpr);
  const mesure = useRef({ temps: 0, images: 0, lents: 0, rapides: 0, montees: 0, pause: 0 });

  useEffect(() => {
    setDpr(Math.min(window.devicePixelRatio || 1, reglage.dpr));
  }, [reglage.dpr, setDpr]);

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
      if (++m.lents >= 2 && qualite.niveau > 0) {
        changerNiveau((qualite.niveau - 1) as Niveau);
        m.lents = 0;
        m.pause = 1; // le temps que le changement prenne effet
      }
    } else if (ips > 57) {
      m.lents = 0;
      if (++m.rapides >= 4 && qualite.niveau < 2 && m.montees < 2) {
        changerNiveau((qualite.niveau + 1) as Niveau);
        m.rapides = 0;
        m.montees++;
        m.pause = 1;
      }
    } else {
      m.lents = 0;
      m.rapides = 0;
    }
  });

  return null;
}
