/*
  LES EFFETS DE LUMIÈRE (post-traitement)
  Dans un fichier à part : téléchargé seulement si le niveau de qualité les demande.
  « tous » = halo doré + coins assombris + grain de film ; « halo » = le halo seul.
*/
import { Bloom, EffectComposer, Noise, Vignette } from "@react-three/postprocessing";

export function Effets({ niveau }: { niveau: "halo" | "tous" }) {
  if (niveau === "halo") {
    return (
      <EffectComposer multisampling={0}>
        <Bloom mipmapBlur intensity={0.7} luminanceThreshold={0.5} luminanceSmoothing={0.3} />
      </EffectComposer>
    );
  }
  return (
    <EffectComposer multisampling={0}>
      <Bloom mipmapBlur intensity={0.8} luminanceThreshold={0.45} luminanceSmoothing={0.3} />
      <Vignette offset={0.25} darkness={0.75} />
      <Noise opacity={0.035} />
    </EffectComposer>
  );
}
