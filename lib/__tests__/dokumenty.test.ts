import { describe, expect, it } from "vitest";
import {
  smerniceAI,
  registrNastroju,
  oznameniCl50,
  zaznamSkoleni,
  vsechnyDokumenty,
  type Dokument,
} from "@/lib/dokumenty";
import { classify } from "@/lib/engine";
import { VYCHOZI_ODPOVEDI } from "@/content/otazky";
import { PRAVNI_STAV_KE_DNI } from "@/content/meta";
import type { Answers } from "@/lib/types";

const zaklad: Answers = { ...VYCHOZI_ODPOVEDI, pouzivaAI: true };

const celyText = (d: Dokument) =>
  d.bloky
    .map((b) => {
      if (b.typ === "zlom") return "";
      if ("text" in b) return b.text;
      if (b.typ === "panel") return [b.stitek ?? "", ...b.radky].join(" ");
      if ("polozky" in b) return b.polozky.join(" ");
      return [b.hlavicka.join(" "), ...b.radky.map((r) => r.join(" "))].join(" ");
    })
    .join("\n");

describe("dokumenty - buildery", () => {
  it("každý dokument má disclaimer a právní stav ke dni", () => {
    const a = { ...zaklad, zamestnanciPouzivajiAI: true, chatbotProZakazniky: true };
    const v = classify(a);
    for (const d of vsechnyDokumenty(a, v)) {
      const t = celyText(d);
      expect(t, d.nazevSouboru).toContain("právní posouzení"); // disclaimer
      expect(t, d.nazevSouboru).toContain(PRAVNI_STAV_KE_DNI.split("-")[0]); // rok
      expect(d.titulek.length).toBeGreaterThan(5);
      expect(d.nazevSouboru).toMatch(/\.docx$/);
    }
  });

  it("směrnice obsahuje sekci AI gramotnosti jen se zaměstnanci", () => {
    const se = celyText(
      smerniceAI({ ...zaklad, zamestnanciPouzivajiAI: true }, classify({ ...zaklad, zamestnanciPouzivajiAI: true }))
    );
    const bez = celyText(smerniceAI(zaklad, classify(zaklad)));
    expect(se).toContain("gramotnost");
    expect(bez).not.toContain("gramotnost");
  });

  it("oznámení čl. 50 obsahuje chatbot text jen s chatbotem", () => {
    const aChat = { ...zaklad, chatbotProZakazniky: true };
    const se = celyText(oznameniCl50(aChat));
    expect(se).toContain("AI asistent");
    const aBez = { ...zaklad, publikujeAIObsah: true };
    const bez = celyText(oznameniCl50(aBez));
    expect(bez).not.toContain("AI asistent");
  });

  it("registr má tabulku se správnými sloupci", () => {
    const d = registrNastroju();
    const tabulka = d.bloky.find((b) => b.typ === "tabulka");
    expect(tabulka).toBeDefined();
    if (tabulka && tabulka.typ === "tabulka") {
      expect(tabulka.hlavicka).toEqual([
        "Nástroj",
        "Dodavatel",
        "Účel",
        "Data",
        "Rizika",
        "Odpovídá",
        "Poznámka",
      ]);
    }
  });

  it("záznam školení obsahuje osnovu i prezenční listinu", () => {
    const t = celyText(zaznamSkoleni());
    expect(t).toContain("Osnova");
    expect(t.toLowerCase()).toContain("prezenční");
  });

  it("vsechnyDokumenty: oznámení jen při čl. 50 vlajkách, školení jen se zaměstnanci", () => {
    const jenZaklad = vsechnyDokumenty(zaklad, classify(zaklad)).map((d) => d.nazevSouboru);
    expect(jenZaklad.some((n) => n.includes("oznameni"))).toBe(false);
    expect(jenZaklad.some((n) => n.includes("skoleni"))).toBe(false);
    expect(jenZaklad.some((n) => n.includes("smernice"))).toBe(true);
    expect(jenZaklad.some((n) => n.includes("registr"))).toBe(true);

    const plne = { ...zaklad, chatbotProZakazniky: true, zamestnanciPouzivajiAI: true };
    const vse = vsechnyDokumenty(plne, classify(plne)).map((d) => d.nazevSouboru);
    expect(vse.some((n) => n.includes("oznameni"))).toBe(true);
    expect(vse.some((n) => n.includes("skoleni"))).toBe(true);
  });
});
