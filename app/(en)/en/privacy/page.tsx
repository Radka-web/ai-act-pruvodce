import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy and technical data | AI Act, without the panic",
  description:
    "How the guide keeps answers in your browser and which technical data the hosting provider may process.",
  alternates: {
    canonical: "/privacy",
    languages: {
      "cs-CZ": "https://ai-akt.sme-union.cz/soukromi",
      en: "/privacy",
      "x-default": "/privacy",
    },
  },
};

const FULL_NOTICE =
  "https://www.sme-union.cz/wp-content/uploads/2026/07/Zasady-ochrany-osobnich-udaju-a-cookies-SME-UNION-2026-v2.2.pdf";

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl space-y-8 px-4 py-12">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Privacy and technical data</h1>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          A short explanation specific to this guide. Last updated 3 August
          2026.
        </p>
      </header>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">Controller</h2>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Unie malých a středních podniků ČR, z.s. (Czech SME Union), company
          ID 270 24 687, Újezd 450/40, Malá Strana, 118 00 Prague 1, Czechia.
          For privacy questions and rights requests:{" "}
          <a className="underline" href="mailto:harantova@sme-union.cz">
            harantova@sme-union.cz
          </a>
          .
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">Your guide answers</h2>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Your answers, AI tool selection and progress stay in your browser&apos;s
          local storage. The report and Word files are created on your device.
          Neither the answer content nor the optional company name is sent to
          the Union or the hosting provider. Delete the guide data with “Start
          over” or by clearing this site&apos;s data in your browser.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">Website operation and hosting</h2>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          When the site is opened, hosting provider Vercel may process ordinary
          technical data such as the IP address, request time, requested page,
          device and browser type, and security logs. The purposes are delivery,
          abuse prevention and error diagnosis. The legal basis is the Union&apos;s
          legitimate interest in secure and reliable operation under Article
          6(1)(f) GDPR. Under the Union&apos;s general notice, security logs are
          normally kept for no longer than six months.
        </p>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          This guide sets no analytics or marketing cookies. It uses local
          storage only for the function requested by the user. Vercel may also
          process technical data outside the EEA using an appropriate mechanism
          such as the EU-US Data Privacy Framework or Standard Contractual
          Clauses.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">Your rights</h2>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Subject to the GDPR, you may request access, rectification, erasure or
          restriction and object to processing based on legitimate interests.
          You may lodge a complaint with the Czech Office for Personal Data
          Protection or your local supervisory authority.
        </p>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          For complete information on recipients, transfers and how to exercise
          your rights, read the Czech SME Union&apos;s{" "}
          <a
            href={FULL_NOTICE}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline"
          >
            full privacy and cookies notice
          </a>
          .
        </p>
      </section>
    </main>
  );
}
