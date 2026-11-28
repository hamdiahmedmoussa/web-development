/*
  LE PARCOURS
  Une frise : du lycée au premier stage. L'étape en cours brille en or,
  l'étape à venir est en pointillés. Sur ordinateur, la frise est horizontale ;
  sur téléphone, verticale.
*/
import { useContenu } from "../langue";

export function Parcours() {
  const { parcours, ui } = useContenu();
  return (
    <ol className="parcours">
      {parcours.map((e) => (
        <li
          key={e.titre}
          className={`jalon ${"maintenant" in e && e.maintenant ? "jalon--maintenant" : ""} ${"avenir" in e && e.avenir ? "jalon--avenir" : ""}`}
          aria-current={"maintenant" in e && e.maintenant ? "step" : undefined}
        >
          <span className="jalon__point" aria-hidden="true" />
          <p className="jalon__quand">
            {e.quand}
            {"maintenant" in e && e.maintenant && <span> · {ui.enCours}</span>}
          </p>
          <h3>{e.titre}</h3>
          <p className="jalon__lieu">{e.lieu}</p>
          {e.detail && <p className="jalon__detail">{e.detail}</p>}
        </li>
      ))}
    </ol>
  );
}
