"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import type { Answers, Vysledek } from "@/lib/types";
import type { Locale } from "@/lib/locale";
import { CESTY, datumLokalne } from "@/lib/locale";
import { PolozkaKarta } from "./PolozkaKarta";
import { Dokumenty } from "./Dokumenty";
import { sestavChecklist } from "@/lib/checklist";
import { lokalizujPoznamky, netykaSeTexty } from "@/lib/texty";
import { DISCLAIMER, DISCLAIMER_EN, PRAVNI_STAV_KE_DNI, VERZE_OBSAHU } from "@/content/meta";
import { UI } from "@/content/ui";

function Sekce({
  emoji,
  titulek,
  uvod,
  children,
}: {
  emoji: string;
  titulek: string;
  uvod?: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="mb-1 text-lg font-bold">
        <span aria-hidden>{emoji}</span> {titulek}
      </h2>
      {uvod && <p className="mb-3 text-sm text-slate-600 dark:text-slate-400">{uvod}</p>}
      <div className="space-y-3">{children}</div>
    </section>
  );
}

export function Report({
  vysledek,
  answers,
  onZnovu,
  locale,
}: {
  vysledek: Vysledek;
  answers: Answers;
  onZnovu: () => void;
  locale: Locale;
}) {
  const v = vysledek;
  const t = UI[locale].report;
  const s = UI[locale].spolecne;
  const nicAktualniho =
    v.zakazy.length === 0 && v.tykaSeTed.length === 0 && v.tykaSeBrzy.length === 0;
  const providerVarovani = v.doporuceni.find((p) => p.id === "provider-rezim");
  const ostatniDoporuceni = v.doporuceni.filter(
    (p) => p.id !== "provider-rezim"
  );
  const kroky = sestavChecklist(v, locale);
  const poznamky = lokalizujPoznamky(v.poznamky, answers, locale);
  const [firma, setFirma] = useState("");
  // client-only datum (na serverovém prerenderu prázdné → žádný hydration mismatch)
  const vytvoreno = useSyncExternalStore(
    () => () => {},
    () =>
      datumLokalne(
        new Date().toISOString().slice(0, 10),
        locale
      ),
    () => ""
  );
  const disclaimer = locale === "cs" ? DISCLAIMER : DISCLAIMER_EN;
  const jadroPopisek =
    locale === "cs" ? `verze obsahu ${VERZE_OBSAHU}` : `shared assessment core ${VERZE_OBSAHU}`;

  return (
    <div className="space-y-8">
      <div className="hidden border-b border-slate-300 pb-2 text-xs text-slate-600 print:block">
        <p className="font-semibold text-slate-900">
          {t.hlavickaTisku}
          {firma.trim() ? ` · ${firma.trim()}` : ""}
        </p>
        <p>
          {t.vytvoreno(vytvoreno)} · {jadroPopisek} ·{" "}
          {t.footerPravniStav(datumLokalne(PRAVNI_STAV_KE_DNI, locale))} ·
          {locale === "cs" ? "ai-akt.sme-union.cz" : "aiactwithoutpanic.eu"}
        </p>
      </div>

      <header className="space-y-2">
        <h1 className="text-2xl font-bold">{t.nadpis}</h1>
        <p className="text-sm leading-relaxed">
          {!answers.pouzivaAI
            ? t.introBezAI
            : nicAktualniho && answers.role !== "deployer"
              ? t.introProvider
              : nicAktualniho
                ? t.introNic
                : t.introBezne}
        </p>
      </header>

      {v.zakazy.length > 0 && (
        <Sekce emoji="⛔" titulek={t.zakazy.t} uvod={t.zakazy.u}>
          {v.zakazy.map((p) => (
            <PolozkaKarta key={p.id} polozka={p} akcent="red" locale={locale} />
          ))}
        </Sekce>
      )}

      {providerVarovani && (
        <Sekce emoji="⚠️" titulek={t.provider.t} uvod={t.provider.u}>
          <PolozkaKarta polozka={providerVarovani} akcent="amber" locale={locale} />
        </Sekce>
      )}

      {v.tykaSeTed.length > 0 && (
        <Sekce emoji="✅" titulek={t.ted.t}>
          {v.tykaSeTed.map((p) => (
            <PolozkaKarta key={p.id} polozka={p} akcent="amber" locale={locale} />
          ))}
        </Sekce>
      )}

      {v.tykaSeBrzy.length > 0 && (
        <Sekce emoji="🗓️" titulek={t.brzy.t} uvod={t.brzy.u}>
          {v.tykaSeBrzy.map((p) => (
            <PolozkaKarta key={p.id} polozka={p} akcent="blue" locale={locale} />
          ))}
        </Sekce>
      )}

      {ostatniDoporuceni.length > 0 && (
        <Sekce emoji="👣" titulek={t.doporuceni.t} uvod={t.doporuceni.u}>
          {ostatniDoporuceni.map((p) => (
            <PolozkaKarta key={p.id} polozka={p} akcent="teal" locale={locale} />
          ))}
        </Sekce>
      )}

      {v.odlozene.length > 0 && (
        <Sekce emoji="⏸️" titulek={t.odlozene.t} uvod={t.odlozene.u}>
          {v.odlozene.map((p) => (
            <PolozkaKarta key={p.id} polozka={p} akcent="slate" locale={locale} />
          ))}
        </Sekce>
      )}

      {v.netykaSe.length > 0 && (
        <Sekce emoji="🙅" titulek={t.netyka.t} uvod={t.netyka.u}>
          {v.netykaSe.map((n) => {
            const nt = netykaSeTexty(n, locale);
            return (
              <div
                key={n.id}
                className="break-inside-avoid rounded-xl border border-emerald-300 bg-emerald-50 p-4 print:bg-white dark:border-emerald-800 dark:bg-emerald-950"
              >
                <h3 className="text-base font-semibold">{nt.nazev}</h3>
                <p className="mt-1 text-sm leading-relaxed">{nt.duvod}</p>
              </div>
            );
          })}
        </Sekce>
      )}

      {poznamky.length > 0 && (
        <Sekce emoji="📌" titulek={t.poznamky.t}>
          {poznamky.map((pozn) => (
            <p
              key={pozn}
              className="rounded-xl border border-slate-200 bg-white p-4 text-sm leading-relaxed dark:border-slate-800 dark:bg-slate-900"
            >
              {pozn}
            </p>
          ))}
        </Sekce>
      )}

      {answers.pouzivaAI && (
        <Dokumenty answers={answers} vysledek={v} locale={locale} />
      )}

      {kroky.length > 0 && (
        <Sekce emoji="🗒️" titulek={t.checklist.t} uvod={t.checklist.u}>
          <ol className="space-y-2">
            {kroky.map((krok, i) => (
              <li key={krok} className="break-inside-avoid">
                <label className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3 text-sm leading-relaxed print:border-slate-400 dark:border-slate-800 dark:bg-slate-900">
                  <input
                    type="checkbox"
                    className="mt-0.5 h-4 w-4 shrink-0 accent-slate-800"
                    aria-label={t.checklist.krokAria(i + 1, krok)}
                  />
                  <span>{krok}</span>
                </label>
              </li>
            ))}
          </ol>
        </Sekce>
      )}

      {t.ctaNovinky && (
        <p className="rounded-xl bg-slate-100 p-4 text-sm print:hidden dark:bg-slate-800">
          {t.ctaNovinky}
          <a
            href={t.ctaNovinkyOdkaz}
            target="_blank"
            rel="noreferrer"
            className="font-medium underline"
          >
            AI novinky Unie MSP
          </a>
          .
        </p>
      )}

      <div className="print:hidden">
        <label htmlFor="firma-report" className="block text-sm font-medium">
          {t.firmaLabel}
        </label>
        <input
          id="firma-report"
          type="text"
          maxLength={80}
          value={firma}
          onChange={(e) => setFirma(e.target.value)}
          placeholder={t.firmaPlaceholder}
          className="mt-1 w-full max-w-md rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:placeholder:text-slate-500"
        />
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{t.firmaPozn}</p>
      </div>

      <div className="flex flex-wrap gap-3 print:hidden">
        <button
          onClick={() => window.print()}
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-300"
        >
          {t.tisk}
        </button>
        <button
          onClick={onZnovu}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
        >
          {s.vyplnitZnovu}
        </button>
      </div>

      <footer className="space-y-2 border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <p>{disclaimer}</p>
        <p>
          {t.footerPravniStav(datumLokalne(PRAVNI_STAV_KE_DNI, locale))}{" "}
          {t.footerDohled}{" "}
          <Link className="underline" href={CESTY.metodika[locale]}>
            {t.footerMetodika}
          </Link>
          .
        </p>
        <p>{t.footerLokalne}</p>
      </footer>
    </div>
  );
}
