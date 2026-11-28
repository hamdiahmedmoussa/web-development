import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Polices hébergées avec le site : Gloock (titres, serif au caractère marqué), Jost (textes, géométrique et élégante).
import "@fontsource/gloock";
import "@fontsource-variable/jost";
import "./styles/variables.css";
import "./styles/global.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
