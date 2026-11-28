/*
  LA MAIN DANS LA SCÈNE : placement, lumières et rayons
  - À l'accueil, la main est posée dans le décor, à droite du nom, et monte des nuages.
  - Quand la section « boîte à outils » arrive, elle quitte le décor et vient se placer
    devant la caméra (à gauche de l'écran), puis compte sur ses doigts pendant le défilement.
    Quand la section s'en va, la main descend hors de l'écran.
  - Environnement : des panneaux de lumière chaude (drei <Lightformer>) pour les reflets de l'or.
  - Des rayons dorés partent du bout de l'index à l'accueil (5 plans légers), une lueur reste au bout du doigt.
*/
import { Environment, Lightformer } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import { appareil } from "../../appareil";
import { defilement } from "../../defilement";
import { horloge, lisse } from "../horloge";
import { FIN_INTRO } from "../MotEnParticules";
import { Main, bout } from "./Main";

/** Position, taille et orientation de la main (à ajuster ici). */
export const REGLAGE_MAIN = {
  /** À l'accueil, dans le décor. */
  accueil: {
    position: [4.5, -0.35, 4.2] as [number, number, number],
    echelle: 22,
    // Le modèle est livré doigts vers le bas, paume sur le côté : demi-tour (Z) puis quart de tour (Y)
    // = doigts vers le ciel, dos de la main face à nous, légèrement de trois quarts.
    rotation: [0, Math.PI / 2 - 0.35, Math.PI] as [number, number, number],
  },
  /** Pendant le compte, par rapport à la caméra (x : droite, y : haut, z : devant = négatif). */
  compte: {
    ordinateur: { position: [-2.3, -1.55, -7] as [number, number, number], echelle: 17 },
    telephone: { position: [0, -0.2, -7] as [number, number, number], echelle: 12 },
    rotation: [0.05, Math.PI / 2 - 0.12, Math.PI] as [number, number, number],
  },
};

/** Combien la main a quitté le décor pour la section « boîte à outils » (0 = accueil, 1 = devant la caméra). */
function presenceCompte() {
  return lisse(defilement.competences.entree);
}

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
    // Les rayons s'éteignent quand la main part compter (ils cacheraient le texte).
    const force = apparition * (1 - presenceCompte());
    materiau.uniforms.uForce.value = force * (0.55 + Math.sin(etat.clock.elapsedTime * 0.6 + phase) * 0.12);
  });

  return <mesh geometry={geometrie} material={materiau} rotation-z={angle} />;
}

/** Tout ce qui suit le bout de l'index : la lueur et les rayons. */
function AuBoutDuDoigt() {
  const groupe = useRef<THREE.Group>(null);
  useFrame(() => {
    if (!groupe.current || !bout.index) return;
    bout.index.getWorldPosition(groupe.current.position);
  });
  return (
    <group ref={groupe} position={[0, -100, 0]}>
      <mesh>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshBasicMaterial color="#fff6dd" toneMapped={false} />
      </mesh>
      <pointLight intensity={8} distance={6} color="#ffd38a" />
      {/* 5 plans transparents : peu coûteux, gardés aussi sur les petits appareils. */}
      <Rayon angle={0.05} longueur={16} largeur={3.2} couleur="#ffcf6b" phase={0} />
      <Rayon angle={0.45} longueur={13} largeur={2.4} couleur="#ff9d3d" phase={1.3} />
      <Rayon angle={-0.38} longueur={14} largeur={2.6} couleur="#fff1c9" phase={2.1} />
      <Rayon angle={0.85} longueur={10} largeur={1.8} couleur="#ffb347" phase={3.4} />
      <Rayon angle={-0.8} longueur={11} largeur={2} couleur="#ffd38a" phase={4.2} />
    </group>
  );
}

export function MainDoree() {
  const r = REGLAGE_MAIN;
  const groupe = useRef<THREE.Group>(null);
  const contour = useRef<THREE.PointLight>(null);

  // Calculés une fois : position et orientation à l'accueil, orientation pendant le compte.
  const fixe = useMemo(
    () => ({
      posAccueil: new THREE.Vector3(...r.accueil.position),
      rotAccueil: new THREE.Quaternion().setFromEuler(new THREE.Euler(...r.accueil.rotation)),
      rotCompte: new THREE.Quaternion().setFromEuler(new THREE.Euler(...r.compte.rotation)),
      pos: new THREE.Vector3(),
      rot: new THREE.Quaternion(),
      derriere: new THREE.Vector3(),
    }),
    [r],
  );

  // Priorité -1 : la main se place juste après la caméra (-2), avant le reste.
  useFrame(({ camera, size }) => {
    const g = groupe.current;
    if (!g) return;
    const k = presenceCompte();
    const reglage = size.width < 760 ? r.compte.telephone : r.compte.ordinateur;

    // Place devant la caméra ; à la sortie de la section, la main descend hors de l'écran.
    const descente = lisse(defilement.competences.sortie) * 6;
    fixe.pos.set(reglage.position[0], reglage.position[1] - descente, reglage.position[2]);
    fixe.pos.applyQuaternion(camera.quaternion).add(camera.position);
    fixe.rot.copy(camera.quaternion).multiply(fixe.rotCompte);

    g.position.lerpVectors(fixe.posAccueil, fixe.pos, k);
    g.quaternion.slerpQuaternions(fixe.rotAccueil, fixe.rot, k);
    g.scale.setScalar(r.accueil.echelle + (reglage.echelle - r.accueil.echelle) * k);

    // La lumière de contour ambre reste derrière la main, en haut à gauche (vu de la caméra).
    if (contour.current) {
      fixe.derriere.set(-1, 4, -4).applyQuaternion(camera.quaternion);
      contour.current.position.copy(g.position).add(fixe.derriere);
    }
  }, -1);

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
      <pointLight ref={contour} intensity={60} distance={18} color="#ff9d3d" />

      <group ref={groupe}>
        <Suspense fallback={null}>
          <Main />
        </Suspense>
      </group>

      <AuBoutDuDoigt />
    </>
  );
}
