import { describe, expect, it } from "vitest";
import type { Produit } from "../types";
import { creerLienWhatsApp, creerMessage, formaterPrix, nombreArticles, totalDuPanier } from "./commande";

const produits: Produit[] = [
  { id: "a", nom: "Margherita", detail: "", prix: 1500, photo: "" },
  { id: "b", nom: "Soda 33 cl", detail: "", prix: 300, photo: "" },
];

describe("panier", () => {
  it("additionne les lignes", () => {
    expect(totalDuPanier({ a: 2, b: 1 }, produits)).toBe(3300);
    expect(nombreArticles({ a: 2, b: 1 })).toBe(3);
  });
  it("ignore les produits retirés", () => {
    expect(totalDuPanier({ a: 0, b: 2 }, produits)).toBe(600);
  });
});

describe("formaterPrix", () => {
  it("sépare les milliers comme en français", () => {
    expect(formaterPrix(3300).replace(/\s/g, " ")).toBe("3 300 Fdj");
  });
});

describe("creerMessage", () => {
  const message = creerMessage("Allo Pizza", { a: 2, b: 1 }, produits, { prenom: " Amina ", quartier: "Héron", repere: "près de la pharmacie" });
  it("liste la commande et le total", () => {
    expect(message).toContain("• 2 × Margherita");
    expect(message.replace(/\s/g, " ")).toContain("Total : 3 300 Fdj");
  });
  it("donne l'adresse et le prénom sans espaces en trop", () => {
    expect(message).toContain("Livraison : Héron, près de la pharmacie");
    expect(message).toContain("Prénom : Amina");
  });
  it("s'encode dans le lien WhatsApp", () => {
    expect(creerLienWhatsApp("25377000000", "Bonjour !")).toBe("https://wa.me/25377000000?text=Bonjour%20!");
  });
});
