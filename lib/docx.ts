import {
  BorderStyle,
  Document,
  Footer,
  Header,
  HeightRule,
  PageNumber,
  PageOrientation,
  Packer,
  Paragraph,
  ShadingType,
  Tab,
  Table,
  TableCell,
  TableLayoutType,
  TableRow,
  TabStopType,
  TextRun,
  VerticalAlign,
  WidthType,
} from "docx";
import type { Blok, Dokument } from "./dokumenty";
import { PRAVNI_STAV_KE_DNI, VERZE_OBSAHU } from "@/content/meta";
import type { Locale } from "./locale";
import { datumLokalne } from "./locale";

/* ── Sdílená paleta a rozměry (viz zadání v0.5.0) ─────────────────────── */
const BARVY = {
  tmava: "0F172A", // slate 900 - nadpisy, značka
  text: "334155", // slate 700 - běžný text
  sekundarni: "64748B", // slate 500 - drobné informace, štítky
  plocha: "F8FAFC", // slate 50 - panely
  plocha2: "F1F5F9", // slate 100 - příkladový řádek
  linka: "CBD5E1", // slate 300 - rámečky a linky
  akcent: "FBBF24", // amber 400 - tenká linka, štítky
  akcentVypln: "FDE68A", // amber 200 - zvýraznění [DOPLŇTE]
  bila: "FFFFFF",
};

const FONT = "Arial";
/** Velikosti v half-points: text 10,5 pt, tabulka 9 pt, malé 8,5 pt, H1 23 pt, H2 13,5 pt. */
const VEL = { text: 21, tabulka: 18, mala: 17, h1: 44, h2: 27, stitek: 16, brand: 20 };
const RADKOVANI = 276; // ≈ 1,15
const OKRAJ = 1134; // 20 mm v twips

/** Rozdělí text na běžné runy a zvýrazněná místa [DOPLŇTE…]. */
function runy(
  text: string,
  zaklad: { size?: number; color?: string; bold?: boolean; italics?: boolean } = {}
): TextRun[] {
  const casti = text.split(/(\[DOPLŇTE[^\]]*\]|\[COMPLETE[^\]]*\]|\[COMPANY\]|\[REAL CONTACT AND AVAILABILITY\])/g);
  return casti
    .filter((c) => c.length > 0)
    .map(
      (c) =>
        new TextRun({
          text: c,
          font: FONT,
          size: zaklad.size ?? VEL.text,
          color: zaklad.color ?? BARVY.text,
          bold: zaklad.bold,
          italics: zaklad.italics,
          ...(c.startsWith("[")
            ? {
                bold: true,
                color: BARVY.tmava,
                shading: { type: ShadingType.CLEAR, fill: BARVY.akcentVypln },
              }
            : {}),
        })
    );
}

const tenkeOhraniceni = {
  top: { style: BorderStyle.SINGLE, size: 4, color: BARVY.linka },
  bottom: { style: BorderStyle.SINGLE, size: 4, color: BARVY.linka },
  left: { style: BorderStyle.SINGLE, size: 4, color: BARVY.linka },
  right: { style: BorderStyle.SINGLE, size: 4, color: BARVY.linka },
};

function hlavickaDokumentu(sirkaObsahu: number, locale: Locale): Header {
  return new Header({
    children: [
      new Paragraph({
        tabStops: [{ type: TabStopType.RIGHT, position: sirkaObsahu }],
        border: {
          bottom: { style: BorderStyle.SINGLE, size: 12, color: BARVY.akcent, space: 4 },
        },
        spacing: { after: 120 },
        children: [
          new TextRun({
            text: locale === "cs" ? "AI ACT BEZ PANIKY" : "AI ACT, WITHOUT THE PANIC",
            font: FONT,
            bold: true,
            size: VEL.brand,
            color: BARVY.tmava,
          }),
          new TextRun({ children: [new Tab()] }),
          new TextRun({
            text: locale === "cs" ? "Unie malých a středních podniků" : "CZECH SME UNION",
            font: FONT,
            size: VEL.mala,
            color: BARVY.sekundarni,
          }),
        ],
      }),
    ],
  });
}

function patickaDokumentu(sirkaObsahu: number, locale: Locale): Footer {
  return new Footer({
    children: [
      new Paragraph({
        tabStops: [{ type: TabStopType.RIGHT, position: sirkaObsahu }],
        border: {
          top: { style: BorderStyle.SINGLE, size: 4, color: BARVY.linka, space: 4 },
        },
        spacing: { before: 60 },
        children: [
          new TextRun({
            text:
              locale === "cs"
                ? `Právní stav ke dni ${datumLokalne(PRAVNI_STAV_KE_DNI, "cs")} · verze obsahu ${VERZE_OBSAHU} · ` +
                  "Informativní šablona, nikoli právní služba"
                : `Legal status as of ${datumLokalne(PRAVNI_STAV_KE_DNI, "en")} · core ${VERZE_OBSAHU} · ` +
                  "Informative template, not legal advice",
            font: FONT,
            size: VEL.mala,
            color: BARVY.sekundarni,
          }),
          new TextRun({ children: [new Tab()] }),
          new TextRun({
            children: locale === "cs"
              ? ["Strana ", PageNumber.CURRENT, " z ", PageNumber.TOTAL_PAGES]
              : ["Page ", PageNumber.CURRENT, " of ", PageNumber.TOTAL_PAGES],
            font: FONT,
            size: VEL.mala,
            color: BARVY.sekundarni,
          }),
        ],
      }),
    ],
  });
}

