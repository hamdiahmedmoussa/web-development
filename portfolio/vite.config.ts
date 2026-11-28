import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

/*
  DÉCOUPAGE EN PLUSIEURS FICHIERS
  Les bibliothèques changent rarement : chacune dans son fichier, elles restent dans le cache
  du navigateur quand on modifie un texte du site (le visiteur ne retélécharge que le petit fichier).
  - react      : React, React DOM, le routeur
  - animations : Motion, NumberFlow, Lenis
  - three      : Three.js et React Three Fiber (la 3D, chargée après la page)
  - effets     : le post-traitement (halo, grain), téléchargé seulement si la qualité le demande
*/
const dans = (noms: string) => new RegExp(`node_modules[\\\\/](${noms})[\\\\/]`);

export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: "effets", test: dans("@react-three[\\\\/]postprocessing|postprocessing|n8ao|maath"), priority: 3 },
            { name: "three", test: dans("three|three-stdlib|@react-three[\\/](fiber|drei)|three-mesh-bvh|troika-[a-z-]+|camera-controls|meshline|stats-gl|zustand|its-fine|suspend-react"), priority: 4 },
            { name: "react", test: dans("react|react-dom|scheduler|react-router|use-sync-external-store"), priority: 5 },
            { name: "animations", test: dans("motion|framer-motion|motion-dom|motion-utils|@number-flow[\\\\/]react|number-flow|esm-env|lenis"), priority: 1 },
          ],
        },
      },
    },
  },
});
