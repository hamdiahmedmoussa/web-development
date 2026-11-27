import { describe, expect, it } from "vitest";
import type { Horaires } from "../types";
import { creneauxDuJour, formaterMinutes } from "./creneaux";

const horaires: Horaires = { 0: ["09:00", "21:00"], 1: ["09:00", "21:00"], 2: ["09:00", "21:00"], 3: ["09:00", "21:00"], 4: ["09:00", "21:00"], 5: ["15:00", "21:00"], 6: null };

const mardi = new Date(2026, 11, 15);
const vendredi = new Date(2026, 11, 18);
const samedi = new Date(2026, 11, 19);

describe("creneauxDuJour", () => {
  it("commence à l'ouverture, toutes les 20 minutes", () => {
    const c = creneauxDuJour({ horaires, date: mardi, barbiers: ["abdi"], duree: 30 });
    expect(c[0].minutes).toBe(540);
    expect(c[1].minutes).toBe(560);
  });
  it("laisse le temps de finir avant la fermeture", () => {
    const c = creneauxDuJour({ horaires, date: mardi, barbiers: ["abdi"], duree: 60 });
    expect(c.at(-1)!.minutes + 60).toBeLessThanOrEqual(21 * 60);
  });
  it("le vendredi n'ouvre qu'à 15 h", () => {
    expect(creneauxDuJour({ horaires, date: vendredi, barbiers: ["abdi"], duree: 30 })[0].minutes).toBe(900);
  });
  it("aucun créneau un jour fermé", () => {
    expect(creneauxDuJour({ horaires, date: samedi, barbiers: ["abdi"], duree: 30 })).toEqual([]);
  });
  it("ferme les créneaux déjà passés aujourd'hui", () => {
    const c = creneauxDuJour({ horaires, date: mardi, barbiers: ["abdi", "moussa", "ilyas"], duree: 30, maintenant: 12 * 60 });
    expect(c.filter((x) => x.minutes < 12 * 60).every((x) => !x.libre)).toBe(true);
  });
  it("donne le même agenda à chaque visite", () => {
    const a = creneauxDuJour({ horaires, date: mardi, barbiers: ["abdi"], duree: 30 });
    const b = creneauxDuJour({ horaires, date: mardi, barbiers: ["abdi"], duree: 30 });
    expect(a).toEqual(b);
  });
});

describe("formaterMinutes", () => {
  it("écrit l'heure à la française", () => {
    expect(formaterMinutes(540)).toBe("9 h");
    expect(formaterMinutes(570)).toBe("9 h 30");
  });
});
