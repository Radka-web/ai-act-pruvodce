import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Soukromí a technické údaje | AI Act bez paniky",
  description:
    "Jak průvodce pracuje s odpověďmi v prohlížeči a jaké technické údaje může zpracovat hosting.",
  alternates: {
    canonical: "/soukromi",
    languages: {
      "cs-CZ": "/soukromi",
      en: "https://aiactwithoutpanic.eu/privacy",
      "x-default": "https://aiactwithoutpanic.eu/privacy",
    },
  },
};

const ZASADY =
  "https://www.sme-union.cz/wp-content/uploads/2026/07/Zasady-ochrany-osobnich-udaju-a-cookies-SME-UNION-2026-v2.2.pdf";

export default function SoukromiPage() {
  return (
    <main className="mx-auto max-w-3xl space-y-8 px-4 py-12">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Soukromí a technické údaje</h1>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Krátké vysvětlení přímo pro tento průvodce. Poslední aktualizace
          3. 8. 2026.
        </p>
      </header>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">Kdo je správcem</h2>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Unie malých a středních podniků ČR, z.s., IČO 270 24 687, Újezd
          450/40, Malá Strana, 118 00 Praha 1. Pro otázky a uplatnění práv:
          {" "}
          <a className="underline" href="mailto:harantova@sme-union.cz">
            harantova@sme-union.cz
          </a>
          .
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">Odpovědi z průvodce</h2>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Odpovědi, výběr AI nástrojů a rozpracovaný postup zůstávají v místním
          úložišti vašeho prohlížeče. Report i soubory Word se vytvářejí přímo
          ve vašem zařízení. Obsah odpovědí ani volitelný název firmy se
          neposílá Unii ani hostingu. Data průvodce smažete tlačítkem „Vyplnit
          znovu“ nebo vymazáním dat tohoto webu v prohlížeči.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">Provoz webu a hosting</h2>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Při otevření webu může poskytovatel hostingu Vercel zpracovat běžné
          technické údaje, zejména IP adresu, čas požadavku, požadovanou stránku,
          typ zařízení a prohlížeče a bezpečnostní logy. Účelem je doručení
          webu, ochrana před zneužitím a diagnostika chyb. Právním základem je
          oprávněný zájem Unie na bezpečném a spolehlivém provozu podle čl. 6
          odst. 1 písm. f) GDPR. Bezpečnostní logy se podle obecných zásad Unie
          uchovávají zpravidla nejvýše 6 měsíců.
        </p>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Tento průvodce nenasazuje analytické ani marketingové cookies.
          Místní úložiště používá jen pro funkci, kterou si uživatel vyžádal.
          Vercel může technické údaje zpracovat také mimo EHP; použije přitom
          odpovídající mechanismus, například EU-US Data Privacy Framework nebo
          standardní smluvní doložky.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">Vaše práva</h2>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Za podmínek GDPR můžete žádat přístup, opravu, výmaz nebo omezení
          zpracování a vznést námitku proti zpracování z oprávněného zájmu.
          Stížnost můžete podat u Úřadu pro ochranu osobních údajů.
        </p>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Úplné informace, včetně příjemců, předávání a postupu při uplatnění
          práv, najdete v{" "}
          <a
            href={ZASADY}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline"
          >
            zásadách ochrany osobních údajů a cookies Unie
          </a>
          .
        </p>
      </section>
    </main>
  );
}
