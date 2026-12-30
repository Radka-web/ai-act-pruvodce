import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: {
      "cs-CZ": "/",
      en: "https://aiactwithoutpanic.eu/",
      "x-default": "https://aiactwithoutpanic.eu/",
    },
  },
};

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <section className="space-y-4">
        <p className="text-sm font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
          EU AI Act pro malé firmy a živnostníky
        </p>
        <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
          Zjistěte za 5 minut, co pro vás AI Act{" "}
          <span className="underline decoration-amber-400 decoration-4 underline-offset-4">
            opravdu znamená
          </span>{" "}
          - a co ne.
        </h1>
        <p className="max-w-2xl text-slate-600 dark:text-slate-300">
          Od 2. srpna 2026 musí být v některých situacích lidem jasné, že
          komunikují s AI nebo že některý zveřejněný obsah vytvořila AI. Kolem
          AI Actu se šíří zbytečná panika - většina malých firem potřebuje jen
          pár jednoduchých kroků. Začněte výběrem AI nástrojů, které
          používáte, nebo odpovězte ručně na 12–13 otázek - a dostanete
          poctivou první orientaci s citacemi zákona i editovatelné šablony
          dokumentů.
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            href="/pruvodce"
            className="rounded-xl bg-slate-900 px-6 py-3 font-medium text-white hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-300"
          >
            Spustit průvodce zdarma
          </Link>
          <span className="text-sm text-slate-500 dark:text-slate-400">
            Bez registrace · odpovědi neopouštějí váš prohlížeč
          </span>
        </div>
      </section>

      <section className="mt-14 grid gap-4 sm:grid-cols-3">
        {[
          {
            titulek: "5 minut, česky",
            text: "Žádná právničina. Otázky ano/ne a u každé vysvětlení, proč se ptáme.",
          },
          {
            titulek: "Poctivě, s citacemi",
            text: "U každé povinnosti přesný článek nařízení a odkaz na zdroj. A hlavně: řekneme vám i to, co se vás NETÝKÁ.",
          },
          {
            titulek: "Editovatelné šablony dokumentů",
            text: "Interní směrnice, registr AI nástrojů, texty oznámení i záznam o školení - ve Wordu, připravené k doplnění vašich údajů.",
          },
        ].map((b) => (
          <div
            key={b.titulek}
            className="flex flex-col justify-center rounded-2xl border border-slate-200 bg-white p-5 text-center dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="font-semibold">{b.titulek}</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {b.text}
            </p>
          </div>
        ))}
      </section>

      <section className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-lg font-bold">
          Co právě platí (stav k 5. 9. 2026)
        </h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <li>
            <strong>Platí už dnes (od 2. 2. 2025):</strong> škodlivé praktiky
            jsou zakázané a firmy mají přijímat opatření na podporu AI
            gramotnosti lidí, kteří AI používají jejich jménem.
          </li>
          <li>
            <strong>Platí od 2. 8. 2026:</strong> lidé mají poznat, když mluví
            s chatbotem, a označovat se musí deep fakes a některé AI texty.
          </li>
          <li>
            <strong>Od 2. 12. 2026:</strong> přibudou dva úzce vymezené zákazy
            týkající se intimního obsahu bez výslovného souhlasu zobrazené
            osoby a materiálů zachycujících sexuální zneužívání dětí.
          </li>
          <li>
            <strong>Platný odklad:</strong> nařízení (EU) 2026/1744 posunulo
            pravidla pro vysoce rizikové systémy podle přílohy III na
            2. 12. 2027 a pravidla pro systémy spojené s výrobky podle přílohy
            I na 2. 8. 2028.
          </li>
        </ul>
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          Detaily a zdroje najdete v{" "}
          <Link href="/metodika" className="underline">
            metodice
          </Link>
          .
        </p>
      </section>

      <section className="mt-14 flex flex-col items-start gap-3 rounded-2xl bg-slate-900 p-6 text-white dark:border dark:border-slate-700 dark:bg-slate-900">
        <h2 className="text-lg font-bold">
          Připraveno Unií malých a středních podniků
        </h2>
        <p className="text-sm text-slate-200">
          Pomáháme menším firmám s dotacemi, digitalizací i AI. Tento nástroj je
          zdarma pro všechny - členům Unie navíc rádi pomůžeme osobně, včetně
          zavedení AI do praxe.
        </p>
        <a
          href="https://sme-union.cz"
          target="_blank"
          rel="noreferrer"
          className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-100"
        >
          Více o Unii MSP
        </a>
      </section>

      <p className="mt-10 text-xs leading-relaxed text-slate-400 dark:text-slate-400">
        Nástroj je informativní pomůcka, nikoli právní služba. Výstupy jsou
        podkladem pro vaše rozhodnutí či konzultaci s odborníkem.
      </p>
    </main>
  );
}
