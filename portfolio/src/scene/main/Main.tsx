/*
  LA MAIN EN OR
  Le modèle (public/models/main-droite.glb, licence MIT) vient de la réalité virtuelle : son squelette
  est « à plat ». Chaque articulation est posée directement sous la racine, sans parent-enfant,
  car un casque VR donne la position de chaque articulation séparément.
  Plier une phalange ne déplace donc PAS les suivantes : on fait nous-mêmes la « cinématique directe ».
  Pour chaque doigt, de la paume vers le bout : l'articulation tourne d'un angle, et tout ce qui suit
  (articulations et bout du doigt) tourne avec elle autour de son centre.
  L'axe de pliage est calculé au chargement (direction du doigt × direction de la paume) :
  le doigt se replie toujours vers la paume, quel que soit l'angle du modèle.
*/
import { useGLTF } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";
import { appareil } from "../../appareil";
import { defilement } from "../../defilement";
import { horloge, lisse } from "../horloge";
import { FIN_INTRO } from "../temps";
import { DOIGTS, POSES, melanger, poseDuCompte, type Doigt } from "./poses";

const FICHIER = "/models/main-droite.glb";

/** L'os du bout de l'index : la lueur et les rayons s'y accrochent (voir MainDoree). */
export const bout: { index: THREE.Object3D | null } = { index: null };

/** La chaîne de chaque doigt, de la paume vers le bout, et l'angle maximal de chaque articulation. */
const CHAINES: Record<Doigt, { articulations: string[]; angles: number[] }> = {
  thumb: { articulations: ["metacarpal", "phalanx-proximal", "phalanx-distal", "tip"], angles: [0.5, 0.6, 0.9] },
  "index-finger": { articulations: ["metacarpal", "phalanx-proximal", "phalanx-intermediate", "phalanx-distal", "tip"], angles: [0, 1.45, 1.6, 1.1] },
  "middle-finger": { articulations: ["metacarpal", "phalanx-proximal", "phalanx-intermediate", "phalanx-distal", "tip"], angles: [0, 1.45, 1.6, 1.1] },
  "ring-finger": { articulations: ["metacarpal", "phalanx-proximal", "phalanx-intermediate", "phalanx-distal", "tip"], angles: [0, 1.45, 1.6, 1.1] },
  "pinky-finger": { articulations: ["metacarpal", "phalanx-proximal", "phalanx-intermediate", "phalanx-distal", "tip"], angles: [0, 1.4, 1.5, 1.0] },
};

interface Chaine {
  os: THREE.Object3D[];
  reposPos: THREE.Vector3[];
  reposRot: THREE.Quaternion[];
  angles: number[];
  axe: THREE.Vector3;
}

