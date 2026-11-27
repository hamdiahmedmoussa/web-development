import "./Commander.css";

/** Comment commander : trois étapes, dans l'ordre où le client les fait. */
const ETAPES = [
  { titre: "Choisissez vos pizzas", texte: "Ajoutez-les depuis la carte. Le total se calcule tout seul dans « Ma commande »." },
  { titre: "Envoyez sur WhatsApp", texte: "Indiquez votre prénom et votre quartier : le message part tout prêt, vous n’avez rien à écrire." },
  { titre: "Nous confirmons et livrons", texte: "Nous vous répondons avec le délai et les frais de livraison, puis nous vous livrons." },
];

export function Commander() {
  return (
    <section className="commander conteneur" id="commander" aria-labelledby="commander-titre">
      <h2 id="commander-titre">Commander en trois étapes</h2>
      <ol>
        {ETAPES.map((e, i) => (
          <li key={e.titre}>
            <span className="commander-numero" aria-hidden="true">{i + 1}</span>
            <h3>{e.titre}</h3>
            <p>{e.texte}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
