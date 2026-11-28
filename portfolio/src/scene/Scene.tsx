/*
  LA SCÈNE 3D, FIXÉE DERRIÈRE LA PAGE
  Le texte de la page défile par-dessus ; la scène, elle, ne bouge pas :
  c'est la caméra qui se déplace dedans.
*/
import { Canvas } from "@react-three/fiber";
import { Bloom, EffectComposer, Noise, Vignette } from "@react-three/postprocessing";
import { useQualite } from "../qualite";
import { Brume } from "./Brume";
import { Camera } from "./Camera";
import { ChampDePoints, placerEtoile, placerPoussiere } from "./Etoiles";
import { MotEnParticules } from "./MotEnParticules";
import { MainDoree } from "./main/MainDoree";
import { Surveillance } from "./Surveillance";

export function Scene() {
  const q = useQualite();
  return (
    <div className="scene" aria-hidden="true">
      <Canvas
        camera={{ fov: 45, near: 0.1, far: 400, position: [0, 46, 34] }}
        dpr={[1, q.dpr]}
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

        {/* Effets de lumière, selon le niveau de qualité :
            « tous » = halo doré + coins assombris + grain ; « halo » = le halo seul ; « aucun ». */}
        {q.effets === "tous" && (
          <EffectComposer multisampling={0}>
            <Bloom mipmapBlur intensity={0.8} luminanceThreshold={0.45} luminanceSmoothing={0.3} />
            <Vignette offset={0.25} darkness={0.75} />
            <Noise opacity={0.035} />
          </EffectComposer>
        )}
        {q.effets === "halo" && (
          <EffectComposer multisampling={0}>
            <Bloom mipmapBlur intensity={0.7} luminanceThreshold={0.5} luminanceSmoothing={0.3} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