export function Main() {
  const { scene } = useGLTF(FICHIER);
  const modele = useMemo(() => clone(scene), [scene]);
  const groupe = useRef<THREE.Group>(null);
  const { gl, camera, scene: monde } = useThree();

  // Toutes les articulations sont sous la même racine : leurs positions « locales » sont dans un même repère.
  const chaines = useMemo(() => {
    const trouver = (nom: string) => modele.getObjectByName(nom)!;
    const p = (nom: string) => trouver(nom).position.clone();
    const paume = p("middle-finger-tip").sub(p("wrist")).cross(p("pinky-finger-tip").sub(p("index-finger-tip"))).normalize();

    const resultat = new Map<Doigt, Chaine>();
    for (const doigt of DOIGTS) {
      const { articulations, angles } = CHAINES[doigt];
      const os = articulations.map((a) => trouver(`${doigt}-${a}`));
      const base = doigt === "thumb" ? 0 : 1;
      const direction = os[os.length - 1].position.clone().sub(os[base].position).normalize();
      resultat.set(doigt, {
        os,
        reposPos: os.map((o) => o.position.clone()),
        reposRot: os.map((o) => o.quaternion.clone()),
        angles,
        axe: direction.cross(paume).normalize(),
      });
    }
    return resultat;
  }, [modele]);

  // La liste des os dans la console (pour régler les poses), et le matériau or.
  useEffect(() => {
    const noms: string[] = [];
    modele.traverse((o) => o.name && (o.name.includes("finger") || o.name.startsWith("thumb") || o.name === "wrist") && noms.push(o.name));
    console.info("Main 3D, os disponibles :", noms.join(", "));
    const or = new THREE.MeshPhysicalMaterial({
      color: "#e8b04a",
      metalness: 1,
      roughness: 0.24,
      clearcoat: 0.7,
      clearcoatRoughness: 0.18,
      envMapIntensity: 1.25,
    });
    // La main passe DEVANT le brouillard : elle est dessinée après lui (renderOrder), dans la passe
    // des objets transparents. Pour ne pas voir la coupure du poignet, le poignet s'efface en fondu.
    or.transparent = true;
    modele.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh) return;
      m.material = or;
      m.frustumCulled = false;
      m.renderOrder = 10;
      // Dans le modèle, les doigts pointent vers -Y : le poignet est en haut (Y le plus grand).
      m.geometry.computeBoundingBox();
      const boite = m.geometry.boundingBox!;
      const hauteur = boite.max.y - boite.min.y;
      or.onBeforeCompile = (shader) => {
        shader.uniforms.uPoignet = { value: boite.max.y };
        shader.uniforms.uFondu = { value: hauteur * 0.22 };
        shader.vertexShader = shader.vertexShader
          .replace("#include <common>", "#include <common>\nvarying float vYModele;")
          .replace("#include <begin_vertex>", "#include <begin_vertex>\nvYModele = position.y;");
        shader.fragmentShader = shader.fragmentShader
          .replace("#include <common>", "#include <common>\nuniform float uPoignet;\nuniform float uFondu;\nvarying float vYModele;")
          .replace("#include <dithering_fragment>", "#include <dithering_fragment>\ngl_FragColor.a *= smoothstep(uPoignet, uPoignet - uFondu, vYModele);");
      };
    });
  }, [modele]);

  // On prépare l'or (compilation du shader) dès le chargement, quand le navigateur est au repos,
  // et non au moment où la main apparaît : sinon l'image se fige une fraction de seconde.
  useEffect(() => {
    const preparer = () => gl.compile(modele, camera, monde);
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(preparer, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const minuteur = setTimeout(preparer, 200);
    return () => clearTimeout(minuteur);
  }, [gl, camera, monde, modele]);

  // Tableaux de travail réutilisés à chaque image (pas de nouvel objet 60 fois par seconde).
  const travail = useMemo(() => ({ pos: [] as THREE.Vector3[], rot: [] as THREE.Quaternion[], R: new THREE.Quaternion(), v: new THREE.Vector3() }), []);

  useFrame((etat) => {
    const { pos, rot, R, v } = travail;
    // La pose suit le défilement : index seul à l'accueil, puis la main compte jusqu'à 5,
    // puis elle s'ouvre en plateau pour présenter les projets.
    const pose = melanger(poseDuCompte(defilement.competences.avance), POSES.presente, lisse(defilement.projets.entree));
    for (const [doigt, c] of chaines) {
      const n = c.os.length;
      for (let i = 0; i < n; i++) {
        (pos[i] ??= new THREE.Vector3()).copy(c.reposPos[i]);
        (rot[i] ??= new THREE.Quaternion()).copy(c.reposRot[i]);
      }
      // De la paume vers le bout : chaque articulation entraîne tout ce qui la suit.
      for (let k = 0; k < c.angles.length; k++) {
        const angle = c.angles[k] * pose.plie[doigt];
        if (angle === 0) continue;
        R.setFromAxisAngle(c.axe, angle);
        for (let i = k; i < n; i++) {
          if (i > k) pos[i].copy(v.copy(pos[i]).sub(pos[k]).applyQuaternion(R).add(pos[k]));
          rot[i].premultiply(R);
        }
      }
      for (let i = 0; i < n; i++) {
        c.os[i].position.copy(pos[i]);
        c.os[i].quaternion.copy(rot[i]);
      }
    }

    const g = groupe.current;
    if (!g) return;
    // La main monte de la mer de nuages à la fin de l'intro, puis « respire » doucement.
    const t = horloge.depuisDebut();
    const montee = appareil.mouvementReduit ? 1 : lisse((t - (FIN_INTRO - 1.2)) / 2.2);
    const temps = etat.clock.elapsedTime;
    const souffle = appareil.mouvementReduit ? 0 : Math.sin(temps * 0.9) * 0.003;
    g.position.y = (montee - 1) * 0.25 + souffle;
    g.rotation.set(pose.poignet[0], pose.poignet[1] + (appareil.mouvementReduit ? 0 : Math.sin(temps * 0.4) * 0.04), pose.poignet[2]);
    g.visible = montee > 0.001;
    bout.index = chaines.get("index-finger")!.os.at(-1)!;
  });

  return (
    <group ref={groupe}>
      <primitive object={modele} />
    </group>
  );
}

useGLTF.preload(FICHIER);
