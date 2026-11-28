import { animate } from "motion";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { usePanier } from "../../context/PanierContext";
import { carte } from "../../data/carte";
import { formaterPrix } from "../../lib/commande";
import { photo } from "../../lib/photo";
import "./Carte.css";

/*
  LE MOMENT FORT DE LA PAGE
  Quand on ajoute une pizza, sa photo « vole » jusqu'au bouton « Ma commande ».
  Le client voit où est parti son article. Désactivé si « réduire les animations » est activé.
*/
function envolerVersPanier(image: HTMLImageElement) {
  const cible = document.getElementById("bouton-panier");
  if (!cible) return;
  const depart = image.getBoundingClientRect();
  const arrivee = cible.getBoundingClientRect();
  const copie = image.cloneNode() as HTMLImageElement;
  Object.assign(copie.style, {
    position: "fixed", left: `${depart.left}px`, top: `${depart.top}px`, width: `${depart.width}px`,
    height: `${depart.height}px`, borderRadius: "10px", objectFit: "cover", zIndex: "90", pointerEvents: "none", margin: "0",
  });
  document.body.append(copie);
  const dx = arrivee.left + arrivee.width / 2 - (depart.left + depart.width / 2);
  const dy = arrivee.top + arrivee.height / 2 - (depart.top + depart.height / 2);
  animate(copie, { x: [0, dx], y: [0, dy], scale: [1, 0.2], opacity: [1, 0.3] }, { duration: 0.6, ease: [0.5, 0, 0.75, 0] })
    .then(() => {
      copie.remove();
      animate(cible, { scale: [1.08, 1] }, { duration: 0.3 });
    });
}

export function Carte() {
  const [rubrique, setRubrique] = useState(carte[0].id);
  const { ajouter } = usePanier();
  const reduire = useReducedMotion();
  const active = carte.find((r) => r.id === rubrique)!;

  return (
    <section className="carte" id="carte" aria-labelledby="carte-titre">
      <div className="conteneur">
        <div className="carte-tete">
          <div>
            <h2 id="carte-titre">La carte</h2>
            <p className="carte-note">Carte et prix d’exemple pour la maquette, photos d’illustration.</p>
          </div>
          <div className="onglets" role="tablist" aria-label="Rubriques de la carte">
            {carte.map((r) => (
              <button key={r.id} type="button" role="tab" aria-selected={r.id === rubrique} onClick={() => setRubrique(r.id)}>
                {r.id === rubrique && <motion.span layoutId="onglet" className="onglet-fond" transition={{ duration: 0.25 }} />}
                <span>{r.nom}</span>
              </button>
            ))}
          </div>
        </div>

        <ul className="carte-liste" role="tabpanel" aria-label={active.nom}>
          {active.produits.map((p) => (
            <li key={p.id} className="produit">
              <img {...photo(p.photo, 320, "88px")} alt="" loading="lazy" />
              <div>
                <h3>{p.nom}</h3>
                <p>{p.detail}</p>
              </div>
              <div className="produit-achat">
                <span className="produit-prix">{formaterPrix(p.prix)}</span>
                <button
                  type="button"
                  onClick={(e) => {
                    ajouter(p.id);
                    const image = e.currentTarget.closest("li")?.querySelector("img");
                    if (image && !reduire) envolerVersPanier(image);
                  }}
                  aria-label={`Ajouter ${p.nom} à ma commande`}
                >
                  Ajouter
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
