/*
  LA PAGE D'UN PROJET (/projets/:id)
  Les textes viennent de `projets` et `details` dans src/data.ts.
  Si `barre` est vrai : la barre latérale incurvée, avec un « scroll spy » (l'élément actif
  suit la section visible à l'écran). Sinon : une page simple, plein écran.
*/
import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router";
import { useContenu } from "../langue";
import { srcSet } from "../lib-images";
import { BarreIncurvee, FormeBarre, type Element } from "./BarreIncurvee";

const DEPOT = "https://github.com/hamdiahmedmoussa/web-development/tree/claude/bonsoir-dfiqdz";

export function PageProjet() {
  const { details, projets, ui } = useContenu();
  const t = ui.projet;
  const { id = "" } = useParams();
  const projet = projets.find((p) => p.id === id);
  const detail = details[id];
  const [actif, setActif] = useState("apercu");
  const [theme, setTheme] = useState<"sombre" | "clair">("sombre");

  const elements = useMemo<Element[]>(
    () =>
      detail
        ? [
            { id: "apercu", libelle: t.apercu, icone: "apercu" },
            {
              id: "fonctionnalites", libelle: t.fonctionnalites, icone: "fonctions",
              enfants: detail.fonctionnalites.map((f, i) => ({ id: `fonction-${i + 1}`, libelle: f.titre })),
            },
            { id: "stack", libelle: t.stack, icone: "stack" },
            { id: "resultats", libelle: t.verifie, icone: "resultats" },
            { id: "code", libelle: t.code, icone: "code" },
            { id: "demo", libelle: t.demo, icone: "demo" },
          ]
        : [],
    [detail, t],
  );

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = projet ? t.titre(projet.nom) : t.introuvableTitre;
  }, [projet, t]);

  // Scroll spy : la section qui traverse le haut du tiers de l'écran devient active.
  useEffect(() => {
    const observateur = new IntersectionObserver(
      (entrees) => {
        for (const e of entrees) if (e.isIntersecting) setActif(e.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    document.querySelectorAll(".page-projet [data-section]").forEach((s) => observateur.observe(s));
    return () => observateur.disconnect();
  }, [id]);

  if (!projet || !detail) {
    return (
      <main className="page-projet introuvable">
        <h1>{t.introuvable}</h1>
        <Link to="/#projets">{t.retourPortfolio}</Link>
      </main>
    );
  }

  const aller = (cible: string) => {
    const bloc = document.getElementById(cible);
    if (!bloc) return;
    const doux = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    bloc.scrollIntoView({ behavior: doux ? "smooth" : "auto", block: "start" });
  };

  const nature = projet.nature === "concept" ? t.natureConcept : t.natureVrai;

  return (
    <div className={`page-projet theme-${theme} ${detail.barre ? "avec-barre" : "plein-ecran"}`}>
      <FormeBarre />
      {detail.barre ? (
        <BarreIncurvee
          projet={projet.nom}
          textes={t}
          nature={nature}
          chiffre={detail.chiffre}
          elements={elements}
          actif={actif}
          aller={aller}
          theme={theme}
          changerTheme={() => setTheme((t) => (t === "sombre" ? "clair" : "sombre"))}
        />
      ) : (
        <header className="projet-entete">
          <Link to="/#projets">← {t.retourPortfolio}</Link>
          <button type="button" onClick={() => setTheme((t) => (t === "sombre" ? "clair" : "sombre"))}>
            {theme === "sombre" ? t.themeClair : t.themeSombre}
          </button>
        </header>
      )}

      <main className="projet-contenu">
        <section id="apercu" data-section className="projet-intro">
          <p className="mono">{nature} · {projet.metier}</p>
          <h1>{projet.nom}</h1>
          <p className="projet-lead">{projet.resume}</p>
          <figure>
            <img src={projet.image} srcSet={srcSet(projet.image)} sizes="(max-width: 760px) 100vw, 1000px" alt={ui.altCapture(projet.nom)} width={1200} height={750} />
          </figure>
        </section>

        <section id="fonctionnalites" data-section>
          <h2>{t.fonctionnalites}</h2>
          <ol className="fonctions">
            {detail.fonctionnalites.map((f, i) => (
              <li key={f.titre} id={`fonction-${i + 1}`} data-section>
                <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                <h3>{f.titre}</h3>
                <p>{f.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="stack" data-section>
          <h2>{t.stack}</h2>
          <ul className="puces-stack">{detail.stack.map((s) => <li key={s}>{s}</li>)}</ul>
        </section>

        <section id="resultats" data-section>
          <h2>{t.verifie}</h2>
          <p className="grand-chiffre"><b>{detail.chiffre.valeur}</b> {detail.chiffre.libelle}</p>
          <ul className="verifie">{detail.verifie.map((v) => <li key={v}>{v}</li>)}</ul>
        </section>

        <section id="code" data-section>
          <h2>{t.code}</h2>
          <p>{t.codePublic} <code>{detail.dossier}/</code></p>
          <a className="bouton-or" href={`${DEPOT}/${detail.dossier}`} target="_blank" rel="noopener noreferrer">{t.voirCode}</a>
        </section>

        <section id="demo" data-section>
          <h2>{t.demo}</h2>
          {projet.lien ? (
            <a className="bouton-or" href={projet.lien} target="_blank" rel="noopener noreferrer">{t.ouvrirSite}</a>
          ) : (
            <p>{t.pasEnLigne} <code>{detail.dossier}/</code></p>
          )}
        </section>
      </main>
    </div>
  );
}
