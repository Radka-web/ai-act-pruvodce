import { readFileSync } from "node:fs";
import { join } from "node:path";
import JSZip from "jszip";
import { Packer } from "docx";
import { beforeAll, describe, expect, it } from "vitest";
import { sestavDocument } from "@/lib/docx";
import { vsechnyDokumenty, type Dokument } from "@/lib/dokumenty";
import { classify } from "@/lib/engine";
import { VYCHOZI_ODPOVEDI } from "@/content/otazky";
import { PRAVNI_STAV_KE_DNI, VERZE_OBSAHU } from "@/content/meta";
import type { Answers } from "@/lib/types";

const datumCz = (iso: string) => {
  const [r, m, d] = iso.split("-");
  return `${Number(d)}. ${Number(m)}. ${r}`;
};

/** Komplexní scénář, který vygeneruje všechny čtyři dokumenty. */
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

interface Rozbaleny {
  dokument: Dokument;
  soubory: string[];
  dokumentXml: string;
  headerXml: string;
  footerXml: string;
}

const rozbalene: Record<string, Rozbaleny> = {};

beforeAll(async () => {
  const dokumenty = vsechnyDokumenty(plne, classify(plne));
  expect(dokumenty).toHaveLength(4);
  for (const d of dokumenty) {
    const buffer = await Packer.toBuffer(sestavDocument(d));
    expect(buffer.length).toBeGreaterThan(4000);
    expect(buffer[0]).toBe(0x50); // P
    expect(buffer[1]).toBe(0x4b); // K
    const zip = await JSZip.loadAsync(buffer);
    const soubory = Object.keys(zip.files);
    const precti = async (regex: RegExp) => {
      const jmeno = soubory.find((s) => regex.test(s));
      return jmeno ? await zip.files[jmeno].async("string") : "";
    };
    rozbalene[d.nazevSouboru] = {
      dokument: d,
      soubory,
      dokumentXml: await precti(/^word\/document\.xml$/),
      headerXml: await precti(/^word\/header\d*\.xml$/),
      footerXml: await precti(/^word\/footer\d*\.xml$/),
    };
  }
}, 30000);

