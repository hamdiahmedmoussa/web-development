import NumberFlow from "@number-flow/react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { config } from "../../config";
import { usePanier } from "../../context/PanierContext";
import { tousLesProduits } from "../../data/carte";
import { creerLienWhatsApp, creerMessage, lignesDuPanier, totalDuPanier } from "../../lib/commande";
import { photo } from "../../lib/photo";
import "./Panier.css";

const NOMBRE_FDJ = { locales: "fr-FR", suffix: " Fdj" } as const;

/** Le tiroir « Ma commande » : le détail, l'adresse de livraison et l'envoi sur WhatsApp. */
export function Panier() {
  const { panier, ajouter, retirer, ouvert, fermer } = usePanier();
  const [infos, setInfos] = useState({ prenom: "", quartier: "", repere: "" });
  const fermerRef = useRef<HTMLButtonElement>(null);

  const lignes = lignesDuPanier(panier, tousLesProduits);
  const total = totalDuPanier(panier, tousLesProduits);
  const pret = lignes.length > 0 && infos.prenom.trim() !== "" && infos.quartier !== "";
  const message = creerMessage(config.nom, panier, tousLesProduits, infos);

  // Échap ferme le tiroir, et la page derrière ne défile plus.
  useEffect(() => {
    if (!ouvert) return;
    fermerRef.current?.focus();
    document.documentElement.style.overflow = "hidden";
    const touche = (e: KeyboardEvent) => e.key === "Escape" && fermer();
    window.addEventListener("keydown", touche);
    return () => {
      window.removeEventListener("keydown", touche);
      document.documentElement.style.overflow = "";
    };
  }, [ouvert, fermer]);

  return (
    <AnimatePresence>
      {ouvert && (
        <>
          <motion.div key="voile" className="voile" onClick={fermer} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.aside
            key="tiroir"
            className="tiroir"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tiroir-titre"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
          >
            <header className="tiroir-tete">
              <h2 id="tiroir-titre">Ma commande</h2>
              <button ref={fermerRef} type="button" className="tiroir-fermer" onClick={fermer} aria-label="Fermer">×</button>
            </header>

            <div className="tiroir-corps">
              {lignes.length === 0 ? (
                <p className="tiroir-vide">Votre commande est vide. Ajoutez une pizza depuis la carte.</p>
              ) : (
                <ul className="tiroir-lignes">
                  {lignes.map((l) => (
                    <li key={l.produit.id}>
                      <img {...photo(l.produit.photo, 160, "52px")} alt="" />
                      <div>
                        <b>{l.produit.nom}</b>
                        <small><NumberFlow value={l.total} {...NOMBRE_FDJ} /></small>
                      </div>
                      <div className="quantite">
                        <button type="button" onClick={() => retirer(l.produit.id)} aria-label={`Retirer une ${l.produit.nom}`}>−</button>
                        <NumberFlow value={l.quantite} />
                        <button type="button" onClick={() => ajouter(l.produit.id)} aria-label={`Ajouter une ${l.produit.nom}`}>+</button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              {lignes.length > 0 && (
                <form className="tiroir-formulaire" onSubmit={(e) => e.preventDefault()}>
                  <label>
                    Prénom
                    <input value={infos.prenom} onChange={(e) => setInfos({ ...infos, prenom: e.target.value })} autoComplete="given-name" required />
                  </label>
                  <label>
                    Quartier
                    <select value={infos.quartier} onChange={(e) => setInfos({ ...infos, quartier: e.target.value })} required>
                      <option value="">Choisir…</option>
                      {config.quartiers.map((q) => <option key={q}>{q}</option>)}
                    </select>
                  </label>
                  <label className="large">
                    Repère pour le livreur <span>(facultatif)</span>
                    <input value={infos.repere} onChange={(e) => setInfos({ ...infos, repere: e.target.value })} placeholder="Ex. : près de la pharmacie, immeuble bleu" />
                  </label>
                </form>
              )}
            </div>

            <footer className="tiroir-pied">
              <p className="tiroir-total">
                <span>Total</span>
                <NumberFlow value={total} {...NOMBRE_FDJ} />
              </p>
              <p className="tiroir-note">Frais de livraison confirmés sur WhatsApp.</p>
              <a
                className={`bouton bouton--plein ${pret ? "" : "est-inactif"}`}
                href={pret ? creerLienWhatsApp(config.whatsappCommandes, message) : undefined}
                aria-disabled={!pret}
                target="_blank"
                rel="noopener noreferrer"
              >
                Envoyer la commande sur WhatsApp
              </a>
              {lignes.length > 0 && !pret && <p className="tiroir-note">Indiquez votre prénom et votre quartier pour envoyer.</p>}
            </footer>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
