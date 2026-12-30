import type { Metadata } from "next";
import { EN_EDICE_VERZE, PRAVNI_STAV_KE_DNI, VERZE_OBSAHU } from "@/content/meta";
import { KATALOG_REVIZE, KATALOG_VERZE } from "@/content/katalog";
import { datumLokalne } from "@/lib/locale";

export const metadata: Metadata = {
  title: "Methodology and sources - AI Act, without the panic",
  description:
    "How the tool works, what it draws on and what it does not do. Legal status, key dates and all sources.",
  alternates: {
    canonical: "/methodology",
    languages: {
      "cs-CZ": "https://ai-akt.sme-union.cz/metodika",
      en: "/methodology",
      "x-default": "/methodology",
    },
  },
};

const ZDROJE: { nazev: string; url: string; pozn: string }[] = [
  {
    nazev: "Regulation (EU) 2024/1689 (the AI Act) - consolidated English text as of 27 July 2026, EUR-Lex",
    url: "https://eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27/eng",
    pozn: "The primary source of every citation (Articles 4, 5, 50, 99, Annex III).",
  },
  {
    nazev: "European Commission: AI Act - governance and enforcement",
    url: "https://digital-strategy.ec.europa.eu/en/policies/ai-act-governance-and-enforcement",
    pozn: "How the EU AI Office and national competent authorities share supervision.",
  },
  {
    nazev: "European Commission: AI Act overview (regulatory framework for AI)",
    url: "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai",
    pozn: "Official overview of the risk-based framework.",
  },
  {
    nazev: "AI Act Service Desk and Single Information Platform",
    url: "https://digital-strategy.ec.europa.eu/en/news/commission-launches-ai-act-service-desk-and-single-information-platform-support-ai-act",
    pozn: "The Commission’s official support service, including its own Compliance Checker.",
  },
  {
    nazev: "Regulation (EU) 2026/1744 (Digital Omnibus), EUR-Lex",
    url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32026R1744",
    pozn: "Final changes to Article 4, new Article 5 prohibitions, the Article 111(4) transition and the high-risk delays.",
  },
  {
    nazev: "European Commission: Article 50 transparency guidelines (OJ C/2026/6005, 12 November 2026)",
    url: "https://eur-lex.europa.eu/eli/C/2026/6005/oj",
    pozn: "Guidance on synthetic-content marking, deep fakes, public-interest texts and disclosure duties.",
  },
  {
    nazev: "Regulation (EU) 2016/679 (GDPR) - English text, EUR-Lex",
    url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj?locale=en",
    pozn: "Automated decisions (Article 22), biometric data.",
  },
];