function panel(
  stitek: string | undefined,
  radkyTextu: string[],
  pripnout = false
): Paragraph[] {
  // Odstavce se shadingem a ohraničením místo rozvrhové tabulky - mobilní
  // Google Dokumenty procentní tabulky hroutí do sloupců o šířce znaku.
  const okrajePanelu = {
    left: { style: BorderStyle.SINGLE, size: 16, color: BARVY.akcent, space: 8 },
    right: { style: BorderStyle.SINGLE, size: 4, color: BARVY.linka, space: 8 },
  };
  const texty: { text: string; jeStitek: boolean }[] = [];
  if (stitek) texty.push({ text: stitek.toUpperCase(), jeStitek: true });
  for (const radek of radkyTextu) texty.push({ text: radek, jeStitek: false });

  return texty.map((polozka, i) => {
    const prvni = i === 0;
    const posledni = i === texty.length - 1;
    return new Paragraph({
      shading: { type: ShadingType.CLEAR, fill: BARVY.plocha },
      keepNext: pripnout || !posledni,
      keepLines: true,
      indent: { left: 170, right: 170 },
      spacing: {
        before: prvni ? 60 : 20,
        after: posledni ? 120 : 20,
        line: RADKOVANI,
      },
      border: {
        ...okrajePanelu,
        ...(prvni
          ? { top: { style: BorderStyle.SINGLE, size: 4, color: BARVY.linka, space: 4 } }
          : {}),
        ...(posledni
          ? { bottom: { style: BorderStyle.SINGLE, size: 4, color: BARVY.linka, space: 4 } }
          : {}),
      },
      children: polozka.jeStitek
        ? [
            new TextRun({
              text: polozka.text,
              font: FONT,
              bold: true,
              size: VEL.stitek,
              color: BARVY.sekundarni,
            }),
          ]
        : runy(polozka.text),
    });
  });
}

function podpisovyBlok(polozky: string[]): Paragraph[] {
  // Svislé podpisové řádky - vícesloupcová tabulka je v mobilním
  // přeformátování křehká; podtržítková linka nezávisí na šířce stránky.
  return polozky.map(
    (popisek, i) =>
      new Paragraph({
        keepNext: i < polozky.length - 1,
        keepLines: true,
        spacing: { before: i === 0 ? 300 : 220, after: i === polozky.length - 1 ? 240 : 40 },
        children: [
          new TextRun({ text: `${popisek}: `, font: FONT, size: VEL.text, color: BARVY.text }),
          new TextRun({
            text: "_".repeat(34),
            font: FONT,
            size: VEL.text,
            color: BARVY.sekundarni,
          }),
        ],
      })
  );
}

function tabulka(
  b: Extract<Blok, { typ: "tabulka" }>,
  sirkaObsahu: number,
  locale: Locale
): Table {
  const pocet = b.hlavicka.length;
  const sirky = b.sirkyPct ?? Array(pocet).fill(Math.floor(100 / pocet));
  const sirkyDxa = sirky.map((p) => Math.round((sirkaObsahu * p) / 100));

  const hlavickovyRadek = new TableRow({
    tableHeader: true,
    cantSplit: true,
    children: b.hlavicka.map(
      (h, i) =>
        new TableCell({
          width: { size: sirkyDxa[i], type: WidthType.DXA },
          shading: { type: ShadingType.CLEAR, fill: BARVY.tmava },
          margins: { top: 80, bottom: 80, left: 80, right: 80 },
          verticalAlign: VerticalAlign.CENTER,
          children: [
            new Paragraph({
              children: [
                new TextRun({
                  text: h,
                  font: FONT,
                  bold: true,
                  size: VEL.tabulka,
                  color: BARVY.bila,
                }),
              ],
            }),
          ],
        })
    ),
  });

  const datoveRadky = b.radky.map((radek, r) => {
    const jePriklad = b.prikladRadek === true && r === 0;
    return new TableRow({
      cantSplit: true,
      height: b.vyskaRadkuTwips
        ? { value: b.vyskaRadkuTwips, rule: HeightRule.ATLEAST }
        : undefined,
      children: radek.map(
        (bunka, s) =>
          new TableCell({
            width: { size: sirkyDxa[s], type: WidthType.DXA },
            shading: jePriklad
              ? { type: ShadingType.CLEAR, fill: BARVY.plocha2 }
              : undefined,
            margins: { top: 60, bottom: 60, left: 80, right: 80 },
            verticalAlign: VerticalAlign.CENTER,
            children: [
              new Paragraph({
                children:
                  jePriklad && s === 0
                    ? [
                        new TextRun({
                          text: locale === "cs" ? "PŘÍKLAD · " : "EXAMPLE · ",
                          font: FONT,
                          bold: true,
                          size: VEL.stitek,
                          color: BARVY.sekundarni,
                        }),
                        ...runy(bunka, { size: VEL.tabulka, italics: jePriklad }),
                      ]
                    : runy(bunka, { size: VEL.tabulka, italics: jePriklad }),
              }),
            ],
          })
      ),
    });
  });

  return new Table({
    width: { size: sirkaObsahu, type: WidthType.DXA },
    layout: TableLayoutType.FIXED,
    columnWidths: sirkyDxa,
    borders: {
      ...tenkeOhraniceni,
      insideHorizontal: { style: BorderStyle.SINGLE, size: 4, color: BARVY.linka },
      insideVertical: { style: BorderStyle.SINGLE, size: 4, color: BARVY.linka },
    },
    rows: [hlavickovyRadek, ...datoveRadky],
  });
}

