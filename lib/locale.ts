import { CZ_DOMENA, EN_DOMENA } from "@/content/meta";

export type Locale = "cs" | "en";

export const LOCALES: Locale[] = ["cs", "en"];

const MESICE_EN = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** cs: „17. 7. 2026" · en: „17 July 2026" (evropský formát, nikdy americký). */
export function datumLokalne(iso: string, locale: Locale): string {
  const [r, m, d] = iso.split("-");
  if (locale === "en") return `${Number(d)} ${MESICE_EN[Number(m) - 1]} ${r}`;
  return `${Number(d)}. ${Number(m)}. ${r}`;
}

/**
 * Mapa cest mezi jazykovými verzemi. Od EN edice 0.2.0 žije angličtina na
 * vlastní doméně s čistými cestami (bez /en) - interní Next routa /en/*
 * zůstává jen jako technické umístění statických souborů; na obou doménách
 * ji edge přesměrování/rewrite mapují na kanonické URL.
 */
export const CESTY: Record<string, { cs: string; en: string }> = {
  domov: { cs: "/", en: "/" },
  pruvodce: { cs: "/pruvodce", en: "/guide" },
  metodika: { cs: "/metodika", en: "/methodology" },
  soukromi: { cs: "/soukromi", en: "/privacy" },
};

/** Interní Next routy EN stránek (skutečné cesty statického exportu). */
const EN_ROUTY: Record<string, string> = {
  "/en": "/",
  "/en/guide": "/guide",
  "/en/methodology": "/methodology",
  "/en/privacy": "/privacy",
};

/**
 * Absolutní URL protějšku pro přepínač jazyků - jazyky žijí na různých
 * doménách, relativní odkaz nestačí. Přijímá kanonické cesty obou jazyků
 * i interní /en/* tvar (hydratace na staré cestě nesmí změnit výstup).
 */
export function protejsek(pathname: string): { cs: string; en: string } {
  const bezLomitka = pathname.replace(/\/$/, "") || "/";
  const kanonicka = EN_ROUTY[bezLomitka] ?? bezLomitka;
  for (const par of Object.values(CESTY)) {
    if (par.cs === kanonicka || par.en === kanonicka) {
      return {
        cs: `${CZ_DOMENA}${par.cs === "/" ? "" : par.cs}` || CZ_DOMENA,
        en: `${EN_DOMENA}${par.en === "/" ? "" : par.en}` || EN_DOMENA,
      };
    }
  }
  return { cs: CZ_DOMENA, en: EN_DOMENA };
}
