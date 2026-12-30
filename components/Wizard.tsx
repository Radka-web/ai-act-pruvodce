"use client";

import { useMemo, useState } from "react";
import { OTAZKY } from "@/content/otazky";
import type { Answers } from "@/lib/types";
import type { Locale } from "@/lib/locale";
import { otazkaTexty, volbaTexty } from "@/lib/texty";
import { UI } from "@/content/ui";

/**
 * Ruční průchod otázku po otázce. Řízená komponenta - úložiště a report
 * vlastní kontejner <Pruvodce>. Logika otázek i výsledné Answers jsou
 * jazykově nezávislé a identické s verzemi ≤1.0.0.
 */
export function Wizard({
  answers,
  setAnswers,
  onHotovo,
  onReset,
  locale,
}: {
  answers: Answers;
  setAnswers: (a: Answers) => void;
  onHotovo: (a: Answers) => void;
  onReset: () => void;
  locale: Locale;
}) {
  const [krok, setKrok] = useState(0);
  const t = UI[locale];

  const viditelne = useMemo(
    () => OTAZKY.filter((o) => !o.zobrazitKdyz || o.zobrazitKdyz(answers)),
    [answers]
  );

  const otazka = viditelne[Math.min(krok, viditelne.length - 1)];
  const texty = otazkaTexty(otazka.id, locale);

  const odpovez = (hodnota: boolean | string) => {
    const nove = { ...answers, [otazka.id]: hodnota } as Answers;
    setAnswers(nove);
    const noveViditelne = OTAZKY.filter(
      (o) => !o.zobrazitKdyz || o.zobrazitKdyz(nove)
    );
    const idx = noveViditelne.findIndex((o) => o.id === otazka.id);
    if (idx + 1 >= noveViditelne.length) {
      onHotovo(nove);
    } else {
      setKrok(idx + 1);
    }
  };

  const zpet = () => setKrok((k) => Math.max(0, k - 1));

  const uvodni = viditelne.length === 1;

  return (
    <div className="space-y-6">
      <div>
        <div className="mb-1 flex justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>
            {uvodni
              ? t.wizard.uvodniOtazka
              : t.wizard.otazka(
                  Math.min(krok + 1, viditelne.length),
                  viditelne.length
                )}
          </span>
          <button onClick={onReset} className="underline hover:text-slate-700 dark:hover:text-slate-200">
            {t.spolecne.zacitZnovu}
          </button>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-slate-800 transition-all dark:bg-slate-300"
            style={{
              width: uvodni
                ? "8%"
                : `${((krok + 1) / viditelne.length) * 100}%`,
            }}
          />
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold leading-snug">{texty.text}</h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          <span className="font-medium">{t.wizard.procSePtame}</span>{" "}
          {texty.proc}
        </p>
      </div>

      {otazka.typ === "anone" ? (
        <div className="flex gap-3">
          <button
            onClick={() => odpovez(true)}
            className="flex-1 rounded-xl border-2 border-slate-800 bg-slate-900 px-4 py-3 font-medium text-white hover:bg-slate-700 dark:border-slate-200 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-300"
          >
            {t.spolecne.ano}
          </button>
          <button
            onClick={() => odpovez(false)}
            className="flex-1 rounded-xl border-2 border-slate-300 px-4 py-3 font-medium hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            {t.spolecne.ne}
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          {otazka.volby?.map((volba) => {
            const vt = volbaTexty(volba.value, locale);
            return (
              <button
                key={volba.value}
                onClick={() => odpovez(volba.value)}
                className="block w-full rounded-xl border-2 border-slate-300 px-4 py-3 text-left hover:border-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:hover:border-slate-300 dark:hover:bg-slate-800"
              >
                <span className="font-medium">{vt.label}</span>
                {vt.popis && (
                  <span className="mt-0.5 block text-sm text-slate-500 dark:text-slate-400">
                    {vt.popis}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {krok > 0 && (
        <button
          onClick={zpet}
          className="text-sm text-slate-500 underline hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
        >
          {t.spolecne.zpet}
        </button>
      )}
    </div>
  );
}
