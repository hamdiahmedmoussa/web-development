import type { Demande } from "../types";

/** 86000 → « 86 000 Fdj » */
export function formaterPrix(fdj: number): string {
  return `${new Intl.NumberFormat("fr-FR").format(fdj)} Fdj`;
}

/** Les requins-baleines sont dans le golfe de Tadjourah de novembre à février. */
export function estLaSaison(date: Date): boolean {
  const mois = date.getMonth(); // 0 = janvier
  return mois >= 10 || mois <= 1;
}

/** "2026-12-01" + 2 nuits → "2026-12-03" (calcul à midi pour éviter les changements d'heure). */
export function dateDeDepart(arrivee: string, nuits: number): string {
  const d = new Date(`${arrivee}T12:00:00`);
  d.setDate(d.getDate() + nuits);
  return d.toISOString().slice(0, 10);
}

/** "2026-12-01" → « mardi 1 décembre » */
export function formaterDate(iso: string): string {
  return new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long" }).format(new Date(`${iso}T12:00:00`));
}

/** Le prix du séjour : les nuits, plus la sortie requins-baleines pour chaque personne si elle est choisie. */
export function devis(d: Pick<Demande, "chambre" | "nuits" | "personnes" | "excursion">, prixExcursion: number) {
  const nuits = d.chambre.prixNuit * d.nuits;
  const excursion = d.excursion ? prixExcursion * d.personnes : 0;
  return { nuits, excursion, total: nuits + excursion };
}

/** Le message WhatsApp : tout ce qu'il faut pour confirmer les disponibilités en une réponse. */
export function creerMessage(nom: string, d: Demande, prixExcursion: number): string {
  const lignes = [
    `Bonjour ${nom} ! Je souhaite réserver :`,
    "",
    `• ${d.chambre.nom}, ${d.personnes} personne${d.personnes > 1 ? "s" : ""}`,
    `• Du ${formaterDate(d.arrivee)} au ${formaterDate(dateDeDepart(d.arrivee, d.nuits))} (${d.nuits} nuit${d.nuits > 1 ? "s" : ""})`,
  ];
  if (d.excursion) lignes.push("• Avec la sortie requins-baleines");
  lignes.push(`• Total estimé : ${formaterPrix(devis(d, prixExcursion).total)}`, "", "Pouvez-vous me confirmer les disponibilités ? Merci !");
  return lignes.join("\n");
}
