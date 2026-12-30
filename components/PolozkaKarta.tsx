import type { Polozka } from "@/lib/types";
import type { Locale } from "@/lib/locale";
import { datumLokalne } from "@/lib/locale";
import { polozkaTexty } from "@/lib/texty";
import { UI } from "@/content/ui";

export function PolozkaKarta({
  polozka,
  akcent,
  locale,
}: {
  polozka: Polozka;
  akcent: "red" | "amber" | "blue" | "slate" | "teal";
  locale: Locale;
}) {
  const t = UI[locale].report;
  const texty = polozkaTexty(polozka, locale);
  const barvy: Record<string, string> = {
    red: "border-red-300 bg-red-50 dark:border-red-800 dark:bg-red-950",
    amber:
      "border-amber-300 bg-amber-50 dark:border-amber-700 dark:bg-amber-950",
    blue: "border-blue-300 bg-blue-50 dark:border-blue-800 dark:bg-blue-950",
    slate:
      "border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-900",
    teal: "border-teal-300 bg-teal-50 dark:border-teal-800 dark:bg-teal-950",
  };
  const badge = polozka.odlozenoNa
    ? t.badgeOdklad(datumLokalne(polozka.odlozenoNa, locale))
    : polozka.typ === "doporuceni"
      ? t.badgeDoporuceni
      : t.badgePlatiOd(datumLokalne(polozka.platiOd, locale));

  return (
    <div
      className={`break-inside-avoid rounded-xl border p-4 print:border-slate-400 print:bg-white ${barvy[akcent]}`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-base font-semibold">{texty.nazev}</h3>
        <span className="rounded-full bg-white/70 px-2 py-0.5 text-xs text-slate-600 print:border print:border-slate-300 dark:bg-slate-950/70 dark:text-slate-200">
          {badge}
        </span>
      </div>
      <p className="mt-2 text-sm leading-relaxed">{texty.shrnuti}</p>
      {texty.coUdelat.length > 0 && (
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
          {texty.coUdelat.map((krok) => (
            <li key={krok}>{krok}</li>
          ))}
        </ul>
      )}
      {texty.poznamka && (
        <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">{texty.poznamka}</p>
      )}
      <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
        <cite className="not-italic">
          {texty.pravniZaklad}
          {" · "}
          <a
            className="underline decoration-dotted hover:text-slate-700 print:no-underline dark:hover:text-slate-200"
            href={texty.zdrojUrl}
            target="_blank"
            rel="noreferrer"
          >
            {UI[locale].spolecne.zdroj}
          </a>
        </cite>
      </p>
    </div>
  );
}
