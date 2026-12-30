"use client";

import { useState } from "react";
import { vsechnyDokumenty } from "@/lib/dokumenty";
import { stahniDocx } from "@/lib/docx";
import type { Answers, Vysledek } from "@/lib/types";
import type { Locale } from "@/lib/locale";
import { UI } from "@/content/ui";

export function Dokumenty({
  answers,
  vysledek,
  locale,
}: {
  answers: Answers;
  vysledek: Vysledek;
  locale: Locale;
}) {
  const t = UI[locale].report.dokumenty;
  const dokumenty = vsechnyDokumenty(answers, vysledek, locale);
  const [stahovany, setStahovany] = useState<string | null>(null);

  if (dokumenty.length === 0) return null;

  const stahnout = async (nazevSouboru: string) => {
    const d = dokumenty.find((dok) => dok.nazevSouboru === nazevSouboru);
    if (!d) return;
    setStahovany(nazevSouboru);
    try {
      await stahniDocx(d);
    } finally {
      setStahovany(null);
    }
  };

  return (
    <section>
      <h2 className="mb-1 text-lg font-bold">
        <span aria-hidden>📄</span> {t.t}
      </h2>
      <p className="mb-3 text-sm text-slate-600 dark:text-slate-400">{t.u}</p>
      <div className="space-y-2">
        {dokumenty.map((d) => (
          <div
            key={d.nazevSouboru}
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
          >
            <span className="text-sm font-medium">{d.titulek}</span>
            <button
              onClick={() => stahnout(d.nazevSouboru)}
              disabled={stahovany !== null}
              aria-label={`${stahovany === d.nazevSouboru ? t.pripravuji : t.stahnout}: ${d.titulek}`}
              className="rounded-lg bg-slate-900 px-3 py-1.5 text-sm text-white hover:bg-slate-700 disabled:opacity-50 print:hidden dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-300"
            >
              {stahovany === d.nazevSouboru ? t.pripravuji : t.stahnout}
            </button>
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs text-slate-500 print:hidden dark:text-slate-400">
        <strong>{t.mobilPozn1}</strong>{t.mobilPozn2}
        <strong>{locale === "cs" ? "Rozložení při tisku" : "Print layout"}</strong>{t.mobilPozn3}
      </p>
    </section>
  );
}
