/*
  LE LOGO AU PREMIER PLAN
  Le vol des particules se fait dans la scène 3D (derrière la page). Une fois le nom posé
  en haut à gauche, ce petit dessin le remplace par-dessus le texte : mêmes points dorés,
  même place, même taille. Un fondu croisé fait le relais (voir aussi MotEnParticules.tsx).
  C'est un canvas 2D : on écrit « HAMDI » en Manrope très gras sur une feuille cachée,
  on garde un point doré là où il y a de l'encre, et chaque point scintille doucement.
*/
import { useEffect, useRef } from "react";
import { appareil } from "../appareil";
import { defilement, surDefilement } from "../defilement";

const COULEURS = ["245,196,82", "255,158,61", "255,232,163"];

/** Quand le logo du premier plan est visible : à la toute fin du vol (0 → 1). */
export function relaisLogo(): number {
  const q = defilement.quitteAccueil;
  return Math.min(1, Math.max(0, (q - 0.96) / 0.04));
}

export function LogoParticules({ texte }: { texte: string }) {
  const toile = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = toile.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    let points: { x: number; y: number; r: number; couleur: string; phase: number }[] = [];
    let image = 0;
    let annule = false;

    async function preparer() {
      await document.fonts.load('800 100px "Manrope Variable"');
      if (annule || !c || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const l = c.clientWidth;
      const h = c.clientHeight;
      if (!l || !h) return; // zone pas encore affichée
      c.width = l * dpr;
      c.height = h * dpr;

      // La feuille cachée : le mot occupe toute la largeur, centré en hauteur.
      const feuille = document.createElement("canvas");
      feuille.width = c.width;
      feuille.height = c.height;
      const f = feuille.getContext("2d", { willReadFrequently: true })!;
      f.font = '800 100px "Manrope Variable"';
      f.letterSpacing = "2.5px";
      const taille = (100 * c.width) / f.measureText(texte).width;
      f.font = `800 ${taille}px "Manrope Variable"`;
      f.letterSpacing = `${taille * 0.025}px`;
      f.textAlign = "center";
      f.textBaseline = "middle";
      f.fillStyle = "#fff";
      f.fillText(texte, c.width / 2, c.height / 2 + taille * 0.04);

      const pixels = f.getImageData(0, 0, c.width, c.height).data;
      const pas = Math.max(1, Math.round(dpr));
      points = [];
      for (let y = 0; y < c.height; y += pas) {
        for (let x = 0; x < c.width; x += pas) {
          if (pixels[(y * c.width + x) * 4 + 3] > 128 && Math.random() < 0.85) {
            points.push({
              x: x + (Math.random() - 0.5) * pas,
              y: y + (Math.random() - 0.5) * pas,
              r: (0.6 + Math.random() * 0.45) * dpr,
              couleur: COULEURS[Math.random() < 0.55 ? 0 : Math.random() < 0.7 ? 1 : 2],
              phase: Math.random() * 60,
            });
          }
        }
      }
      dessiner(0);
    }

    function dessiner(t: number) {
      if (!c || !ctx) return;
      ctx.clearRect(0, 0, c.width, c.height);
      for (const p of points) {
        const eclat = appareil.mouvementReduit ? 0.9 : 0.75 + 0.25 * Math.sin(t * 2.2 + p.phase);
        ctx.fillStyle = `rgba(${p.couleur},${eclat})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // On n'anime que lorsque le logo est visible (pas de calcul inutile).
    function boucle(ms: number) {
      if (relaisLogo() > 0) dessiner(ms / 1000);
      image = requestAnimationFrame(boucle);
    }

    preparer();
    if (!appareil.mouvementReduit) image = requestAnimationFrame(boucle);
    // Le logo et le fondu sombre en haut de l'écran (voir .entete::before) apparaissent ensemble.
    const visibilite = () => {
      const r = String(relaisLogo());
      if (c) c.style.opacity = r;
      document.documentElement.style.setProperty("--relais-logo", r);
    };
    visibilite();
    const desabonner = surDefilement(visibilite);
    return () => {
      annule = true;
      cancelAnimationFrame(image);
      desabonner();
    };
  }, [texte]);

  return <canvas ref={toile} className="logo__toile" aria-hidden="true" />;
}
