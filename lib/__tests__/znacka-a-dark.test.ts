import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { NAZEV_NASTROJE, NAZEV_NASTROJE_EN } from "@/content/meta";
import { POLOZKY, POZNAMKY_SEKTOR, POZNAMKA_SME } from "@/content/povinnosti";
import { OTAZKY } from "@/content/otazky";
import { UI } from "@/content/ui";

const KOREN = join(__dirname, "..", "..");

/**
 * Staré varianty značky („AI akt", „AI aktu", „AI aktem", „AI AKT…") -
 * case-sensitive prefixy pokrývají všechny pády; „AI Act" jimi neprojde.
 */
const STARA_ZNACKA = /AI akt|AI AKT/;

const bezJson = (v: unknown) =>
  JSON.stringify(v, (_k, x) => (typeof x === "function" ? undefined : x));

describe("značka „AI Act“ v češtině (regrese přejmenování)", () => {
  it("produktový název je AI Act bez paniky", () => {
    expect(NAZEV_NASTROJE).toBe("AI Act bez paniky");
    expect(NAZEV_NASTROJE_EN).toBe("AI Act, without the panic");
  });

  it("žádný český obsahový zdroj nenese starou variantu „AI akt“", () => {
    const vse = [
      bezJson(POLOZKY),
      bezJson(OTAZKY),
      bezJson(POZNAMKY_SEKTOR),
      POZNAMKA_SME,
      bezJson(UI.cs),
    ].join(" ");
    expect(vse).not.toMatch(STARA_ZNACKA);
    // a nová značka je skutečně přítomná
    expect(bezJson(OTAZKY)).toContain("AI Act rozlišuje");
    expect(UI.cs.report.hlavickaTisku).toBe(
      "AI Act bez paniky - interní pracovní podklad"
    );
  });

  it("české stránky a dokumentové zdroje jsou bez staré varianty", () => {
    for (const soubor of [
      "app/(cs)/page.tsx",
      "app/(cs)/layout.tsx",
      "app/(cs)/pruvodce/page.tsx",
      "app/(cs)/metodika/page.tsx",
      "lib/dokumenty.ts",
      "lib/docx.ts",
    ]) {
      const obsah = readFileSync(join(KOREN, soubor), "utf-8");
      // URL ai-akt.sme-union.cz je technická cesta a zůstává
      const bezUrl = obsah.split("ai-akt.sme-union.cz").join("");
      expect(bezUrl, soubor).not.toMatch(STARA_ZNACKA);
    }
  });
});

describe("dark mode - kritické kontrakty", () => {
  const cssGlobals = readFileSync(join(KOREN, "app", "globals.css"), "utf-8");

  it("dark varianta platí jen na obrazovce (tisk zůstává světlý)", () => {
    expect(cssGlobals).toContain(
      "@custom-variant dark (@media screen and (prefers-color-scheme: dark));"
    );
    expect(cssGlobals).toContain("color-scheme: light dark");
    // print blok vynucuje světlé schéma
    expect(cssGlobals).toMatch(/@media print[\s\S]*color-scheme: light/);
  });

  it("kolizní šablonové proměnné Next (background/foreground) jsou pryč", () => {
    expect(cssGlobals).not.toContain("--background");
    expect(cssGlobals).not.toContain("--foreground");
  });

  it("oba layouty nastavují plátno pro světlý i tmavý režim", () => {
    for (const soubor of ["app/(cs)/layout.tsx", "app/(en)/layout.tsx"]) {
      const obsah = readFileSync(join(KOREN, soubor), "utf-8");
      expect(obsah, soubor).toContain("bg-slate-50");
      expect(obsah, soubor).toContain("dark:bg-slate-950");
      expect(obsah, soubor).toContain("dark:text-slate-100");
    }
  });

  it("povrchy s bg-white mají tmavou variantu (hlavička, karty, report)", () => {
    for (const soubor of [
      "components/Hlavicka.tsx",
      "components/Katalog.tsx",
      "components/Report.tsx",
      "components/Dokumenty.tsx",
      "app/(cs)/page.tsx",
      "app/(en)/en/page.tsx",
    ]) {
      const obsah = readFileSync(join(KOREN, soubor), "utf-8");
      const trid = obsah.match(/className="[^"]*bg-white[^"]*"/g) ?? [];
      for (const t of trid) {
        // výjimka: bílé tlačítko na trvale tmavém panelu a bílá podložka loga
        if (t.includes("text-slate-900") || t.includes("dark:bg-white/90"))
          continue;
        expect(t, `${soubor}: ${t}`).toContain("dark:bg-");
      }
    }
  });

  it("stavové barvy reportu mají tmavé odstíny", () => {
    const karta = readFileSync(
      join(KOREN, "components", "PolozkaKarta.tsx"),
      "utf-8"
    );
    for (const barva of [
      "dark:bg-red-950",
      "dark:bg-amber-950",
      "dark:bg-blue-950",
      "dark:bg-teal-950",
      "dark:bg-slate-900",
    ]) {
      expect(karta).toContain(barva);
    }
  });
});
