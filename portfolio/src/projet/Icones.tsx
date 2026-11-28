/* Les icônes de la barre : de simples traits SVG, qui prennent la couleur du texte. */
export type NomIcone =
  | "apercu" | "fonctions" | "stack" | "resultats" | "code" | "demo"
  | "soleil" | "lune" | "retour" | "deplier" | "replier";

const TRACES: Record<NomIcone, string> = {
  apercu: "M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6Z M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z",
  fonctions: "M4 6h16 M4 12h16 M4 18h10",
  stack: "M12 3 3 8l9 5 9-5-9-5Z M3 13l9 5 9-5",
  resultats: "M4 20V10 M10 20V4 M16 20v-7 M22 20H2",
  code: "m8 8-5 4 5 4 M16 8l5 4-5 4 M14 5l-4 14",
  demo: "M14 4h6v6 M20 4l-9 9 M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5",
  soleil: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z M12 2v2 M12 20v2 M4.9 4.9l1.4 1.4 M17.7 17.7l1.4 1.4 M2 12h2 M20 12h2 M4.9 19.1l1.4-1.4 M17.7 6.3l1.4-1.4",
  lune: "M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z",
  retour: "M10 6 4 12l6 6 M4 12h16",
  deplier: "m9 6 6 6-6 6",
  replier: "m15 6-6 6 6 6",
};

export function Icone({ nom }: { nom: NomIcone }) {
  return (
    <svg className="icone" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={TRACES[nom]} />
    </svg>
  );
}
