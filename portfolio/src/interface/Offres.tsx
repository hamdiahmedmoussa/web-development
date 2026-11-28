/*
  LES OFFRES
  Les trois formules de création (Commandes au milieu, mise en avant), puis les abonnements
  et les options. Les prix viennent de `offres` (data.ts), recopiés de offre/offre.md.
  Le sélecteur de devise convertit tout ; NumberFlow anime chaque chiffre qui change.
  Le choix de devise est retenu dans le navigateur du visiteur (s'il le permet).
*/
import NumberFlow from "@number-flow/react";
import { useState } from "react";
import { devises, moi, offres, tauxEuroMisAJour } from "../data";
import { convertir, Devise, type CodeDevise } from "./Devise";

const CLE = "portfolio-devise";

function lireDevise(): CodeDevise {
  try {
    const v = localStorage.getItem(CLE);
    if (v && devises.some((d) => d.code === v)) return v as CodeDevise;
  } catch {
    // Stockage bloqué (navigation privée…) : on reste en FDJ.
  }
  return "FDJ";
}

/** Un prix animé, dans la devise choisie. « ≈ » devant les prix convertis : ce sont des arrondis. */
function Prix({ fdj, devise, className }: { fdj: number; devise: CodeDevise; className?: string }) {
  const symbole = devises.find((d) => d.code === devise)!.symbole;
  return (
    <NumberFlow
      className={className}
      value={convertir(fdj, devise)}
      locales="fr-FR"
      format={{ maximumFractionDigits: 0 }}
      prefix={devise === "FDJ" ? "" : "≈ "}
      suffix={` ${symbole}`}
    />
  );
}

export function Offres() {
  const [devise, setDevise] = useState<CodeDevise>(lireDevise);

  function changer(c: CodeDevise) {
    setDevise(c);
    try {
      localStorage.setItem(CLE, c);
    } catch {
      // Pas grave : le choix ne sera simplement pas retenu.
    }
  }

  return (
    <div className="offres">
      <div className="offres__entete">
        <p className="offres__condition">{offres.conditionLancement}</p>
        <Devise valeur={devise} changer={changer} />
      </div>

      <ol className="offres__formules">
        {offres.creation.map((o) => (
          <li key={o.nom} className={`formule ${o.enAvant ? "formule--avant" : ""}`}>
            {o.enAvant && <p className="formule__repere">Celle que je conseille aux commerces</p>}
            <h3>{o.nom}</h3>
            <p className="formule__pour">{o.pourQui}</p>
            <p className="formule__prix">
              <Prix fdj={o.prix} devise={devise} />
              <s aria-label="prix normal">
                <Prix fdj={o.prixNormal} devise={devise} />
              </s>
            </p>
            <p className="formule__delai">Prêt en {o.delai} après réception de vos photos</p>
            <ul>
              {o.inclus.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <p className="offres__paiement">{offres.paiement}</p>

      <div className="offres__suite">
        <div>
          <h3>Abonnement mensuel</h3>
          <p className="offres__note">Engagement de 3 mois, puis sans engagement.</p>
          <ul className="offres__lignes">
            {offres.abonnements.map((a) => (
              <li key={a.nom}>
                <span>
                  <strong>{a.nom}</strong> {a.detail}
                </span>
                <Prix fdj={a.prix} devise={devise} className="offres__montant" />
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>En option</h3>
          <ul className="offres__lignes">
            {offres.options.map((a) => (
              <li key={a.nom}>
                <span>
                  <strong>{a.nom}</strong>
                </span>
                <Prix fdj={a.prix} devise={devise} className="offres__montant" />
              </li>
            ))}
          </ul>
          <p className="offres__note">
            Prix fixés en FDJ. Dollar : taux officiel (1 $ = 177,721 FDJ). Euro : taux indicatif de {tauxEuroMisAJour}. Une seule personne à
            contacter : {moi.prenom}, sur WhatsApp.
          </p>
        </div>
      </div>
    </div>
  );
}
