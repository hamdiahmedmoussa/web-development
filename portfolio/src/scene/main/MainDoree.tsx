/*
  LA MAIN DANS LA SCÈNE : placement, lumières et rayons
  - Environnement : des panneaux de lumière chaude autour de la main (drei <Lightformer>),
    pour que l'or ait de beaux reflets, sans télécharger d'image HDRI.
  - Une lumière de contour ambre derrière la main, une lumière douce de face.
  - Des rayons dorés qui partent du bout de l'index (5 plans légers), et une lueur au bout du doigt.
*/
import { Environment, Lightformer } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import { appareil } from "../../appareil";
import { horloge, lisse } from "../horloge";
import { FIN_INTRO } from "../MotEnParticules";
import { Main, boutIndex } from "./Main";

/** Position, taille et orientation de la main dans la scène (à ajuster ici). */
export const REGLAGE_MAIN = {
  position: [4.5, -0.35, 4.2] as [number, number, number],
  echelle: 22,
  // Le modèle est livré doigts vers le bas, paume sur le côté : demi-tour (Z) puis quart de tour (Y)
  // = doigts vers le ciel, dos de la main face à nous, légèrement de trois quarts.
  rotation: [0, Math.PI / 2 - 0.35, Math.PI] as [number, number, number],
};

const sommet = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
/* Le faisceau est fin au bout du doigt et s'élargit en montant ; il s'éteint doucement vers le haut. */
const fragment = `uniform vec3 uCouleur; uniform float uForce; varying vec2 vUv;
  void main(){
    float largeur = mix(0.06, 1.0, vUv.y);
    float bord = clamp(1.0 - abs(vUv.x - 0.5) * 2.0 / largeur, 0.0, 1.0);
    float a = pow(bord, 1.8) * pow(1.0 - vUv.y, 1.3) * uForce;
    gl_FragColor = vec4(uCouleur * a, a);
  }`;

/** Un faisceau : un plan long, fixé par sa base au bout du doigt, en mélange additif (la lumière s'ajoute). */
function Rayon({ angle, longueur, largeur, couleur, phase }: { angle: number; longueur: number; largeur: number; couleur: string; phase: number }) {
  const { geometrie, materiau } = useMemo(() => {
    const g = new THREE.PlaneGeometry(largeur, longueur);
    g.translate(0, longueur / 2, 0); // la base du plan au point d'origine (le bout du doigt)
    const m = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: { uCouleur: { value: new THREE.Color(couleur) }, uForce: { value: 0 } },
      vertexShader: sommet,
      fragmentShader: fragment,
    });
    return { geometrie: g, materiau: m };
  }, [longueur, largeur, couleur]);

  useFrame((etat) => {
    const apparition = appareil.mouvementReduit ? 1 : lisse((horloge.depuisDebut() - FIN_INTRO) / 1.5);
    materiau.uniforms.uForce.value = apparition * (0.55 + Math.sin(etat.clock.elapsedTime * 0.6 + phase) * 0.12);
  });

  return <mesh geometry={geometrie} material={materiau} rotation-z={angle} />;
}

/** Tout ce qui suit le bout de l'index : la lueur et les rayons. */
function AuBoutDuDoigt() {
  const groupe = useRef<THREE.Group>(null);
  useFrame(() => groupe.current?.position.copy(boutIndex));
  return (
    <group ref={groupe}>
      <mesh>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshBasicMaterial color="#fff6dd" toneMapped={false} />
      </mesh>
      <pointLight intensity={8} distance={6} color="#ffd38a" />
      {/* 5 plans transparents : peu coûteux, gardés aussi sur les petits appareils. */}
      {(
        <>
          <Rayon angle={0.05} longueur={16} largeur={3.2} couleur="#ffcf6b" phase={0} />
          <Rayon angle={0.45} longueur={13} largeur={2.4} couleur="#ff9d3d" phase={1.3} />
          <Rayon angle={-0.38} longueur={14} largeur={2.6} couleur="#fff1c9" phase={2.1} />
          <Rayon angle={0.85} longueur={10} largeur={1.8} couleur="#ffb347" phase={3.4} />
          <Rayon angle={-0.8} longueur={11} largeur={2} couleur="#ffd38a" phase={4.2} />
        </>
      )}
    </group>
  );
}

export function MainDoree() {
  const r = REGLAGE_MAIN;
  return (
    <>
      <Environment resolution={256} frames={1}>
        {/* Panneaux de lumière qui se reflètent dans l'or */}
        <Lightformer form="rect" intensity={3} color="#ffd38a" position={[0, 6, 6]} scale={[10, 4, 1]} />
        <Lightformer form="rect" intensity={2} color="#ff9d3d" position={[-8, 2, 0]} rotation-y={Math.PI / 2} scale={[6, 8, 1]} />
        <Lightformer form="ring" intensity={4} color="#fff1c9" position={[6, 4, -4]} scale={3} />
        <Lightformer form="rect" intensity={0.6} color="#3a2a1a" position={[0, -6, 0]} rotation-x={Math.PI / 2} scale={[20, 20, 1]} />
      </Environment>

      {/* Lumière douce de face, lumière de contour ambre derrière la main */}
      <directionalLight position={[2, 6, 12]} intensity={1.4} color="#fff3dc" />
      <pointLight position={[r.position[0] - 1, r.position[1] + 4, r.position[2] - 4]} intensity={60} distance={18} color="#ff9d3d" />

      <group position={r.position} rotation={r.rotation} scale={r.echelle}>
        <Suspense fallback={null}>
          <Main />
        </Suspense>
      </group>

      <AuBoutDuDoigt />
    </>
  );
}
