import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./styles/base.css";
import "./styles/interface.css";
import "./styles/projets.css";
import "./styles/projet.css";

import { lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import App from "./App";

// La page d'un projet n'est chargée que si on l'ouvre : l'accueil (et sa scène 3D) reste aussi léger qu'avant.
const PageProjet = lazy(() => import("./projet/PageProjet").then((m) => ({ default: m.PageProjet })));

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route
          path="/projets/:id"
          element={
            <Suspense fallback={null}>
              <PageProjet />
            </Suspense>
          }
        />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
