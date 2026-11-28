import NumberFlow from "@number-flow/react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { config } from "../../config";
import { chambres } from "../../data/maison";
import { creerMessage, dateDeDepart, devis, formaterDate } from "../../lib/sejour";
import "./Sejour.css";

const FDJ = { locales: "fr-FR", suffix: " Fdj" } as const;

/** Aujourd'hui + n jours, au format AAAA-MM-JJ, dans le fuseau du visiteur. */
function dansNJours(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() + n);
  const deux = (x: number) => String(x).padStart(2, "0");
  return `${d.getFullYear()}-${deux(d.getMonth() + 1)}-${deux(d.getDate())}`;
}

function Compteur(props: { libelle: string; valeur: number; min: number; max: number; unite: [string, string]; changer: (n: number) => void }) {
  const { libelle, valeur, min, max, unite, changer } = props;
  return (
    <div className="champ compteur">
      <span className="champ-libelle">{libelle}</span>
      <div>
        <button type="button" onClick={() => changer(valeur - 1)} disabled={valeur <= min} aria-label={`${libelle} : un de moins`}>−</button>
        <output><NumberFlow value={valeur} /> {valeur > 1 ? unite[1] : unite[0]}</output>
        <button type="button" onClick={() => changer(valeur + 1)} disabled={valeur >= max} aria-label={`${libelle} : un de plus`}>+</button>
      </div>
    </div>
  );
}

/** Le calculateur : chambre, dates, voyageurs et excursion. Le prix total se met à jour à chaque choix. */
export function Sejour() {
  const [chambreId, setChambreId] = useState(chambres[0].id);
  const [arrivee, setArrivee] = useState(() => dansNJours(7));
  const [nuits, setNuits] = useState(2);
  const [voyageurs, setVoyageurs] = useState(2);
  const [excursion, setExcursion] = useState(true);

  const chambre = chambres.find((c) => c.id === chambreId)!;
  const personnes = Math.min(voyageurs, chambre.places);
  const demande = { chambre, arrivee, nuits, personnes, excursion };
  const prix = devis(demande, config.excursionRequins);
  const lien = `https://wa.me/${config.whatsappReservations}?text=${encodeURIComponent(creerMessage(config.nom, demande, config.excursionRequins))}`;

  return (
    <section className="sejour" id="reserver" aria-labelledby="sejour-titre">
      <div className="conteneur sejour-grille">
        <div>
          <h2 id="sejour-titre">Calculer le prix de votre séjour</h2>
          <p className="sejour-intro">Petit-déjeuner compris. Aucun paiement en ligne : nous confirmons les disponibilités sur WhatsApp.</p>

          <div className="choix-chambre" role="radiogroup" aria-label="Chambre">
            {chambres.map((c) => (
              <button key={c.id} type="button" role="radio" aria-checked={c.id === chambreId} onClick={() => setChambreId(c.id)}>
                <b>{c.nom}</b>
                <span>{c.prixNuit.toLocaleString("fr-FR")} Fdj la nuit, {c.places} pers. max.</span>
              </button>
            ))}
          </div>

          <div className="champs">
            <label className="champ">
              <span className="champ-libelle">Arrivée</span>
              <input type="date" value={arrivee} min={dansNJours(0)} onChange={(e) => e.target.value && setArrivee(e.target.value)} />
            </label>
            <Compteur libelle="Nuits" valeur={nuits} min={1} max={14} unite={["nuit", "nuits"]} changer={setNuits} />
            <Compteur libelle="Voyageurs" valeur={personnes} min={1} max={chambre.places} unite={["personne", "personnes"]} changer={setVoyageurs} />
          </div>

          <label className="option">
            <input type="checkbox" checked={excursion} onChange={(e) => setExcursion(e.target.checked)} />
            <span>
              <b>Sortie requins-baleines</b>
              Environ 3 heures en bateau, masque et palmes fournis. {config.excursionRequins.toLocaleString("fr-FR")} Fdj par personne.
            </span>
          </label>
        </div>

        <aside className="devis" aria-live="polite">
          <p className="devis-chambre">{chambre.nom}</p>
          <p className="devis-dates">Du {formaterDate(arrivee)}<br />au {formaterDate(dateDeDepart(arrivee, nuits))}</p>
          <dl>
            <div><dt>{nuits} nuit{nuits > 1 ? "s" : ""}</dt><dd><NumberFlow value={prix.nuits} {...FDJ} /></dd></div>
            <AnimatePresence initial={false}>
              {excursion && (
                <motion.div key="excursion" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                  <dt>Requins-baleines × {personnes}</dt><dd><NumberFlow value={prix.excursion} {...FDJ} /></dd>
                </motion.div>
              )}
            </AnimatePresence>
            <div><dt>Petit-déjeuner</dt><dd>Compris</dd></div>
          </dl>
          <p className="devis-total"><span>Total</span><NumberFlow value={prix.total} {...FDJ} /></p>
          <a className="bouton bouton--corail" href={lien} target="_blank" rel="noopener noreferrer">Demander sur WhatsApp</a>
          <p className="devis-note">Annulation gratuite jusqu’à {config.annulationJours} jours avant l’arrivée.</p>
        </aside>
      </div>
    </section>
  );
}
