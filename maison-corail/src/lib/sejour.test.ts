import { describe, expect, it } from "vitest";
import type { Chambre } from "../types";
import { creerMessage, dateDeDepart, devis, estLaSaison } from "./sejour";

const chambre: Chambre = { id: "jardin", nom: "Chambre Jardin", detail: "", places: 2, prixNuit: 28000, photo: "" };

describe("devis", () => {
  it("multiplie le prix de la nuit par le nombre de nuits", () => {
    expect(devis({ chambre, nuits: 2, personnes: 2, excursion: false }, 15000).total).toBe(56000);
  });
  it("ajoute l'excursion pour chaque personne", () => {
    expect(devis({ chambre, nuits: 2, personnes: 2, excursion: true }, 15000)).toEqual({ nuits: 56000, excursion: 30000, total: 86000 });
  });
});

describe("estLaSaison", () => {
  it("de novembre à février", () => {
    expect(estLaSaison(new Date(2026, 10, 1))).toBe(true);
    expect(estLaSaison(new Date(2027, 1, 28))).toBe(true);
  });
  it("pas en été", () => {
    expect(estLaSaison(new Date(2026, 6, 15))).toBe(false);
  });
});

describe("dateDeDepart", () => {
  it("passe au mois suivant", () => {
    expect(dateDeDepart("2026-11-30", 3)).toBe("2026-12-03");
  });
});

describe("creerMessage", () => {
  const message = creerMessage("Maison Corail", { chambre, arrivee: "2026-12-01", nuits: 2, personnes: 2, excursion: true }, 15000);
  it("résume la demande", () => {
    expect(message).toContain("• Chambre Jardin, 2 personnes");
    expect(message).toContain("(2 nuits)");
    expect(message).toContain("• Avec la sortie requins-baleines");
    expect(message.replace(/\s/g, " ")).toContain("Total estimé : 86 000 Fdj");
  });
  it("n'a jamais deux lignes vides de suite", () => {
    const sansExcursion = creerMessage("Maison Corail", { chambre, arrivee: "2026-12-01", nuits: 1, personnes: 1, excursion: false }, 15000);
    expect(sansExcursion).not.toContain("\n\n\n");
    expect(sansExcursion).toContain("(1 nuit)");
  });
});
