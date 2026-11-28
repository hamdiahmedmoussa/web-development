/*
  CONTACT
  Un seul geste : écrire sur WhatsApp. Le message est déjà commencé (le visiteur le complète).
  Le numéro reste écrit en clair, pour ceux qui préfèrent appeler.
*/
import { moi } from "../data";

const message = "Bonjour Hamdi, j'ai vu votre portfolio. J'ai une activité et je voudrais un site : ";

export function Contact() {
  const lien = `https://wa.me/${moi.whatsapp}?text=${encodeURIComponent(message)}`;
  return (
    <div className="contact">
      <p className="contact__phrase">
        Vous avez un commerce ou une activité ? Dites-moi ce que vous vendez : je vous réponds dans la journée, avec la formule qui vous convient.
      </p>
      <a className="contact__bouton" href={lien} target="_blank" rel="noopener noreferrer">
        Écrire sur WhatsApp
        <span aria-hidden="true">→</span>
      </a>
      <p className="contact__numero">
        ou appeler le <a href={`tel:+${moi.whatsapp}`}>{moi.whatsappLisible}</a>
      </p>
    </div>
  );
}