describe("DOCX struktura (v0.5.0)", () => {
  it("1+2. všechny čtyři dokumenty se zabalí a mají header i footer", () => {
    expect(Object.keys(rozbalene)).toHaveLength(4);
    for (const r of Object.values(rozbalene)) {
      expect(r.headerXml, r.dokument.nazevSouboru).toContain("AI ACT BEZ PANIKY");
      expect(r.headerXml).toContain("Unie malých a středních podniků");
      expect(r.footerXml.length, r.dokument.nazevSouboru).toBeGreaterThan(100);
    }
  });

  it("3. footer obsahuje číslo stránky, právní stav a verzi", () => {
    for (const r of Object.values(rozbalene)) {
      expect(r.footerXml).toMatch(/PAGE/);
      expect(r.footerXml).toMatch(/NUMPAGES/);
      expect(r.footerXml).toContain(datumCz(PRAVNI_STAV_KE_DNI));
      expect(r.footerXml).toContain(`verze obsahu ${VERZE_OBSAHU}`);
      expect(r.footerXml).toContain("Informativní šablona, nikoli právní služba");
    }
  });

  it("4+5. registr je landscape (i skutečnými rozměry), ostatní portrait", () => {
    for (const r of Object.values(rozbalene)) {
      const jeRegistr = r.dokument.nazevSouboru.includes("registr");
      const pgSz = r.dokumentXml.match(/<w:pgSz[^/]*\/>/)?.[0] ?? "";
      if (jeRegistr) {
        expect(pgSz).toContain('w:orient="landscape"');
        expect(pgSz).toContain('w:w="16838"');
        expect(pgSz).toContain('w:h="11906"');
      } else {
        expect(pgSz, r.dokument.nazevSouboru).not.toContain("landscape");
        expect(pgSz).toContain('w:w="11906"');
      }
    }
  });

  const mrizky = (xml: string): number[][] =>
    (xml.match(/<w:tblGrid>.*?<\/w:tblGrid>/gs) ?? []).map((g) =>
      (g.match(/w:w="(\d+)"/g) ?? []).map((m) => Number(m.match(/\d+/)![0]))
    );

  it("6. registr: mřížka se 7 explicitními šířkami + opakovaná hlavička", () => {
    const r = rozbalene["registr-AI-nastroju.docx"];
    const sedmisloupcova = mrizky(r.dokumentXml).find((g) => g.length === 7);
    expect(sedmisloupcova).toBeDefined();
    for (const w of sedmisloupcova!) expect(w).toBeGreaterThan(500);
    expect(r.dokumentXml).toContain("<w:tblHeader");
  });

  it("7. prezenční listina: mřížka se 4 explicitními šířkami + opakovaná hlavička", () => {
    const r = rozbalene["zaznam-skoleni-AI-gramotnost.docx"];
    const ctyrsloupcova = mrizky(r.dokumentXml).find((g) => g.length === 4);
    expect(ctyrsloupcova).toBeDefined();
    for (const w of ctyrsloupcova!) expect(w).toBeGreaterThan(500);
    expect(r.dokumentXml).toContain("<w:tblHeader");
  });

  it("8. [DOPLŇTE] zůstalo v obsahu a je zvýrazněné amber výplní", () => {
    for (const jmeno of ["smernice-pouzivani-AI.docx", "registr-AI-nastroju.docx"]) {
      const r = rozbalene[jmeno];
      expect(r.dokumentXml, jmeno).toContain("[DOPLŇTE");
      expect(r.dokumentXml, jmeno).toContain('w:fill="FDE68A"');
    }
  });

  it("9. klíčové podmíněné texty zůstaly (význam beze změny)", () => {
    const oznameni = rozbalene["texty-oznameni-cl50.docx"].dokumentXml;
    expect(oznameni).toContain("jsem AI asistent společnosti");
    expect(oznameni).toContain("Podoba nebo hlas zobrazené osoby");
    const smernice = rozbalene["smernice-pouzivani-AI.docx"].dokumentXml;
    expect(smernice).toContain("AI gramotnost (čl. 4 AI Actu)");
  });

  it("10. generátor nepoužívá žádný síťový požadavek", () => {
    for (const soubor of ["docx.ts", "dokumenty.ts"]) {
      const zdroj = readFileSync(join(__dirname, "..", soubor), "utf-8");
      expect(zdroj).not.toMatch(/fetch\(|XMLHttpRequest|axios|sendBeacon/);
    }
  });

  it("podpisové bloky jsou svislé řádky s linkou, ne vícesloupcové tabulky", () => {
    for (const [jmeno, hledat] of [
      ["smernice-pouzivani-AI.docx", "Jméno a funkce: "],
      ["zaznam-skoleni-AI-gramotnost.docx", "Školitel / odpovědná osoba: "],
    ] as const) {
      const x = rozbalene[jmeno].dokumentXml;
      expect(x, jmeno).toContain(hledat);
      expect(x).toContain("_".repeat(34));
    }
  });

  it("mobilní kompatibilita: panely nejsou tabulky, žádné pct šířky, datové tabulky DXA+fixed", () => {
    // směrnice a oznámení nemají ŽÁDNOU tabulku (panely i podpisy jsou odstavce)
    expect(
      (rozbalene["smernice-pouzivani-AI.docx"].dokumentXml.match(/<w:tbl>/g) ?? []).length
    ).toBe(0);
    expect(
      (rozbalene["texty-oznameni-cl50.docx"].dokumentXml.match(/<w:tbl>/g) ?? []).length
    ).toBe(0);
    // registr a školení mají právě jednu skutečnou datovou tabulku
    expect(
      (rozbalene["registr-AI-nastroju.docx"].dokumentXml.match(/<w:tbl>/g) ?? []).length
    ).toBe(1);
    expect(
      (rozbalene["zaznam-skoleni-AI-gramotnost.docx"].dokumentXml.match(/<w:tbl>/g) ?? []).length
    ).toBe(1);
    for (const r of Object.values(rozbalene)) {
      // žádná tabulka nemá procentní celkovou šířku ani pct buňky
      expect(r.dokumentXml, r.dokument.nazevSouboru).not.toMatch(/<w:tblW[^/]*w:type="pct"/);
      expect(r.dokumentXml).not.toMatch(/<w:tcW[^/]*w:type="pct"/);
    }
    for (const jmeno of ["registr-AI-nastroju.docx", "zaznam-skoleni-AI-gramotnost.docx"]) {
      const x = rozbalene[jmeno].dokumentXml;
      expect(x, jmeno).toMatch(/<w:tblW[^/]*w:type="dxa"/);
      expect(x).toContain('<w:tblLayout w:type="fixed"/>');
    }
    // panel má odstavcové stínování (shading na pPr, ne v tabulce směrnice)
    expect(rozbalene["smernice-pouzivani-AI.docx"].dokumentXml).toContain('w:fill="F8FAFC"');
  });

  it("příkladový řádek registru je označen a podbarven", () => {
    const r = rozbalene["registr-AI-nastroju.docx"].dokumentXml;
    expect(r).toContain("PŘÍKLAD");
    expect(r).toContain('w:fill="F1F5F9"');
  });
});