export default function MethodologyPage() {
  return (
    <main className="mx-auto max-w-3xl space-y-10 px-4 py-12">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Methodology and sources</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Legal status as of{" "}
          <strong>{datumLokalne(PRAVNI_STAV_KE_DNI, "en")}</strong> · English
          edition {EN_EDICE_VERZE} · shared assessment core {VERZE_OBSAHU}
        </p>
      </header>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">How the tool works</h2>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          We compare your answers with a database of obligations, prohibitions
          and recommendations built from the wording of the AI Act and related
          EU documents. Every item in the report cites the exact article of the
          regulation with a link to the source. The assessment runs entirely in
          your browser: answers are stored only in its local storage (delete
          them with “Start over”) and are never sent to our servers - we cannot
          see them. Technical visit data (such as your IP address) is processed
          by the hosting provider Vercel for security and operation. Details
          are in the privacy notice linked in the footer. The English edition
          uses the same assessment core as the
          Czech original - identical answers produce identical results in both
          languages.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">How the tool catalogue works</h2>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          The catalogue path saves time: you select the tools you use (for
          example ChatGPT or Tidio) and confirm what you actually use them for.
          From the confirmed <em>use</em> - never from the product brand alone -
          the guide suggests answers to the same questions the manual path
          asks, explains each suggestion and shows everything for review and
          editing before the report is created. Your manual change always wins.
          A product brand by itself creates no obligation: the same tool can be
          used internally (minimal impact) or in ways the AI Act targets - the
          purpose, the people affected and the degree of human control decide.
          The tool list is indicative, says nothing about specific products’
          features and can be extended with your own entry. Catalogue version{" "}
          {KATALOG_VERZE}, last reviewed {datumLokalne(KATALOG_REVIZE, "en")}.
          Your tool selection, like your answers, is never sent anywhere.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">Key dates</h2>
        <ul className="space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <li>
            <strong>2 February 2025</strong> - prohibited AI practices
            (Article 5) and AI literacy (Article 4).
          </li>
          <li>
            <strong>2 August 2025</strong> - rules for general-purpose AI
            models (GPAI models), governance, the penalty framework.
          </li>
          <li>
            <strong>2 August 2026</strong> - transparency (Article 50):
            chatbots, disclosure of deep fakes and certain AI texts.
          </li>
          <li>
            <strong>2 December 2026</strong> - new prohibitions in Article
            5(1)(ba) and (bb), and the deadline for older synthetic-content
            systems to comply with Article 50(2) machine-readable marking.
          </li>
          <li>
            <strong>2 December 2027</strong> - high-risk AI rules under Annex
            III, including certain recruitment, scoring and education uses.
          </li>
          <li>
            <strong>2 August 2028</strong> - high-risk AI rules for systems
            connected with regulated products under Annex I.
          </li>
        </ul>
        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          Regulation (EU) 2026/1744 was published on 24 July 2026 and entered
          into force on 27 July 2026. These delays are therefore law, not a
          proposal or expected timetable.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">Who does the AI Act apply to (Article 2)?</h2>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          The AI Act can also reach businesses established outside the EU: it
          applies, among other cases, where a provider places an AI system on
          the market or puts it into service in the EU, and where the output
          produced by an AI system is used in the EU. A provider develops an AI
          system and places it on the market or puts it into service under its
          own name; a deployer is a business using an AI system under its
          authority. This tool focuses on the deployer perspective and flags
          when you may also be a provider.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">Who enforces the AI Act in the EU?</h2>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Supervision is shared: the European Commission’s AI Office oversees
          general-purpose AI models and coordinates consistent application,
          while national competent authorities designated by each member state
          supervise most other obligations and handle complaints. Several
          member states were still completing their national set-up as of the
          legal-status date. National law may add further requirements beyond
          the EU-level AI Act - this tool does not assess employment, consumer,
          data-protection or other national rules.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">The Commission’s official tools</h2>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          The European Commission runs the official AI Act Service Desk with a
          Compliance Checker. We recommend it as an authoritative reference.
          This tool differs in focus: plain language for small businesses, a
          prioritised action plan and editable Word templates. It does not
          replace the official resources.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">Sources</h2>
        <ul className="space-y-3 text-sm">
          {ZDROJE.map((z) => (
            <li key={z.url}>
              <a
                href={z.url}
                target="_blank"
                rel="noreferrer"
                className="font-medium underline decoration-dotted hover:text-slate-600 dark:hover:text-slate-300"
              >
                {z.nazev}
              </a>
              <span className="block text-xs text-slate-500 dark:text-slate-400">{z.pozn}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">What this tool does not do</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <li>
            It does not provide legal advice and does not replace an individual
            assessment - it is a qualified first orientation.
          </li>
          <li>
            It does not cover in depth the obligations of AI providers
            (Articles 16–25; for general-purpose AI models Articles 51–55),
            importers and distributors (Articles 23–24), or the full deployer
            regime for high-risk systems (Article 26) - seek professional
            advice there.
          </li>
          <li>
            It does not decide whether a specific system falls under the
            Article 6(3) exception - the result is a first orientation, not a
            classification of your system.
          </li>
          <li>
            It covers the EU-level AI Act only. National employment,
            data-protection, consumer-protection and supervisory rules may add
            further requirements.
          </li>
          <li>
            It does not actively assess the new prohibitions that have applied
            since 2 December 2026 to intimate content made without the depicted
            person&apos;s explicit consent and to material depicting child sexual
            abuse. Consult the full amended Article 5 for those cases.
          </li>
          <li>
            It never sends your answers to any server - so there is nobody who
            could read them; the hosting processes ordinary technical visit
            data only.
          </li>
        </ul>
      </section>

      <section className="space-y-1">
        <h2 className="text-lg font-bold">Changelog</h2>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          0.3.2 beta (30 December 2026) - prohibitions in Article 5(1)(ba) and
          (bb) shown as applicable since 2 December 2026, including in the
          deep-fake card; the Article 50(2) transition period shown as expired
          on the same date; Commission Article 50 guidelines cited from the
          Official Journal (C/2026/6005); notes on machinery and biometrics
          made more precise; links point to the consolidated text of the
          Regulation; legal status re-verified as of 30 December 2026.
          Assessment logic unchanged. Shared assessment core 1.1.2.
        </p>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          0.3.1 beta (5 September 2026) - placement of the AI-origin notice
          under the Commission Article 50 guidelines (at the start of the
          text); legal status re-verified as of 5 September 2026. Assessment
          logic unchanged. Shared assessment core 1.1.1.
        </p>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          0.3.0 beta (3 August 2026) - Regulation (EU) 2026/1744 and the final
          Commission Article 50 guidelines incorporated; legal status and
          privacy information updated; download accessibility and social
          metadata improved. Shared assessment core 1.1.0.
        </p>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          0.2.0 beta ({datumLokalne("2026-07-19", "en")}) - the English
          edition moved to its own domain, aiactwithoutpanic.eu. Old
          /en addresses redirect here permanently. Content and the shared
          assessment core 1.0.2 are unchanged.
        </p>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          0.1.2 beta (18 July 2026) - proper dark
          mode following the system preference across the whole tool and
          centred value cards on the landing page. Assessment logic, catalogue
          and documents unchanged. Shared assessment core 1.0.2.
        </p>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          0.1.1 beta (18 July 2026) - fixes from
          independent production QA: catalogue entry “Custom chatbot” fully
          localised (including search), English accessible name of the SME
          Union logo, a broader wording of the provider role option (first use
          in your own business, rebranding, substantial modification) and a
          non-wrapping language switcher on mobile. Shared assessment core
          1.0.1.
        </p>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          0.1.0 beta (18 July 2026) - first public beta of the English EU
          Edition, built on the shared assessment core 1.0.0.
        </p>
      </section>
    </main>
  );
}
