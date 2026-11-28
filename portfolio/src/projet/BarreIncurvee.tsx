/*
  LA BARRE LATÉRALE INCURVÉE
  Un panneau de verre dépoli dont les deux côtés sont légèrement creusés vers l'intérieur,
  comme un écran courbé vu de face. La forme vient d'un clip-path SVG (pas d'un border-radius) :
  le chemin « courbe » est décrit une seule fois dans <FormeBarre />, puis sert à la fois
  à découper le verre et à dessiner son bord lumineux.

  Repliée : seulement les icônes. Dépliée : la barre s'élargit avec un ressort (Motion),
  les libellés apparaissent l'un après l'autre. Sur téléphone, elle devient une barre en bas.
*/
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router";
import { moi, ui } from "../data";
import { Icone, type NomIcone } from "./Icones";

export interface Element {
  id: string;
  libelle: string;
  icone: NomIcone;
  /** Sous-éléments (accordéon), par exemple la liste des fonctionnalités. */
  enfants?: { id: string; libelle: string }[];
}

interface Props {
  projet: string;
  /** Les petits textes de la barre, dans la langue choisie. */
  textes: typeof ui.projet;
  nature: string;
  chiffre: { valeur: string; libelle: string };
  elements: Element[];
  actif: string;
  aller: (id: string) => void;
  theme: "sombre" | "clair";
  changerTheme: () => void;
}

/** Bords creusés : de 0 à 1 sur chaque axe (objectBoundingBox), donc la forme suit la taille de la barre. */
const CHEMIN_VERTICAL = "M0.02,0 Q0.13,0.5 0.02,1 L0.98,1 Q0.87,0.5 0.98,0 Z";
const CHEMIN_HORIZONTAL = "M0,0.06 Q0.5,0.28 1,0.06 L1,1 L0,1 Z";

/** Le chemin SVG partagé : un <clipPath> pour découper, réutilisé pour le filet lumineux. */
export function FormeBarre() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
      <clipPath id="forme-barre" clipPathUnits="objectBoundingBox">
        <path d={CHEMIN_VERTICAL} />
      </clipPath>
      <clipPath id="forme-barre-mobile" clipPathUnits="objectBoundingBox">
        <path d={CHEMIN_HORIZONTAL} />
      </clipPath>
    </svg>
  );
}

