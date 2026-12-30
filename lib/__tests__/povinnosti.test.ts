import { describe, expect, it } from "vitest";
import { POLOZKY, POZNAMKY_SEKTOR, POZNAMKA_SME } from "@/content/povinnosti";

describe("content/povinnosti - kvalita dat", () => {
  it("každá položka má citaci, zdroj, platnost a obsah", () => {
    for (const p of POLOZKY) {
      expect(p.pravniZaklad, p.id).toMatch(/čl\.|příloha/);
      expect(p.zdrojUrl, p.id).toMatch(/^https:\/\//);
      expect(p.platiOd, p.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(p.shrnuti.length, p.id).toBeGreaterThan(20);
      expect(p.coUdelat.length, p.id).toBeGreaterThan(0);
      expect(p.nazev.length, p.id).toBeGreaterThan(3);
    }
  });

  it("ids jsou unikátní", () => {
    const ids = POLOZKY.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("odložené položky mají datum odkladu po datu platnosti", () => {
    for (const p of POLOZKY) {
      if (p.odlozenoNa) {
        expect(p.odlozenoNa > p.platiOd, p.id).toBe(true);
      }
    }
  });

  it("zákazy nejsou odložené", () => {
    for (const p of POLOZKY) {
      if (p.typ === "zakaz") expect(p.odlozenoNa, p.id).toBeUndefined();
    }
  });

  it("sektorové poznámky a SME poznámka existují", () => {
    expect(POZNAMKY_SEKTOR.finance).toContain("ČNB");
    expect(POZNAMKA_SME.length).toBeGreaterThan(20);
  });
});
