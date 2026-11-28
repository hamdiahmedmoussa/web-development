/*
  LA SCÈNE 3D, FIXÉE DERRIÈRE LA PAGE
  Le texte de la page défile par-dessus ; la scène, elle, ne bouge pas :
  c'est la caméra qui se déplace dedans.
*/
import { Canvas } from "@react-three/fiber";
import { lazy, Suspense, useEffect, useRef } from "react";
import { qualite, useQualite } from "../qualite";
import { Brume } from "./Brume";
import { horloge } from "./horloge";
import { Camera } from "./Camera";
import { ChampDePoints, placerEtoile, placerPoussiere } from "./Etoiles";
import { MotEnParticules } from "./MotEnParticules";
import { MainDoree } from "./main/MainDoree";
import { Surveillance } from "./Surveillance";

// Les effets de lumière (post-traitement) : un fichier à part, jamais téléchargé au niveau « bas ».
const Effets = lazy(() => import("./Effets").then((m) => ({ default: m.Effets })));

export function Scene({ surPret }: { surPret?: () => void }) {
  const q = useQualite();

  // La scène vient d'arriver : l'intro démarre maintenant (une seule fois).
  const prevenir = useRef(surPret);
  useEffect(() => {
    horloge.demarrer();
    prevenir.current?.();
  }, []);
  return (
    <div className="scene" aria-hidden="true">
      <Canvas
        camera={{ fov: 45, near: 0.1, far: 400, position: [0, 46, 34] }}
        dpr={[1, qualite.dpr]}
        gl={{ antialias: false, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#080706"]} />
        <Camera />
        <ChampDePoints nombre={3500} part={q.etoiles} placer={placerEtoile} taille={420} couleur="#ece8df" opacite={0.9} />
        <ChampDePoints
          nombre={700}
          part={q.etoiles}
          placer={placerPoussiere}
          taille={30}
          couleur="#f3e6c4"
          opacite={0.55}
          derive={1}
        />
        <Brume />
        <MotEnParticules />
        <MainDoree />

        <Surveillance />

        {q.effets !== "aucun" && (
          <Suspense fallback={null}>
            <Effets niveau={q.effets} />
          </Suspense>
        )}
      </Canvas>
    </div>
  );
}
