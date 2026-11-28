import NumberFlow from "@number-flow/react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { config } from "../../config";
import { barbiers, prestations } from "../../data/salon";
import { useMaintenant } from "../../hooks/useMaintenant";
import { creneauxDuJour, formaterMinutes } from "../../lib/creneaux";
import { heureLocale } from "../../lib/horaires";
import "./Reservation.css";

const NB_JOURS = 6;
const nomDuJour = (d: Date, i: number) =>
  i === 0 ? "Aujourd’hui" : i === 1 ? "Demain" : new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric" }).format(d);

/** Réserver en trois étapes : prestations, barbier, jour et heure. Le récapitulatif se met à jour en direct. */
export function Reservation() {
  const maintenant = useMaintenant();
  const [choix, setChoix] = useState<string[]>(["degrade"]);
  const [barbier, setBarbier] = useState("tous");
  const [jour, setJour] = useState(0);
  const [heure, setHeure] = useState<number | null>(null);

  // la liste des jours ne change qu'à minuit, pas à chaque minute
  const aujourdhui = maintenant.toDateString();
  const jours = useMemo(() => {
    const d = new Date(aujourdhui);
    return Array.from({ length: NB_JOURS }, (_, i) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + i));
  }, [aujourdhui]);
  const choisies = prestations.filter((p) => choix.includes(p.id));
  const total = choisies.reduce((s, p) => s + p.prix, 0);
  const duree = choisies.reduce((s, p) => s + p.duree, 0);
  const creneaux = creneauxDuJour({
    horaires: config.horaires,
    date: jours[jour],
    barbiers: barbier === "tous" ? barbiers.map((b) => b.id) : [barbier],
    duree: Math.max(duree, 20),
    maintenant: jour === 0 ? heureLocale(maintenant, config.fuseau).minutes : undefined,
  });
  const creneau = creneaux.find((c) => c.minutes === heure && c.libre);
  const avec = creneau ? barbiers.find((b) => b.id === creneau.barbier)?.nom : undefined;

  const basculer = (id: string) => {
    setHeure(null);
    setChoix((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));
  };

  const message = [
    `Bonjour ${config.nom} ! Je souhaite réserver :`,
    "",
    ...choisies.map((p) => `• ${p.nom} (${p.duree} min)`),
    creneau && avec ? `• ${nomDuJour(jours[jour], jour)} à ${formaterMinutes(creneau.minutes)}, avec ${avec}` : "",
    "",
    "Merci de me confirmer !",
  ].filter((l, i, t) => l !== "" || t[i - 1] !== "").join("\n");

  return (
    <section className="reservation" id="reserver" aria-labelledby="reservation-titre">
      <div className="conteneur reservation-grille">
        <div>
          <h2 id="reservation-titre">Tarifs et réservation</h2>
          <p className="doux">Choisissez une ou plusieurs prestations, un barbier et un horaire libre.</p>

          <fieldset>
            <legend><span aria-hidden="true">1</span> Prestations</legend>
            <ul className="prestations">
              {prestations.map((p) => {
                const actif = choix.includes(p.id);
                return (
                  <li key={p.id}>
                    <button type="button" aria-pressed={actif} onClick={() => basculer(p.id)}>
                      <span className="coche" aria-hidden="true">{actif ? "✓" : "+"}</span>
                      <span className="quoi"><b>{p.nom}</b><small>{p.detail}</small></span>
                      <span className="combien"><b>{p.prix.toLocaleString("fr-FR")} Fdj</b><small>{p.duree} min</small></span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </fieldset>

          <fieldset>
            <legend><span aria-hidden="true">2</span> Barbier</legend>
            <div className="puces">
              {[{ id: "tous", nom: "Le premier disponible" }, ...barbiers].map((b) => (
                <button key={b.id} type="button" aria-pressed={barbier === b.id} onClick={() => { setBarbier(b.id); setHeure(null); }}>
                  {barbier === b.id && <motion.span layoutId="puce-barbier" className="puce-fond" transition={{ duration: 0.25 }} />}
                  <span>{b.nom}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend><span aria-hidden="true">3</span> Jour et heure</legend>
            <div className="puces">
              {jours.map((d, i) => (
                <button key={i} type="button" aria-pressed={jour === i} onClick={() => { setJour(i); setHeure(null); }}>
                  {jour === i && <motion.span layoutId="puce-jour" className="puce-fond" transition={{ duration: 0.25 }} />}
                  <span className="jour">{nomDuJour(d, i)}</span>
                </button>
              ))}
            </div>
            {choix.length === 0 ? (
              <p className="doux aide">Choisissez d’abord une prestation.</p>
            ) : creneaux.some((c) => c.libre) ? (
              <div className="heures" role="group" aria-label="Horaires disponibles">
                {creneaux.map((c) => (
                  <button key={c.minutes} type="button" disabled={!c.libre} aria-pressed={heure === c.minutes} onClick={() => setHeure(c.minutes)}>
                    {formaterMinutes(c.minutes)}
                  </button>
                ))}
              </div>
            ) : (
              <p className="doux aide">Plus de créneau libre ce jour-là. Essayez le lendemain.</p>
            )}
          </fieldset>
        </div>

        <aside className="recap" aria-live="polite">
          <p className="recap-titre">Récapitulatif</p>
          <ul>
            {choisies.map((p) => <li key={p.id}><span>{p.nom}</span><span>{p.prix.toLocaleString("fr-FR")} Fdj</span></li>)}
            {choisies.length === 0 && <li className="doux">Aucune prestation</li>}
          </ul>
          <p className="recap-total"><span>Total</span><NumberFlow value={total} locales="fr-FR" suffix=" Fdj" /></p>
          <p className="recap-duree">Durée : <NumberFlow value={duree} suffix=" min" /></p>
          <p className="recap-quand">
            {creneau && avec ? <>{nomDuJour(jours[jour], jour)} à <b>{formaterMinutes(creneau.minutes)}</b>, avec <b>{avec}</b></> : "Choisissez un horaire."}
          </p>
          <a
            className={`bouton bouton--laiton ${creneau ? "" : "est-inactif"}`}
            href={creneau ? `https://wa.me/${config.whatsappReservations}?text=${encodeURIComponent(message)}` : undefined}
            aria-disabled={!creneau}
            target="_blank"
            rel="noopener noreferrer"
          >
            Réserver sur WhatsApp
          </a>
        </aside>
      </div>
    </section>
  );
}
