/**
 * Generátor náhledů pro vizuální QA - spouští se JEN s RENDER_NAHLEDY=1
 * (v běžném `npm test` se přeskočí). Zapisuje .docx do adresáře z
 * NAHLEDY_DIR pro následný převod LibreOffice → PDF → PNG.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { Packer } from "docx";
import { describe, expect, it } from "vitest";
import { sestavDocument } from "@/lib/docx";
import { vsechnyDokumenty } from "@/lib/dokumenty";
import { classify } from "@/lib/engine";
import { VYCHOZI_ODPOVEDI } from "@/content/otazky";
import type { Answers } from "@/lib/types";

const plne: Answers = {
  ...VYCHOZI_ODPOVEDI,
  pouzivaAI: true,
  role: "both",
  zamestnanciPouzivajiAI: true,
  chatbotProZakazniky: true,
  publikujeAIObsah: true,
  deepfake: true,
  biometrieNeboEmoce: true,
  emoceNaPracovisti: false,
  aiPriNaboru: true,
  sektor: "sluzby",
  velikost: "do10",
};

describe.runIf(process.env.RENDER_NAHLEDY === "1")("render náhledů", () => {
  it("zapíše všechny čtyři .docx", async () => {
    const cil = process.env.NAHLEDY_DIR!;
    mkdirSync(cil, { recursive: true });
    const locale = (process.env.NAHLEDY_LOCALE === "en" ? "en" : "cs") as "cs" | "en";
    const dokumenty = vsechnyDokumenty(plne, classify(plne), locale);
    expect(dokumenty).toHaveLength(4);
    for (const d of dokumenty) {
      const buffer = await Packer.toBuffer(sestavDocument(d));
      writeFileSync(join(cil, d.nazevSouboru), buffer);
    }
  }, 30000);
});
