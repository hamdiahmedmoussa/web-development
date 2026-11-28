/*
  CONTACT
  Un seul geste : écrire sur WhatsApp. Le message est déjà commencé (le visiteur le complète).
  Le numéro reste écrit en clair, pour ceux qui préfèrent appeler.
*/
import { useContenu } from "../langue";

export function Contact() {
  const { moi, ui } = useContenu();
  const lien = `https://wa.me/${moi.whatsapp}?text=${encodeURIComponent(ui.contactMessage)}`;
  return (
    <div className="contact">
      <p className="contact__phrase">{ui.contactPhrase}</p>
      <a className="contact__bouton" href={lien} target="_blank" rel="noopener noreferrer">
        {ui.contactBouton}
        <span aria-hidden="true">→</span>
      </a>
      <p className="contact__numero">
        {ui.contactAppeler} <a href={`tel:+${moi.whatsapp}`}>{moi.whatsappLisible}</a>
      </p>
      <p className="contact__numero">
        {ui.contactEcrire} <a href={`mailto:${moi.email}`}>{moi.email}</a>
      </p>
    </div>
  );
}