function blokNaElementy(b: Blok, sirkaObsahu: number, locale: Locale): (Paragraph | Table)[] {
  switch (b.typ) {
    case "h1":
      return [
        new Paragraph({
          keepNext: true,
          keepLines: true,
          spacing: { after: 200, line: 300 },
          border: {
            bottom: { style: BorderStyle.SINGLE, size: 12, color: BARVY.akcent, space: 6 },
          },
          children: [
            new TextRun({
              text: b.text,
              font: FONT,
              bold: true,
              size: VEL.h1,
              color: BARVY.tmava,
            }),
          ],
        }),
      ];
    case "h2":
      return [
        new Paragraph({
          keepNext: true,
          keepLines: true,
          spacing: { before: 280, after: 120 },
          border: {
            bottom: { style: BorderStyle.SINGLE, size: 6, color: BARVY.akcent, space: 3 },
          },
          children: [
            new TextRun({
              text: b.text,
              font: FONT,
              bold: true,
              size: VEL.h2,
              color: BARVY.tmava,
            }),
          ],
        }),
      ];
    case "p":
      return [
        new Paragraph({
          spacing: { after: 120, line: RADKOVANI },
          children: runy(b.text),
        }),
      ];
    case "mala":
      return [
        new Paragraph({
          spacing: { before: 360, line: RADKOVANI },
          children: runy(b.text, { size: VEL.mala, color: BARVY.sekundarni, italics: true }),
        }),
      ];
    case "li":
      return b.polozky.map(
        (polozka) =>
          new Paragraph({
            bullet: { level: 0 },
            spacing: { after: 80, line: RADKOVANI },
            children: runy(polozka),
          })
      );
    case "panel":
      return panel(b.stitek, b.radky, b.pripnout === true);
    case "podpis":
      return podpisovyBlok(b.polozky);
    case "zlom":
      return [new Paragraph({ pageBreakBefore: true, children: [] })];
    case "tabulka":
      return [
        tabulka(b, sirkaObsahu, locale),
        new Paragraph({ spacing: { after: 60 }, children: [] }),
      ];
  }
}

/** A4: 11906 × 16838 twips. Rozměry se zadávají VŽDY jako portrait -
 * knihovna docx je při orientaci LANDSCAPE prohazuje sama. */
function vlastnostiSekce(orientace: Dokument["orientace"]) {
  const portrait = orientace === "portrait";
  return {
    page: {
      size: {
        width: 11906,
        height: 16838,
        orientation: portrait ? PageOrientation.PORTRAIT : PageOrientation.LANDSCAPE,
      },
      margin: {
        top: OKRAJ,
        bottom: OKRAJ,
        left: OKRAJ,
        right: OKRAJ,
        header: 567,
        footer: 567,
      },
    },
  };
}

export function sestavDocument(d: Dokument): Document {
  const sirkaObsahu =
    (d.orientace === "portrait" ? 11906 : 16838) - 2 * OKRAJ;
  return new Document({
    creator: "AI Act bez paniky (Unie MSP)",
    title: d.titulek,
    styles: {
      default: {
        document: {
          run: { font: FONT, size: VEL.text, color: BARVY.text },
          paragraph: { spacing: { line: RADKOVANI } },
        },
      },
    },
    sections: [
      {
        properties: vlastnostiSekce(d.orientace),
        headers: { default: hlavickaDokumentu(sirkaObsahu, d.locale) },
        footers: { default: patickaDokumentu(sirkaObsahu, d.locale) },
        children: d.bloky.flatMap((b) => blokNaElementy(b, sirkaObsahu, d.locale)),
      },
    ],
  });
}

export async function stahniDocx(d: Dokument): Promise<void> {
  const doc = sestavDocument(d);
  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  const odkaz = document.createElement("a");
  odkaz.href = url;
  odkaz.download = d.nazevSouboru;
  document.body.appendChild(odkaz);
  odkaz.click();
  odkaz.remove();
  URL.revokeObjectURL(url);
}
