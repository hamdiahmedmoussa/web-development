import type { ReactNode } from "react";
import "./BarreVerre.css";

/*
  LA BARRE EN VERRE (même principe sur tous les sites, matière différente pour chacun)
  Elle flotte en haut de la page, détachée des bords : ce qui défile passe derrière en flou.
  Ses deux bouts sont creusés vers l'intérieur grâce à un clip-path SVG ; le même chemin
  dessine le filet lumineux. Les couleurs viennent des variables CSS --verre-* du site.
*/
const FORME = "M0,0 Q0.012,0.5 0,1 L1,1 Q0.988,0.5 1,0 Z";

export function BarreVerre({ children, etiquette }: { children: ReactNode; etiquette?: string }) {
  return (
    <header className="barre-verre" aria-label={etiquette}>
      <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
        <clipPath id="forme-barre-verre" clipPathUnits="objectBoundingBox"><path d={FORME} /></clipPath>
        <linearGradient id="filet-barre-verre" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="var(--verre-filet)" stopOpacity="0.1" />
          <stop offset="0.5" stopColor="var(--verre-filet)" stopOpacity="0.85" />
          <stop offset="1" stopColor="var(--verre-filet)" stopOpacity="0.1" />
        </linearGradient>
      </svg>
      <div className="barre-verre__plaque">
        <svg className="barre-verre__filet" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
          <path d={FORME} vectorEffect="non-scaling-stroke" />
        </svg>
        {children}
      </div>
    </header>
  );
}
