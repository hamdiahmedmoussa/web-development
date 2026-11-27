import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Polices hébergées avec le site : Bodoni Moda (titres, contrastée comme le fil d'un rasoir), Archivo (textes).
import "@fontsource-variable/bodoni-moda";
import "@fontsource-variable/bodoni-moda/opsz-italic.css";
import "@fontsource-variable/archivo";
import "./styles/variables.css";
import "./styles/global.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
