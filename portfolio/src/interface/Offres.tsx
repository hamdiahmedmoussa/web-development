/*
  LES OFFRES
  Les trois formules de création (Commandes au milieu, mise en avant), puis les abonnements
  et les options. Les prix viennent de `offres` (data.ts), recopiés de offre/offre.md.
  Le sélecteur de devise convertit tout ; NumberFlow anime chaque chiffre qui change.
  Le choix de devise est retenu dans le navigateur du visiteur (s'il le permet).
*/
import NumberFlow from "@number-flow/react";
import { useEffect, useState } from "react";
import { devises } from "../data";
import { useContenu, useLangue } from "../langue";
import { convertir, Devise, type CodeDevise } from "./Devise";

const CLE = "portfolio-devise";

/** La devise retenue ; sinon FDJ pour le site en français, dollar pour le site en anglais. */
function lireDevise(parDefaut: CodeDevise): CodeDevise {
  try {
    const v = localStorage.getItem(CLE);
    if (v && devises.some((d) => d.code === v)) return v as CodeDevise;
  } catch {
    // Stockage bloqué (navigation privée…) : devise par défaut.
  }
  return parDefaut;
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
  const { moi, offres, tauxEuroMisAJour, ui } = useContenu();
  const { langue } = useLangue();
  const parDefaut: CodeDevise = langue === "en" ? "USD" : "FDJ";
  const [devise, setDevise] = useState<CodeDevise>(() => lireDevise(parDefaut));

  // Le visiteur change de langue sans avoir choisi de devise : on suit la langue (FDJ ou dollar).
  useEffect(() => {
    setDevise(lireDevise(parDefaut));
  }, [parDefaut]);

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
            {o.enAvant && <p className="formule__repere">{ui.conseillee}</p>}
            <h3>{o.nom}</h3>
            <p className="formule__pour">{o.pourQui}</p>
            <p className="formule__prix">
              <Prix fdj={o.prix} devise={devise} />
              <s aria-label={ui.prixNormal}>
                <Prix fdj={o.prixNormal} devise={devise} />
              </s>
            </p>
            <p className="formule__delai">{ui.pret(o.delai)}</p>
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
          <h3>{ui.abonnement}</h3>
          <p className="offres__note">{ui.engagement}</p>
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
          <h3>{ui.enOption}</h3>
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
          <p className="offres__note">{ui.noteTaux(tauxEuroMisAJour, moi.prenom)}</p>
        </div>
      </div>
    </div>
  );
}
