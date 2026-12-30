import type { Locale } from "./locale";
import type { Answers, NetykaSe, Polozka } from "./types";
import { OTAZKY } from "@/content/otazky";
import { POZNAMKY_SEKTOR, POZNAMKA_SME } from "@/content/povinnosti";
import {
  EN_DOPLNKY,
  EN_DOPLNKY_POPISKY,
  EN_KATEGORIE,
  EN_NASTROJE,
  EN_OTAZKY,
  EN_POUZITI,
  EN_POVINNOSTI,
  EN_POZNAMKA_SME,
  EN_POZNAMKY_SEKTOR,
  EN_VOLBY,
  EN_ZKRACENE,
} from "@/content/preklady-en";
import {
  KATEGORIE_NAZVY,
  type ToolCatalogEntry,
  type ToolCategory,
} from "@/content/katalog";
import { DOPLNKY_TEXTY, POUZITI, type Doplnky, type UseCaseId } from "./katalog";

/**
 * Tenké přístupové funkce: čeština čte přímo zdrojové soubory (jediný zdroj
 * logiky i referenčních textů), angličtina overlay dle stabilních ID.
 * Úplnost overlay hlídá lib/__tests__/lokalizace.test.ts.
 */

export interface PolozkaTexty {
  nazev: string;
  shrnuti: string;
  coUdelat: string[];
  pravniZaklad: string;
  zdrojUrl: string;
  poznamka?: string;
}

export function polozkaTexty(p: Polozka, locale: Locale): PolozkaTexty {
  if (locale === "cs") {
    return {
      nazev: p.nazev,
      shrnuti: p.shrnuti,
      coUdelat: p.coUdelat,
      pravniZaklad: p.pravniZaklad,
      zdrojUrl: p.zdrojUrl,
      poznamka: p.poznamka,
    };
  }
  const en = EN_POVINNOSTI[p.id];
  return {
    nazev: en.nazev,
    shrnuti: en.shrnuti,
    coUdelat: en.coUdelat,
    pravniZaklad: en.pravniZaklad,
    zdrojUrl: en.zdrojUrl,
    poznamka: en.poznamka,
  };
}

export function netykaSeTexty(
  n: NetykaSe,
  locale: Locale
): { nazev: string; duvod: string } {
  if (locale === "cs") return { nazev: n.nazev, duvod: n.duvod };
  const en = EN_POVINNOSTI[n.id];
  return { nazev: en.nazev, duvod: en.mytusDuvod ?? "" };
}

export function poznamkaSektor(sektor: string, locale: Locale): string {
  return locale === "cs"
    ? (POZNAMKY_SEKTOR as Record<string, string>)[sektor] ?? ""
    : EN_POZNAMKY_SEKTOR[sektor] ?? "";
}

export function poznamkaSme(locale: Locale): string {
  return locale === "cs" ? POZNAMKA_SME : EN_POZNAMKA_SME;
}

/** Lokalizace poznámek z Vysledek.poznamky (engine vrací české texty). */
export function lokalizujPoznamky(
  poznamky: string[],
  a: Answers,
  locale: Locale
): string[] {
  if (locale === "cs") return poznamky;
  const vysledek: string[] = [];
  if (a.sektor) {
    const s = EN_POZNAMKY_SEKTOR[a.sektor];
    if (s) vysledek.push(s);
  }
  if (a.velikost) vysledek.push(EN_POZNAMKA_SME);
  return vysledek;
}

export function otazkaTexty(
  id: string,
  locale: Locale
): { text: string; proc: string } {
  if (locale === "cs") {
    const o = OTAZKY.find((x) => x.id === id)!;
    return { text: o.text, proc: o.proc };
  }
  return EN_OTAZKY[id];
}

export function volbaTexty(
  hodnota: string,
  locale: Locale
): { label: string; popis?: string } {
  if (locale === "cs") {
    for (const o of OTAZKY) {
      const v = o.volby?.find((x) => x.value === hodnota);
      if (v) return { label: v.label, popis: v.popis };
    }
    return { label: hodnota };
  }
  return EN_VOLBY[hodnota] ?? { label: hodnota };
}

export function zkraceneOtazky(locale: Locale): Partial<Record<keyof Answers, string>> {
  if (locale === "en") return EN_ZKRACENE;
  return CS_ZKRACENE;
}

/** Zkrácená znění otázek pro obrazovku kontroly (čeština - referenční). */
export const CS_ZKRACENE: Partial<Record<keyof Answers, string>> = {
  pouzivaAI: "Používáte, vyvíjíte nebo prodáváte AI?",
  role: "Role firmy vůči AI",
  zamestnanciPouzivajiAI: "Pracují s AI i další lidé jménem firmy?",
  chatbotProZakazniky: "Komunikuje AI přímo se zákazníky?",
  publikujeAIObsah: "Zveřejňujete obsah vytvořený AI?",
  deepfake: "Vytváříte realistické deep fakes?",
  biometrieNeboEmoce: "Rozpoznávání emocí či biometrická kategorizace?",
  emoceNaPracovisti: "Emoce zaměstnanců na pracovišti?",
  aiPriNaboru: "AI při náboru či hodnocení lidí?",
  aiScoringOsob: "AI skóring bonity či rizika osob?",
  aiRozhodujeBezCloveka: "Rozhoduje AI bez skutečné lidské kontroly?",
  sektor: "Obor podnikání",
  velikost: "Velikost firmy",
};

export function pouzitiLabel(id: UseCaseId, locale: Locale): string {
  if (locale === "cs") return POUZITI.find((p) => p.id === id)?.label ?? id;
  return EN_POUZITI[id];
}

export function doplnekText(id: keyof Doplnky, locale: Locale): string {
  return locale === "cs" ? DOPLNKY_TEXTY[id] : EN_DOPLNKY[id];
}

export function doplnekPopisek(id: keyof Doplnky, locale: Locale): string | undefined {
  if (locale === "cs") return CS_DOPLNKY_POPISKY[id];
  return EN_DOPLNKY_POPISKY[id];
}

export const CS_DOPLNKY_POPISKY: Partial<Record<keyof Doplnky, string>> = {
  uvadiVlastniSystem:
    "Odpovězte Ano, pokud jej prodáváte nebo poprvé používáte pod vlastním jménem či značkou, případně jste cizí systém přeznačili nebo podstatně změnili. Vlastní použití se může počítat jako uvedení do provozu, i když systém nikomu neprodáváte.",
};

export function kategorieNazev(k: ToolCategory, locale: Locale): string {
  return locale === "cs" ? KATEGORIE_NAZVY[k] : EN_KATEGORIE[k];
}

/** Název katalogové položky; značky produktů zůstávají v obou jazycích stejné. */
export function nastrojNazev(n: ToolCatalogEntry, locale: Locale): string {
  return (locale === "en" ? EN_NASTROJE[n.id]?.name : undefined) ?? n.name;
}

/** Aliasy pro hledání - v angličtině původní i anglické, ať najdou obě sady. */
export function nastrojAliasy(n: ToolCatalogEntry, locale: Locale): string[] {
  const zaklad = n.aliases ?? [];
  return locale === "en"
    ? [...zaklad, ...(EN_NASTROJE[n.id]?.aliases ?? [])]
    : zaklad;
}
