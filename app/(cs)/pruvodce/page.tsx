import type { Metadata } from "next";
import { Pruvodce } from "@/components/Pruvodce";

export const metadata: Metadata = {
  title: "Průvodce - AI Act bez paniky",
  description:
    "Odpovězte na pár otázek a zjistěte, co pro vás EU AI Act znamená - a co ne.",
  alternates: {
    canonical: "/pruvodce",
    languages: {
      "cs-CZ": "/pruvodce",
      en: "https://aiactwithoutpanic.eu/guide",
      "x-default": "https://aiactwithoutpanic.eu/guide",
    },
  },
};

export default function PruvodcePage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <Pruvodce locale="cs" />
    </main>
  );
}
