"use client";

import { useEffect, useState } from "react";
import type { Answers } from "@/lib/types";
import { VYCHOZI_ODPOVEDI } from "@/content/otazky";
import { PRAZDNE_DOPLNKY, type Doplnky, type VybranyNastroj } from "@/lib/katalog";
import { classify } from "@/lib/engine";
import type { Locale } from "@/lib/locale";
import { UI } from "@/content/ui";
import { Report } from "./Report";
import { Wizard } from "./Wizard";
import { Katalog } from "./Katalog";

const KLIC_ODPOVEDI = "aiakt-odpovedi-v1";
const KLIC_KATALOG = "aiakt-katalog-v1";

type Cesta = "katalog" | "rucne" | null;

export interface KatalogStav {
  krok: 1 | 2 | 3 | 4;
  nastroje: VybranyNastroj[];
  doplnky: Doplnky;
  sektor: Answers["sektor"];
  velikost: Answers["velikost"];
  upravy: Partial<Answers>;
}

export const PRAZDNY_KATALOG: KatalogStav = {
  krok: 1,
  nastroje: [],
  doplnky: PRAZDNE_DOPLNKY,
  sektor: null,
  velikost: null,
  upravy: {},
};

type UlozeneOdpovedi = { answers: Answers; hotovo: boolean };
type UlozenyKatalog = { cesta: Cesta; katalog: KatalogStav };

export function Pruvodce({ locale }: { locale: Locale }) {
  const t = UI[locale].volba;
  const [answers, setAnswers] = useState<Answers>(VYCHOZI_ODPOVEDI);
  const [hotovo, setHotovo] = useState(false);
  const [cesta, setCesta] = useState<Cesta>(null);
  const [katalog, setKatalog] = useState<KatalogStav>(PRAZDNY_KATALOG);
  const [nacteno, setNacteno] = useState(false);

  /* eslint-disable react-hooks/set-state-in-effect --
     jednorázová hydratace z localStorage po mountu; lazy initializer nelze
     použít (serverový prerender nemá window a vznikl by hydration mismatch) */
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KLIC_ODPOVEDI);
      if (raw) {
        const ulozene = JSON.parse(raw) as UlozeneOdpovedi;
        setAnswers({ ...VYCHOZI_ODPOVEDI, ...ulozene.answers });
        if (ulozene.hotovo) setHotovo(true);
      }
      const rawK = window.localStorage.getItem(KLIC_KATALOG);
      if (rawK) {
        const k = JSON.parse(rawK) as UlozenyKatalog;
        if (k.cesta) setCesta(k.cesta);
        if (k.katalog) {
          // migrace v0.4.0 → v0.4.1: pole prodavaPodZnackou přejmenováno
          const stareDoplnky = (k.katalog.doplnky ?? {}) as unknown as Record<
            string,
            boolean | null
          >;
          const migrovane =
            stareDoplnky.uvadiVlastniSystem ??
            stareDoplnky.prodavaPodZnackou ??
            null;
          setKatalog({
            ...PRAZDNY_KATALOG,
            ...k.katalog,
            doplnky: {
              ...PRAZDNE_DOPLNKY,
              ...k.katalog.doplnky,
              uvadiVlastniSystem: migrovane,
            },
          });
        }
      }
    } catch {
      // poškozená data ignorujeme
    }
    setNacteno(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!nacteno) return;
    try {
      // nedotčený výchozí stav nepersistujeme - po resetu klíče zmizí
      // a nevzniknou, dokud uživatel něco neudělá
      const prazdny =
        !hotovo &&
        cesta === null &&
        katalog.nastroje.length === 0 &&
        JSON.stringify(answers) === JSON.stringify(VYCHOZI_ODPOVEDI);
      if (prazdny) {
        window.localStorage.removeItem(KLIC_ODPOVEDI);
        window.localStorage.removeItem(KLIC_KATALOG);
        return;
      }
      window.localStorage.setItem(
        KLIC_ODPOVEDI,
        JSON.stringify({ answers, hotovo })
      );
      window.localStorage.setItem(
        KLIC_KATALOG,
        JSON.stringify({ cesta, katalog })
      );
    } catch {
      // plné/blokované úložiště nevadí - jen se stav neobnoví
    }
  }, [answers, hotovo, cesta, katalog, nacteno]);

  /** „Začít znovu“ / „Vyplnit znovu“: smaže odpovědi I data katalogu. */
  const resetVse = () => {
    try {
      window.localStorage.removeItem(KLIC_ODPOVEDI);
      window.localStorage.removeItem(KLIC_KATALOG);
    } catch {
      /* noop */
    }
    setAnswers(VYCHOZI_ODPOVEDI);
    setHotovo(false);
    setCesta(null);
    setKatalog(PRAZDNY_KATALOG);
  };

  const dokonci = (finalni: Answers) => {
    setAnswers(finalni);
    setHotovo(true);
  };

  if (!nacteno) return null;

  if (hotovo) {
    return (
      <Report vysledek={classify(answers)} answers={answers} onZnovu={resetVse} locale={locale} />
    );
  }

  if (cesta === "rucne") {
    return (
      <Wizard
        answers={answers}
        setAnswers={setAnswers}
        onHotovo={dokonci}
        onReset={resetVse}
        locale={locale}
      />
    );
  }

  if (cesta === "katalog") {
    return (
      <Katalog
        stav={katalog}
        setStav={setKatalog}
        onHotovo={dokonci}
        onReset={resetVse}
        onZmenitCestu={() => setCesta(null)}
        locale={locale}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{t.nadpis}</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
{t.popis}
        </p>
      </div>

      <button
        onClick={() => setCesta("katalog")}
        className="block w-full rounded-2xl border-2 border-slate-800 bg-white p-5 text-left hover:bg-slate-50 dark:border-slate-300 dark:bg-slate-900 dark:hover:bg-slate-800"
      >
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
{t.doporucena}</span>
        <span className="mt-1 block text-lg font-semibold">{t.katalogNadpis}</span>
        <span className="mt-1 block text-sm text-slate-600 dark:text-slate-400">
{t.katalogPopis}
        </span>
      </button>

      <button
        onClick={() => setCesta("rucne")}
        className="block w-full rounded-2xl border-2 border-slate-300 bg-white p-5 text-left hover:border-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-slate-300 dark:hover:bg-slate-800"
      >
        <span className="block text-lg font-semibold">{t.rucneNadpis}</span>
        <span className="mt-1 block text-sm text-slate-600 dark:text-slate-400">
{t.rucnePopis}
        </span>
      </button>

      <p className="text-xs text-slate-500 dark:text-slate-400">
{t.rovnocenne}
      </p>
    </div>
  );
}
