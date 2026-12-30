import JSZip from "jszip";
import { Packer } from "docx";
import { beforeAll, describe, expect, it } from "vitest";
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

const CESKE_ZNAKY = /[ěščřžýáíéúůťďňĚŠČŘŽÝÁÍÉÚŮŤĎŇ]/;
const POVOLENO = ["Unie malých a středních podniků"];
const bezPovolenych = (s: string) =>
  POVOLENO.reduce((x, p) => x.split(p).join(""), s);

const rozbalene: Record<string, { dokumentXml: string; headerXml: string; footerXml: string }> = {};

beforeAll(async () => {
  const dokumenty = vsechnyDokumenty(plne, classify(plne), "en");
  expect(dokumenty.map((d) => d.nazevSouboru).sort()).toEqual([
    "AI-literacy-training-record.docx",
    "AI-tools-register.docx",
    "Article-50-transparency-notices.docx",
    "internal-AI-use-policy.docx",
  ]);
  for (const d of dokumenty) {
    const buffer = await Packer.toBuffer(sestavDocument(d));
    const zip = await JSZip.loadAsync(buffer);
    const soubory = Object.keys(zip.files);
    const precti = async (regex: RegExp) => {
      const jmeno = soubory.find((s) => regex.test(s));
      return jmeno ? await zip.files[jmeno].async("string") : "";
    };
    rozbalene[d.nazevSouboru] = {
      dokumentXml: await precti(/^word\/document\.xml$/),
      headerXml: await precti(/^word\/header\d*\.xml$/),
      footerXml: await precti(/^word\/footer\d*\.xml$/),
    };
  }
}, 30000);

describe("anglické DOCX (EU Edition)", () => {
  it("hlavička a patička jsou anglické, s evropským datem", () => {
    for (const [jmeno, r] of Object.entries(rozbalene)) {
      expect(r.headerXml, jmeno).toContain("AI ACT, WITHOUT THE PANIC");
      expect(r.headerXml, jmeno).toContain("CZECH SME UNION");
      expect(r.footerXml, jmeno).toContain("Legal status as of 30 December 2026");
      expect(r.footerXml, jmeno).toContain("Informative template, not legal advice");
      expect(r.footerXml, jmeno).toMatch(/Page .*NUMPAGES/s);
    }
  });

  it("[COMPLETE: …] pole jsou přítomná a zvýrazněná; [DOPLŇTE] nikde", () => {
    for (const [jmeno, r] of Object.entries(rozbalene)) {
      expect(r.dokumentXml, jmeno).not.toContain("[DOPLŇTE");
    }
    const policy = rozbalene["internal-AI-use-policy.docx"].dokumentXml;
    expect(policy).toContain("[COMPLETE: company name, registration number]");
    expect(policy).toContain('w:fill="FDE68A"');
  });

  it("žádné české zbytky kromě názvu Unie", () => {
    for (const [jmeno, r] of Object.entries(rozbalene)) {
      const text = (r.dokumentXml + r.headerXml + r.footerXml).replace(/<[^>]+>/g, " ");
      expect(bezPovolenych(text), jmeno).not.toMatch(CESKE_ZNAKY);
    }
  });

  it("EN patička dokumentů nese autorství Unie a Agenti AI", () => {
    const policy = rozbalene["internal-AI-use-policy.docx"].dokumentXml;
    expect(policy).toContain("Created by the Czech SME Union");
    expect(policy).toContain("AI implementation by Agenti AI");
  });

  it("registr je landscape s pevnými šířkami, ostatní portrait (mobilní systém v0.5.2 zachován)", () => {
    for (const [jmeno, r] of Object.entries(rozbalene)) {
      const jeRegistr = jmeno === "AI-tools-register.docx";
      expect(r.dokumentXml.includes('w:orient="landscape"'), jmeno).toBe(jeRegistr);
      expect(r.dokumentXml, jmeno).not.toMatch(/<w:tblW[^/]*w:type="pct"/);
      expect(r.dokumentXml, jmeno).not.toMatch(/<w:tcW[^/]*w:type="pct"/);
    }
    const registr = rozbalene["AI-tools-register.docx"].dokumentXml;
    expect(registr).toContain('<w:tblLayout w:type="fixed"/>');
    expect(registr).toContain("EXAMPLE · ");
    // policy a notices bez tabulek (panely/podpisy jsou odstavce)
    expect(
      (rozbalene["internal-AI-use-policy.docx"].dokumentXml.match(/<w:tbl>/g) ?? []).length
    ).toBe(0);
    expect(
      (rozbalene["Article-50-transparency-notices.docx"].dokumentXml.match(/<w:tbl>/g) ?? []).length
    ).toBe(0);
  });

  it("klíčová anglická terminologie nařízení je přítomná", () => {
    const vse = Object.values(rozbalene)
      .map((r) => r.dokumentXml)
      .join(" ");
    for (const pojem of [
      "AI literacy",
      "deep fake",
      "Article 50",
      "GDPR",
    ]) {
      expect(vse).toContain(pojem);
    }
  });
});
