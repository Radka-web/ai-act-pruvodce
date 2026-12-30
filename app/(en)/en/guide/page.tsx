import type { Metadata } from "next";
import { Pruvodce } from "@/components/Pruvodce";

export const metadata: Metadata = {
  title: "Guide - AI Act, without the panic",
  description:
    "Answer a few plain-language questions and find out what the EU AI Act means for your business - and what it does not.",
  alternates: {
    canonical: "/guide",
    languages: {
      "cs-CZ": "https://ai-akt.sme-union.cz/pruvodce",
      en: "/guide",
      "x-default": "/guide",
    },
  },
};

export default function GuidePage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <Pruvodce locale="en" />
    </main>
  );
}
