/*
  LA PAGE D'UN PROJET (/projets/:id)
  Les textes viennent de `projets` et `details` dans src/data.ts.
  Si `barre` est vrai : la barre latérale incurvée, avec un « scroll spy » (l'élément actif
  suit la section visible à l'écran). Sinon : une page simple, plein écran.
*/
import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router";
import { details, projets } from "../data";
import { BarreIncurvee, FormeBarre, type Element } from "./BarreIncurvee";

const DEPOT = "https://github.com/hamdiahmedmoussa/web-development/tree/claude/bonsoir-dfiqdz";

export function PageProjet() {
  const { id = "" } = useParams();
  const projet = projets.find((p) => p.id === id);
  const detail = details[id];
  const [actif, setActif] = useState("apercu");
  const [theme, setTheme] = useState<"sombre" | "clair">("sombre");

  const elements = useMemo<Element[]>(
    () =>
      detail
        ? [
            { id: "apercu", libelle: "Aperçu", icone: "apercu" },
            {
              id: "fonctionnalites", libelle: "Fonctionnalités", icone: "fonctions",
              enfants: detail.fonctionnalites.map((f, i) => ({ id: `fonction-${i + 1}`, libelle: f.titre })),
            },
            { id: "stack", libelle: "Stack technique", icone: "stack" },
            { id: "resultats", libelle: "Ce qui est vérifié", icone: "resultats" },
            { id: "code", libelle: "Code source", icone: "code" },
            { id: "demo", libelle: "Démo", icone: "demo" },
          ]
        : [],
    [detail],
  );

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = projet ? `${projet.nom} · Projet de Hamdi` : "Projet introuvable";
  }, [projet]);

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
        <h1>Ce projet n’existe pas.</h1>
        <Link to="/#projets">Retour au portfolio</Link>
      </main>
    );
  }

  const aller = (cible: string) => {
    const bloc = document.getElementById(cible);
    if (!bloc) return;
    const doux = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    bloc.scrollIntoView({ behavior: doux ? "smooth" : "auto", block: "start" });
  };

  const nature = projet.nature === "concept" ? "Projet concept" : "Vrai commerce";

  return (
    <div className={`page-projet theme-${theme} ${detail.barre ? "avec-barre" : "plein-ecran"}`}>
      <FormeBarre />
      {detail.barre ? (
        <BarreIncurvee
          projet={projet.nom}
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
          <Link to="/#projets">← Retour au portfolio</Link>
          <button type="button" onClick={() => setTheme((t) => (t === "sombre" ? "clair" : "sombre"))}>
            {theme === "sombre" ? "Thème clair" : "Thème sombre"}
          </button>
        </header>
      )}

      <main className="projet-contenu">
        <section id="apercu" data-section className="projet-intro">
          <p className="mono">{nature} · {projet.metier}</p>
          <h1>{projet.nom}</h1>
          <p className="projet-lead">{projet.resume}</p>
          <figure>
            <img src={projet.image} alt={`Page d’accueil du site ${projet.nom}`} width={1200} height={750} />
          </figure>
        </section>

        <section id="fonctionnalites" data-section>
          <h2>Fonctionnalités</h2>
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
          <h2>Stack technique</h2>
          <ul className="puces-stack">{detail.stack.map((s) => <li key={s}>{s}</li>)}</ul>
        </section>

        <section id="resultats" data-section>
          <h2>Ce qui est vérifié</h2>
          <p className="grand-chiffre"><b>{detail.chiffre.valeur}</b> {detail.chiffre.libelle}</p>
          <ul className="verifie">{detail.verifie.map((v) => <li key={v}>{v}</li>)}</ul>
        </section>

        <section id="code" data-section>
          <h2>Code source</h2>
          <p>Le code est public, dans le dossier <code>{detail.dossier}/</code> de mon dépôt GitHub.</p>
          <a className="bouton-or" href={`${DEPOT}/${detail.dossier}`} target="_blank" rel="noopener noreferrer">Voir le code sur GitHub</a>
        </section>

        <section id="demo" data-section>
          <h2>Démo</h2>
          {projet.lien ? (
            <a className="bouton-or" href={projet.lien} target="_blank" rel="noopener noreferrer">Ouvrir le site en ligne</a>
          ) : (
            <p>Pas encore en ligne. Le site tourne en local avec <code>npm run dev</code> dans le dossier <code>{detail.dossier}/</code>.</p>
          )}
        </section>
      </main>
    </div>
  );
}
