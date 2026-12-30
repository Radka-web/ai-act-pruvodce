"use client";

import { useMemo, useState } from "react";
import type { Answers } from "@/lib/types";
import type { Locale } from "@/lib/locale";
import { OTAZKY } from "@/content/otazky";
import { NASTROJE, type ToolCategory } from "@/content/katalog";
import {
  POUZITI,
  navrhniOdpovedi,
  relevantniDoplnky,
  vytvorAnswers,
  type VybranyNastroj,
} from "@/lib/katalog";
import {
  doplnekPopisek,
  doplnekText,
  kategorieNazev,
  nastrojAliasy,
  nastrojNazev,
  pouzitiLabel,
  volbaTexty,
  zkraceneOtazky,
} from "@/lib/texty";
import { UI } from "@/content/ui";
import type { KatalogStav } from "./Pruvodce";

const KATEGORIE_PORADI: ToolCategory[] = [
  "assistant",
  "image",
  "customer",
  "audio-video",
  "dev",
];

const normalizuj = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");

const volbyOtazky = (id: "sektor" | "velikost" | "role") =>
  OTAZKY.find((o) => o.id === id)?.volby ?? [];

export function Katalog({
  stav,
  setStav,
  onHotovo,
  onReset,
  onZmenitCestu,
  locale,
}: {
  stav: KatalogStav;
  setStav: (s: KatalogStav) => void;
  onHotovo: (a: Answers) => void;
  onReset: () => void;
  onZmenitCestu: () => void;
  locale: Locale;
}) {
  const [hledani, setHledani] = useState("");
  const [vlastni, setVlastni] = useState("");
  const [chybaKroku, setChybaKroku] = useState("");
  const t = UI[locale].katalog;
  const s = UI[locale].spolecne;
  const ZKRACENE = zkraceneOtazky(locale);

  const { krok, nastroje, doplnky } = stav;

  // změna výběru/použití/doplňků zahazuje ruční úpravy z kontroly - návrhy se
  // přepočítají a uživatel je před reportem znovu celé vidí a potvrdí
  const zmen = (zmena: Partial<KatalogStav>) => {
    setChybaKroku("");
    setStav({ ...stav, upravy: {}, ...zmena });
  };

  const jeVybran = (id: string) => nastroje.some((x) => x.toolId === id);

  const prepniNastroj = (id: string) => {
    if (jeVybran(id)) {
      zmen({ nastroje: nastroje.filter((x) => x.toolId !== id) });
    } else {
      const katalogovy = NASTROJE.find((x) => x.id === id);
      zmen({
        nastroje: [
          ...nastroje,
          { toolId: id, useCases: [...(katalogovy?.suggestedUseCases ?? [])] },
        ],
      });
    }
  };

  const pridejVlastni = () => {
    const nazev = vlastni.trim().slice(0, 60);
    if (!nazev) return;
    zmen({
      nastroje: [
        ...nastroje,
        { toolId: `custom-${Date.now()}`, customName: nazev, useCases: [] },
      ],
    });
    setVlastni("");
  };

  const jmeno = (x: VybranyNastroj) => {
    if (x.customName) return x.customName;
    const polozka = NASTROJE.find((k) => k.id === x.toolId);
    return polozka ? nastrojNazev(polozka, locale) : x.toolId;
  };

  const filtr = normalizuj(hledani.trim());
  const vyhovuje = (name: string, aliases?: string[]) =>
    !filtr ||
    normalizuj(name).includes(filtr) ||
    (aliases ?? []).some((a) => normalizuj(a).includes(filtr));

  const doplnkyKZodpovezeni = useMemo(
    () => relevantniDoplnky(nastroje),
    [nastroje]
  );

  const dal = () => {
    if (krok === 1) {
      if (nastroje.length === 0) {
        setChybaKroku(t.chybaK1);
        return;
      }
      zmen({ krok: 2 });
    } else if (krok === 2) {
      const bezPouziti = nastroje.filter((x) => x.useCases.length === 0);
      if (bezPouziti.length > 0) {
        setChybaKroku(t.chybaK2(bezPouziti.map(jmeno).join(", ")));
        return;
      }
      zmen({ krok: 3 });
    } else if (krok === 3) {
      const chybi = doplnkyKZodpovezeni.filter((d) => doplnky[d] === null);
      if (chybi.length > 0 || !stav.sektor || !stav.velikost) {
        setChybaKroku(t.chybaK3);
        return;
      }
      zmen({ krok: 4 });
    }
  };

  const zpetKrok = () => {
    setChybaKroku("");
    if (krok === 1) onZmenitCestu();
    else setStav({ ...stav, krok: (krok - 1) as KatalogStav["krok"] });
  };

  const { navrhy } = useMemo(
    () => navrhniOdpovedi(nastroje, doplnky, locale),
    [nastroje, doplnky, locale]
  );

  const aktualniHodnota = (id: keyof Answers): boolean | string | null => {
    if (id === "sektor") return stav.sektor;
    if (id === "velikost") return stav.velikost;
    if (id in stav.upravy) return stav.upravy[id] as boolean | string;
    return (navrhy.find((x) => x.questionId === id)?.value ?? null) as
      | boolean
      | string
      | null;
  };

  const uprav = (id: keyof Answers, hodnota: boolean | string) => {
    setChybaKroku("");
    if (id === "sektor")
      setStav({ ...stav, sektor: hodnota as Answers["sektor"] });
    else if (id === "velikost")
      setStav({ ...stav, velikost: hodnota as Answers["velikost"] });
    else setStav({ ...stav, upravy: { ...stav.upravy, [id]: hodnota } });
  };

  const vytvorReport = () => {
    const finalni = vytvorAnswers(nastroje, doplnky, {
      ...stav.upravy,
      sektor: stav.sektor,
      velikost: stav.velikost,
    });
    onHotovo(finalni);
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="mb-2 flex flex-wrap justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <button onClick={onZmenitCestu} className="underline hover:text-slate-700 dark:hover:text-slate-200">
            {t.zmenitCestu}
          </button>
          <button onClick={onReset} className="underline hover:text-slate-700 dark:hover:text-slate-200">
            {s.zacitZnovu}
          </button>
        </div>
        <ol className="flex flex-wrap gap-x-4 gap-y-1 text-xs" aria-label={t.postupLabel}>
          {t.kroky.map((nazev, i) => (
            <li
              key={nazev}
              aria-current={krok === i + 1 ? "step" : undefined}
              className={
                krok === i + 1
                  ? "font-bold text-slate-900 underline underline-offset-4 dark:text-slate-100"
                  : krok > i + 1
                    ? "text-slate-700 dark:text-slate-300"
                    : "text-slate-400 dark:text-slate-500"
              }
            >
              {i + 1}. {nazev}
              {krok > i + 1 ? " ✓" : ""}
            </li>
          ))}
        </ol>
      </div>

      {krok === 1 && (
        <section className="space-y-4">
          <div>
            <h1 className="text-xl font-bold">{t.k1Nadpis}</h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t.k1Popis}</p>
          </div>

          <div>
            <label htmlFor="hledani-nastroje" className="block text-sm font-medium">
              {t.hledatLabel}
            </label>
            <input
              id="hledani-nastroje"
              type="search"
              value={hledani}
              onChange={(e) => setHledani(e.target.value)}
              placeholder={t.hledatPlaceholder}
              className="mt-1 w-full max-w-md rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:placeholder:text-slate-500"
            />
          </div>

          {KATEGORIE_PORADI.map((kat) => {
            const polozky = NASTROJE.filter(
              (x) =>
                x.category === kat &&
                vyhovuje(nastrojNazev(x, locale), nastrojAliasy(x, locale))
            );
            if (polozky.length === 0) return null;
            return (
              <fieldset key={kat}>
                <legend className="mb-2 text-sm font-semibold">
                  {kategorieNazev(kat, locale)}
                </legend>
                <div className="flex flex-wrap gap-2">
                  {polozky.map((x) => (
                    <label
                      key={x.id}
                      className={`flex cursor-pointer items-center gap-2 rounded-xl border-2 px-3 py-2 text-sm ${
                        jeVybran(x.id)
                          ? "border-slate-800 bg-slate-900 text-white dark:border-slate-200 dark:bg-slate-100 dark:text-slate-900"
                          : "border-slate-300 bg-white hover:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-slate-400"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={jeVybran(x.id)}
                        onChange={() => prepniNastroj(x.id)}
                        className="h-4 w-4 accent-slate-800"
                      />
                      {nastrojNazev(x, locale)}
                      {jeVybran(x.id) && <span aria-hidden>✓</span>}
                    </label>
                  ))}
                </div>
              </fieldset>
            );
          })}

          <div>
            <label htmlFor="vlastni-nastroj" className="block text-sm font-medium">
              {t.vlastniLabel}
            </label>
            <div className="mt-1 flex max-w-md gap-2">
              <input
                id="vlastni-nastroj"
                type="text"
                maxLength={60}
                value={vlastni}
                onChange={(e) => setVlastni(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    pridejVlastni();
                  }
                }}
                placeholder={t.vlastniPlaceholder}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:placeholder:text-slate-500"
              />
              <button
                onClick={pridejVlastni}
                className="shrink-0 rounded-lg border-2 border-slate-800 px-3 py-2 text-sm font-medium hover:bg-slate-100 dark:border-slate-300 dark:hover:bg-slate-800"
              >
                {t.pridat}
              </button>
            </div>
          </div>

          {nastroje.length > 0 && (
            <div>
              <h2 className="text-sm font-semibold">{t.vybrano(nastroje.length)}</h2>
              <ul className="mt-1 flex flex-wrap gap-2">
                {nastroje.map((x) => (
                  <li
                    key={x.toolId}
                    className="flex items-center gap-2 rounded-full bg-slate-200 px-3 py-1 text-sm dark:bg-slate-800"
                  >
                    {jmeno(x)}
                    <button
                      onClick={() =>
                        zmen({
                          nastroje: nastroje.filter(
                            (y) => y.toolId !== x.toolId
                          ),
                        })
                      }
                      aria-label={t.odebrat(jmeno(x))}
                      className="font-bold hover:text-red-700 dark:hover:text-red-400"
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {krok === 2 && (
        <section className="space-y-4">
          <div>
            <h1 className="text-xl font-bold">{t.k2Nadpis}</h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t.k2Popis}</p>
          </div>
          {nastroje.map((x) => (
            <fieldset
              key={x.toolId}
              className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <legend className="px-1 text-sm font-semibold">{jmeno(x)}</legend>
              <div className="mt-1 space-y-1.5">
                {POUZITI.map((p) => {
                  const zaskrtnuto = x.useCases.includes(p.id);
                  return (
                    <label
                      key={p.id}
                      className="flex items-start gap-2 text-sm leading-snug"
                    >
                      <input
                        type="checkbox"
                        checked={zaskrtnuto}
                        onChange={() =>
                          zmen({
                            nastroje: nastroje.map((y) =>
                              y.toolId === x.toolId
                                ? {
                                    ...y,
                                    useCases: zaskrtnuto
                                      ? y.useCases.filter((u) => u !== p.id)
                                      : [...y.useCases, p.id],
                                  }
                                : y
                            ),
                          })
                        }
                        className="mt-0.5 h-4 w-4 shrink-0 accent-slate-800"
                      />
                      {pouzitiLabel(p.id, locale)}
                    </label>
                  );
                })}
              </div>
              {x.useCases.length === 0 && (
                <p className="mt-2 text-xs font-medium text-red-700 dark:text-red-400">
                  {t.oznacAspon}
                </p>
              )}
            </fieldset>
          ))}
        </section>
      )}

      {krok === 3 && (
        <section className="space-y-4">
          <div>
            <h1 className="text-xl font-bold">{t.k3Nadpis}</h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t.k3Popis}</p>
          </div>

          {doplnkyKZodpovezeni.map((id) => (
            <fieldset key={id} className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <legend className="px-1 text-sm font-medium leading-snug">
                {doplnekText(id, locale)}
              </legend>
              {doplnekPopisek(id, locale) && (
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {doplnekPopisek(id, locale)}
                </p>
              )}
              <div className="mt-2 flex gap-2" role="group">
                {[true, false].map((hodnota) => (
                  <button
                    key={String(hodnota)}
                    onClick={() =>
                      zmen({ doplnky: { ...doplnky, [id]: hodnota } })
                    }
                    aria-pressed={doplnky[id] === hodnota}
                    className={`rounded-lg border-2 px-4 py-1.5 text-sm font-medium ${
                      doplnky[id] === hodnota
                        ? "border-slate-800 bg-slate-900 text-white dark:border-slate-200 dark:bg-slate-100 dark:text-slate-900"
                        : "border-slate-300 hover:border-slate-500 dark:border-slate-700 dark:hover:border-slate-400"
                    }`}
                  >
                    {hodnota ? s.ano : s.ne}
                    {doplnky[id] === hodnota ? " ✓" : ""}
                  </button>
                ))}
              </div>
            </fieldset>
          ))}

          {(["sektor", "velikost"] as const).map((id) => (
            <div key={id}>
              <label htmlFor={`vyber-${id}`} className="block text-sm font-medium">
                {ZKRACENE[id]}
              </label>
              <select
                id={`vyber-${id}`}
                value={(stav[id] as string | null) ?? ""}
                onChange={(e) => uprav(id, e.target.value)}
                className="mt-1 w-full max-w-md rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
              >
                <option value="" disabled>
                  {t.vyberte}
                </option>
                {volbyOtazky(id).map((v) => (
                  <option key={v.value} value={v.value}>
                    {volbaTexty(v.value, locale).label}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </section>
      )}

      {krok === 4 && (
        <section className="space-y-4">
          <div>
            <h1 className="text-xl font-bold">{t.k4Nadpis}</h1>
            <blockquote className="mt-2 rounded-xl border-l-4 border-slate-800 bg-slate-100 p-3 text-sm dark:border-slate-300 dark:bg-slate-800">
              {t.k4Upozorneni}
            </blockquote>
          </div>

          <ul className="space-y-2">
            {(Object.keys(ZKRACENE) as (keyof Answers)[]).map((id) => {
              const navrh = navrhy.find((x) => x.questionId === id);
              const hodnota = aktualniHodnota(id);
              const upraveno = id in stav.upravy;
              return (
                <li
                  key={id}
                  className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-medium">{ZKRACENE[id]}</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {upraveno ? t.upravenoVami : navrh ? t.navrzeno : t.vyplnenoVami}
                    </span>
                  </div>

                  {typeof hodnota === "boolean" ? (
                    <div className="mt-2 flex gap-2" role="group" aria-label={ZKRACENE[id]}>
                      {[true, false].map((h) => (
                        <button
                          key={String(h)}
                          onClick={() => uprav(id, h)}
                          aria-pressed={hodnota === h}
                          className={`rounded-lg border-2 px-3 py-1 text-sm font-medium ${
                            hodnota === h
                              ? "border-slate-800 bg-slate-900 text-white dark:border-slate-200 dark:bg-slate-100 dark:text-slate-900"
                              : "border-slate-300 hover:border-slate-500 dark:border-slate-700 dark:hover:border-slate-400"
                          }`}
                        >
                          {h ? s.ano : s.ne}
                          {hodnota === h ? " ✓" : ""}
                        </button>
                      ))}
                    </div>
                  ) : id === "role" ? (
                    <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={ZKRACENE[id]}>
                      {volbyOtazky("role").map((v) => (
                        <button
                          key={v.value}
                          onClick={() => uprav("role", v.value)}
                          aria-pressed={hodnota === v.value}
                          className={`rounded-lg border-2 px-3 py-1 text-sm ${
                            hodnota === v.value
                              ? "border-slate-800 bg-slate-900 text-white dark:border-slate-200 dark:bg-slate-100 dark:text-slate-900"
                              : "border-slate-300 hover:border-slate-500 dark:border-slate-700 dark:hover:border-slate-400"
                          }`}
                        >
                          {volbaTexty(v.value, locale).label}
                          {hodnota === v.value ? " ✓" : ""}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <select
                      value={(hodnota as string | null) ?? ""}
                      onChange={(e) => uprav(id, e.target.value)}
                      aria-label={ZKRACENE[id]}
                      className="mt-2 w-full max-w-md rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
                    >
                      {volbyOtazky(id as "sektor" | "velikost").map((v) => (
                        <option key={v.value} value={v.value}>
                          {volbaTexty(v.value, locale).label}
                        </option>
                      ))}
                    </select>
                  )}

                  {navrh && (
                    <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                      {t.procNavrhujeme} {navrh.reason}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {chybaKroku && (
        <p role="alert" className="rounded-xl border-2 border-red-300 bg-red-50 p-3 text-sm font-medium dark:border-red-800 dark:bg-red-950 dark:text-red-200">
          ⚠ {chybaKroku}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={zpetKrok}
          className="rounded-xl border-2 border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
        >
          {s.zpet}
        </button>
        {krok < 4 ? (
          <button
            onClick={dal}
            className="rounded-xl border-2 border-slate-800 bg-slate-900 px-5 py-2 text-sm font-medium text-white hover:bg-slate-700 dark:border-slate-200 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-300"
          >
            {s.pokracovat}
          </button>
        ) : (
          <button
            onClick={vytvorReport}
            className="rounded-xl border-2 border-slate-800 bg-slate-900 px-5 py-2 text-sm font-medium text-white hover:bg-slate-700 dark:border-slate-200 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-300"
          >
            {t.vytvoritReport}
          </button>
        )}
      </div>
    </div>
  );
}
