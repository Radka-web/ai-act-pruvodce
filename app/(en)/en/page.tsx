import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: {
      "cs-CZ": "https://ai-akt.sme-union.cz/",
      en: "/",
      "x-default": "/",
    },
  },
};

export default function HomeEn() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <section className="space-y-4">
        <p className="text-sm font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
          EU AI Act for small businesses and sole traders
        </p>
        <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
          Find out in five minutes what the AI Act{" "}
          <span className="underline decoration-amber-400 decoration-4 underline-offset-4">
            actually means
          </span>{" "}
          for your business - and what it does not.
        </h1>
        <p className="max-w-2xl text-slate-600 dark:text-slate-300">
          Answer a few plain-language questions or select the AI tools you use.
          You will receive a practical starter report, a prioritised action
          plan and editable Word templates. No account is required and your
          answers stay in your browser.
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            href="/guide"
            className="rounded-xl bg-slate-900 px-6 py-3 font-medium text-white hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-300"
          >
            Start the free self-check
          </Link>
          <span className="text-sm text-slate-500 dark:text-slate-400">
            No registration · no answers sent to our servers · EU-level
            guidance
          </span>
        </div>
      </section>

      <section className="mt-14 grid gap-4 sm:grid-cols-3">
        {[
          {
            titulek: "Five minutes, plain English",
            text: "No legal fog. Yes/no questions, each with a short note on why we ask.",
          },
          {
            titulek: "Clear answers with legal sources",
            text: "Every obligation cites the exact article of the regulation with a link to the source. And crucially: we also tell you what does NOT apply to you.",
          },
          {
            titulek: "Editable documents you can actually use",
            text: "An internal AI use policy, an AI tools register, Article 50 notices and a training record - in Word, ready for your details.",
          },
        ].map((b) => (
          <div
            key={b.titulek}
            className="flex flex-col justify-center rounded-2xl border border-slate-200 bg-white p-5 text-center dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="font-semibold">{b.titulek}</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{b.text}</p>
          </div>
        ))}
      </section>

      <section className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-lg font-bold">
          What applies now (status: 30 December 2026)
        </h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <li>
            <strong>Applies already (since 2 February 2025):</strong> harmful
            practices are prohibited, and businesses must take measures to
            support the AI literacy of people using AI on their behalf.
          </li>
          <li>
            <strong>Has applied since 2 August 2026:</strong> people must be able to tell
            when they are talking to a chatbot, and deep fakes and certain AI
            texts must be labelled.
          </li>
          <li>
            <strong>Has applied since 2 December 2026:</strong>{" "}
            two narrowly defined
            prohibitions cover intimate content made without the depicted
            person&apos;s explicit consent and material depicting child sexual
            abuse.
          </li>
          <li>
            <strong>Delay now in force:</strong> Regulation (EU) 2026/1744
            moved the Annex III high-risk rules to 2 December 2027 and the
            Annex I product-related rules to 2 August 2028.
          </li>
        </ul>
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          Details and sources in the{" "}
          <Link href="/methodology" className="underline">
            methodology
          </Link>
          .
        </p>
      </section>

      <section className="mt-14 flex flex-col items-start gap-3 rounded-2xl bg-slate-900 p-6 text-white dark:border dark:border-slate-700 dark:bg-slate-900">
        <h2 className="text-lg font-bold">
          Created in Czechia by the Czech SME Union
        </h2>
        <p className="text-sm text-slate-200">
          Unie malých a středních podniků (Czech SME Union) helps smaller
          businesses with grants, digitalisation and AI. This tool is free for
          everyone operating in the EU.
        </p>
        <a
          href="https://www.sme-union.cz/"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-100"
        >
          About the Czech SME Union
        </a>
      </section>

      <p className="mt-10 text-xs leading-relaxed text-slate-400 dark:text-slate-400">
        This tool provides general information and is not legal advice. It
        covers the EU-level AI Act only and its outputs are a first orientation
        for your own decisions or professional advice.
      </p>
    </main>
  );
}
