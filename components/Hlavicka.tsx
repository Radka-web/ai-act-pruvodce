"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/locale";
import { CESTY, protejsek } from "@/lib/locale";
import { NAZEV_NASTROJE, NAZEV_NASTROJE_EN } from "@/content/meta";
import { UI } from "@/content/ui";

/** Textový přepínač jazyků CZ | EN (žádné vlajky - jazyk není stát). */
function PrepinacJazyka({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const par = protejsek(pathname ?? "/");
  return (
    <span
      className="shrink-0 whitespace-nowrap text-sm"
      aria-label={locale === "cs" ? "Přepnout jazyk" : "Switch language"}
    >
      {locale === "cs" ? (
        <>
          <span className="font-semibold" aria-current="true">
            CZ
          </span>
          <span className="text-slate-400 dark:text-slate-600"> | </span>
          <Link
            href={par.en}
            className="rounded text-slate-600 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-800 dark:text-slate-400 dark:focus-visible:outline-slate-200"
            lang="en"
            hrefLang="en"
          >
            EN
          </Link>
        </>
      ) : (
        <>
          <Link
            href={par.cs}
            className="rounded text-slate-600 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-800 dark:text-slate-400 dark:focus-visible:outline-slate-200"
            lang="cs"
            hrefLang="cs"
          >
            CZ
          </Link>
          <span className="text-slate-400 dark:text-slate-600"> | </span>
          <span className="font-semibold" aria-current="true">
            EN
          </span>
        </>
      )}
    </span>
  );
}

export function Hlavicka({ locale }: { locale: Locale }) {
  const nazev = locale === "cs" ? NAZEV_NASTROJE : NAZEV_NASTROJE_EN;
  const altLogo = UI[locale].spolecne.altLogo;
  const odkazy =
    locale === "cs"
      ? [
          { href: CESTY.pruvodce.cs, text: "Průvodce" },
          { href: CESTY.metodika.cs, text: "Metodika a zdroje" },
        ]
      : [
          { href: CESTY.pruvodce.en, text: "Guide" },
          { href: CESTY.metodika.en, text: "Methodology & sources" },
        ];

  return (
    <header className="border-b border-slate-200 bg-white print:hidden dark:border-slate-800 dark:bg-slate-900">
      <nav className="mx-auto max-w-4xl px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <Link
              href={CESTY.domov[locale]}
              className="font-bold tracking-tight"
            >
              {nazev}
            </Link>
            <a
              href="https://www.sme-union.cz/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-800 sm:block dark:focus-visible:outline-slate-200"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- lokální statické SVG; next/image při output:export nepřináší optimalizaci */}
              <img
                src="/brand/sme-union-logo.svg"
                alt={altLogo}
                width={112}
                height={55}
                className="-m-1 h-auto w-28 rounded-md p-1 dark:bg-white/90"
              />
            </a>
          </div>
          <div className="flex items-center gap-4 text-sm">
            {odkazy.map((o) => (
              <Link key={o.href} href={o.href} className="hover:underline">
                {o.text}
              </Link>
            ))}
            <PrepinacJazyka locale={locale} />
          </div>
        </div>
        <a
          href="https://www.sme-union.cz/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1.5 block w-fit rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-800 sm:hidden dark:focus-visible:outline-slate-200"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- lokální statické SVG; next/image při output:export nepřináší optimalizaci */}
          <img
            src="/brand/sme-union-logo.svg"
            alt={altLogo}
            width={92}
            height={45}
            className="-m-1 h-auto w-[92px] rounded-md p-1 dark:bg-white/90"
          />
        </a>
      </nav>
    </header>
  );
}

export function Paticka({ locale }: { locale: Locale }) {
  return (
    <footer className="border-t border-slate-200 bg-white print:hidden dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto max-w-4xl space-y-1 px-4 py-6 text-xs text-slate-500 dark:text-slate-400">
        {locale === "cs" ? (
          <>
            <p>
              Připravila{" "}
              <a
                href="https://sme-union.cz"
                className="underline dark:text-slate-300"
                target="_blank"
                rel="noreferrer"
              >
                Unie malých a středních podniků
              </a>{" "}
              pro své členy a všechny menší firmy. Informativní nástroj, nikoli
              právní služba.
            </p>
            <p>
              Odpovědi zůstávají jen ve vašem prohlížeči (místní úložiště) - na
              naše servery se nic neodesílá.
            </p>
            <p>
              <Link href={CESTY.soukromi.cs} className="underline dark:text-slate-300">
                Soukromí a technické údaje
              </Link>
            </p>
          </>
        ) : (
          <>
            <p>
              Created in Czechia by{" "}
              <a
                href="https://www.sme-union.cz/"
                className="underline dark:text-slate-300"
                target="_blank"
                rel="noopener noreferrer"
              >
                Unie malých a středních podniků
              </a>{" "}
              (Czech SME Union). An informative tool, not legal advice.
            </p>
            <p>
              This tool covers the EU-level AI Act only. National employment,
              data-protection, consumer-protection and supervisory rules may add
              further requirements.
            </p>
            <p>
              Your answers stay in your browser (local storage) - nothing is
              sent to our servers.{" "}
              <span className="text-slate-400 dark:text-slate-400">
                AI implementation:{" "}
                <a
                  href="https://agenti-ai.cz/"
                  className="rounded underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-800 dark:text-slate-300 dark:focus-visible:outline-slate-200"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Agenti AI
                </a>
              </span>
            </p>
            <p>
              <Link href={CESTY.soukromi.en} className="underline dark:text-slate-300">
                Privacy and technical data
              </Link>
            </p>
          </>
        )}
      </div>
    </footer>
  );
}