function Filet({ chemin }: { chemin: string }) {
  return (
    <svg className="barre-filet" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
      <path d={chemin} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

const ressort = { type: "spring", stiffness: 260, damping: 30 } as const;

export function BarreIncurvee({ projet, textes, nature, chiffre, elements, actif, aller, theme, changerTheme }: Props) {
  const [ouverte, setOuverte] = useState(false);
  const [accordeon, setAccordeon] = useState<string | null>(null);
  const [tiroir, setTiroir] = useState(false);
  const reduire = useReducedMotion();

  const contenu = (deplie: boolean, surClic?: () => void) => (
    <>
      <div className="barre-haut">
        <span className="barre-logo" aria-hidden="true">{projet[0]}</span>
        {deplie && <Libelle i={0} texte={projet} classe="barre-projet" />}
      </div>

      <div className="barre-profil">
        <span className="barre-avatar" aria-hidden="true">
          {moi.initiale}
          <i />
        </span>
        {deplie && (
          <motion.div className="barre-qui" initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 }}>
            <b>{moi.prenom}</b>
            <span className="barre-badge">{nature}</span>
          </motion.div>
        )}
      </div>

      <nav className="barre-nav" aria-label={textes.sectionsAria}>
        <ul>
          {elements.map((el, i) => {
            const estActif = actif === el.id || el.enfants?.some((e) => e.id === actif);
            const ouvert = accordeon === el.id;
            return (
              <li key={el.id}>
                <button
                  type="button"
                  className={`barre-lien ${estActif ? "est-actif" : ""}`}
                  aria-current={estActif ? "true" : undefined}
                  aria-expanded={el.enfants && deplie ? ouvert : undefined}
                  title={deplie ? undefined : el.libelle}
                  onClick={() => {
                    aller(el.id);
                    if (el.enfants && deplie) setAccordeon(ouvert ? null : el.id);
                    surClic?.();
                  }}
                >
                  {estActif && <motion.span layoutId={surClic ? "pilule-mobile" : "pilule"} className="barre-pilule" transition={ressort} />}
                  <Icone nom={el.icone} />
                  {deplie && <Libelle i={i + 1} texte={el.libelle} />}
                  {deplie && el.enfants && <span className={`barre-fleche ${ouvert ? "est-ouverte" : ""}`} aria-hidden="true">›</span>}
                </button>
                <AnimatePresence initial={false}>
                  {deplie && el.enfants && ouvert && (
                    <motion.ul
                      className="barre-sous"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      {el.enfants.map((e) => (
                        <li key={e.id}>
                          <button type="button" className={actif === e.id ? "est-actif" : ""} onClick={() => { aller(e.id); surClic?.(); }}>
                            {e.libelle}
                          </button>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className={`barre-notice ${deplie ? "" : "est-repliee"}`}>
        <span className={`cristal ${reduire ? "" : "tourne"}`} aria-hidden="true"><i /></span>
        {deplie && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}>
            <b>{chiffre.valeur}</b>
            <p>{chiffre.libelle}</p>
          </motion.div>
        )}
      </div>

      <div className="barre-bas">
        <button type="button" className="barre-lien" onClick={changerTheme} title={deplie ? undefined : textes.changerTheme}>
          <Icone nom={theme === "sombre" ? "soleil" : "lune"} />
          {deplie && <Libelle i={elements.length + 1} texte={theme === "sombre" ? textes.themeClair : textes.themeSombre} />}
        </button>
        <Link to="/#projets" className="barre-lien" title={deplie ? undefined : textes.retourPortfolio}>
          <Icone nom="retour" />
          {deplie && <Libelle i={elements.length + 2} texte={textes.retourPortfolio} />}
        </Link>
      </div>
    </>
  );

  return (
    <>
      {/* Ordinateur : la barre verticale, dépliée au survol ou avec le bouton. */}
      <motion.aside
        className={`barre ${ouverte ? "est-ouverte" : ""}`}
        style={{ clipPath: "url(#forme-barre)" }}
        animate={{ width: ouverte ? 288 : 84 }}
        transition={reduire ? { duration: 0 } : ressort}
        onPointerEnter={(e) => e.pointerType === "mouse" && setOuverte(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setOuverte(false)}
        aria-label={textes.navAria(projet)}
      >
        <Filet chemin={CHEMIN_VERTICAL} />
        <button type="button" className="barre-bouton" onClick={() => setOuverte((o) => !o)} aria-expanded={ouverte} aria-label={ouverte ? textes.replier : textes.deplier}>
          <Icone nom={ouverte ? "replier" : "deplier"} />
        </button>
        {contenu(ouverte)}
      </motion.aside>

      {/* Téléphone : une barre courbée en bas, qui s'ouvre en tiroir. */}
      <div className="barre-mobile">
        <button type="button" className="barre-mobile-poignee" style={{ clipPath: "url(#forme-barre-mobile)" }} onClick={() => setTiroir(true)} aria-expanded={tiroir}>
          <Filet chemin={CHEMIN_HORIZONTAL} />
          <span>{elements.find((e) => e.id === actif || e.enfants?.some((x) => x.id === actif))?.libelle ?? projet}</span>
          <Icone nom="deplier" />
        </button>
        <AnimatePresence>
          {tiroir && (
            <>
              <motion.div className="barre-voile" onClick={() => setTiroir(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
              <motion.aside
                className="barre barre--tiroir"
                style={{ clipPath: "url(#forme-barre-mobile)" }}
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={reduire ? { duration: 0 } : ressort}
                aria-label={textes.navAria(projet)}
              >
                <Filet chemin={CHEMIN_HORIZONTAL} />
                {contenu(true, () => setTiroir(false))}
              </motion.aside>
            </>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

/** Un libellé qui apparaît en fondu, avec un petit décalage selon sa place dans la liste. */
function Libelle({ i, texte, classe }: { i: number; texte: string; classe?: string }) {
  return (
    <motion.span className={classe ?? "barre-libelle"} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
      {texte}
    </motion.span>
  );
}
