import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Police hébergée avec le site : Bricolage Grotesque, chaleureuse et un peu irrégulière, pour tout le texte.
import "@fontsource-variable/bricolage-grotesque/wdth.css";
import "./styles/variables.css";
import "./styles/global.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
