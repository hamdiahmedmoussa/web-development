import type { InfosLivraison, Panier, Produit } from "../types";

/** 2500 → « 2 500 Fdj » (espace insécable, comme en français). */
export function formaterPrix(fdj: number): string {
  return `${new Intl.NumberFormat("fr-FR").format(fdj)} Fdj`;
}

/** Les lignes du panier, dans l'ordre de la carte, avec le sous-total de chaque ligne. */
export function lignesDuPanier(panier: Panier, produits: Produit[]) {
  return produits
    .filter((p) => (panier[p.id] ?? 0) > 0)
    .map((p) => ({ produit: p, quantite: panier[p.id], total: p.prix * panier[p.id] }));
}

export function totalDuPanier(panier: Panier, produits: Produit[]): number {
  return lignesDuPanier(panier, produits).reduce((somme, l) => somme + l.total, 0);
}

export function nombreArticles(panier: Panier): number {
  return Object.values(panier).reduce((somme, q) => somme + q, 0);
}

/**
 * Le message envoyé sur WhatsApp : la commande, le total et l'adresse,
 * pour que le restaurant puisse confirmer en une seule réponse.
 */
export function creerMessage(nom: string, panier: Panier, produits: Produit[], infos: InfosLivraison): string {
  const lignes = [`Bonjour ${nom} ! Je souhaite commander :`, ""];
  for (const l of lignesDuPanier(panier, produits)) {
    lignes.push(`• ${l.quantite} × ${l.produit.nom} (${formaterPrix(l.total)})`);
  }
  lignes.push("", `Total : ${formaterPrix(totalDuPanier(panier, produits))}, hors livraison`);
  lignes.push(`Livraison : ${infos.quartier}${infos.repere.trim() ? `, ${infos.repere.trim()}` : ""}`);
  lignes.push(`Prénom : ${infos.prenom.trim()}`);
  lignes.push("", "Pouvez-vous me confirmer le délai et les frais de livraison ? Merci !");
  return lignes.join("\n");
}

/** Lien wa.me qui ouvre WhatsApp avec le message déjà écrit. */
export function creerLienWhatsApp(numero: string, message: string): string {
  return `https://wa.me/${numero}?text=${encodeURIComponent(message)}`;
}
