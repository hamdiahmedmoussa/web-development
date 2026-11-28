import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Polices hébergées avec le site : Young Serif (titres, ronde et chaleureuse), Onest (textes, nette et ronde).
import "@fontsource/young-serif";
import "@fontsource-variable/onest";
import "./styles/variables.css";
import "./styles/global.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
