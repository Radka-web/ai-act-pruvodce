import { describe, expect, it } from "vitest";
import { classify } from "@/lib/engine";
import { POLOZKY } from "@/content/povinnosti";
import { OTAZKY, VYCHOZI_ODPOVEDI } from "@/content/otazky";
import {
  CHECKLIST_POLOZKY_IDS,
  MAX_KROKU,
  sestavChecklist,
  sestavChecklistIds,
} from "@/lib/checklist";
import { POUZITI, PRAZDNE_DOPLNKY, navrhniOdpovedi } from "@/lib/katalog";
import {
  EN_CHECKLIST,
  EN_DOPLNKY,
  EN_NASTROJE,
  EN_OTAZKY,
  EN_POUZITI,
  EN_POVINNOSTI,
  EN_VOLBY,
  EN_ZKRACENE,
} from "@/content/preklady-en";
import { UI } from "@/content/ui";
import { NASTROJE } from "@/content/katalog";
import { nastrojAliasy, nastrojNazev, volbaTexty } from "@/lib/texty";
import type { Answers } from "@/lib/types";

const CESKE_ZNAKY = /[ěščřžýáíéúůťďňĚŠČŘŽÝÁÍÉÚŮŤĎŇ]/;
const POVOLENO = ["Unie malých a středních podniků"];

const bezPovolenych = (s: string) =>
  POVOLENO.reduce((x, p) => x.split(p).join(""), s);

/** Šest povinných paritních scénářů. */
const SCENARE: { nazev: string; answers: Answers }[] = [
  { nazev: "1. bez AI", answers: { ...VYCHOZI_ODPOVEDI, pouzivaAI: false } },
  {
    nazev: "2. OSVČ + ChatGPT jen interně",
    answers: {
      ...VYCHOZI_ODPOVEDI,
      pouzivaAI: true,
      sektor: "sluzby",
      velikost: "osvc",
    },
  },
  {
    nazev: "3. Tidio + Midjourney (chatbot přímo, běžný obrázek, deep fake ne)",
    answers: {
      ...VYCHOZI_ODPOVEDI,
      pouzivaAI: true,
      zamestnanciPouzivajiAI: true,
      chatbotProZakazniky: true,
      publikujeAIObsah: true,
      deepfake: false,
      sektor: "eshop",
      velikost: "do10",
    },
  },
  {
    nazev: "4. zakázané emoce na pracovišti",
    answers: {
      ...VYCHOZI_ODPOVEDI,
      pouzivaAI: true,
      biometrieNeboEmoce: true,
      emoceNaPracovisti: true,
      sektor: "vyroba",
      velikost: "do50",
    },
  },
  {
    nazev: "5. vlastní systém poprvé uveden do vlastního provozu",
    answers: {
      ...VYCHOZI_ODPOVEDI,
      pouzivaAI: true,
      role: "provider",
      zamestnanciPouzivajiAI: true,
      sektor: "sluzby",
      velikost: "do10",
    },
  },
  {
    nazev: "6. role both se všemi vlajkami",
    answers: {
      ...VYCHOZI_ODPOVEDI,
      pouzivaAI: true,
      role: "both",
      zamestnanciPouzivajiAI: true,
      chatbotProZakazniky: true,
      publikujeAIObsah: true,
      deepfake: true,
      biometrieNeboEmoce: true,
      emoceNaPracovisti: true,
      aiPriNaboru: true,
      aiScoringOsob: true,
      aiRozhodujeBezCloveka: true,
      sektor: "finance",
      velikost: "do10",
    },
  },
];

describe("úplnost anglického overlay (žádný tichý únik češtiny)", () => {
  it("každá položka povinností má kompletní EN texty", () => {
    for (const p of POLOZKY) {
      const en = EN_POVINNOSTI[p.id];
      expect(en, p.id).toBeDefined();
      expect(en.nazev.length, p.id).toBeGreaterThan(5);
      expect(en.shrnuti.length, p.id).toBeGreaterThan(20);
      expect(en.coUdelat.length, p.id).toBeGreaterThan(0);
      expect(en.pravniZaklad, p.id).toMatch(/Article|Annex|good practice/);
      expect(en.zdrojUrl, p.id).toContain("eur-lex.europa.eu");
      expect(en.zdrojUrl, p.id).toMatch(/locale=en|\/eng$/);
      if (p.mytus) expect(en.mytusDuvod, p.id).toBeTruthy();
      if (p.poznamka) expect(en.poznamka, p.id).toBeTruthy();
    }
    // oficiální terminologie EN znění u poskytovatele
    const provider = EN_POVINNOSTI["provider-rezim"];
    const providerText = provider.shrnuti + provider.coUdelat.join(" ");
    expect(providerText.toLowerCase()).toMatch(/placing/);
    expect(providerText.toLowerCase()).toMatch(/putting (it )?into service/);
    expect(providerText.toLowerCase()).toContain("general-purpose ai model (gpai model)");
    expect(JSON.stringify(EN_OTAZKY)).toContain("a business using an AI system under its authority");
  });

  it("každá otázka, volba, použití, doplněk a checklistový krok má EN text", () => {
    for (const o of OTAZKY) {
      expect(EN_OTAZKY[o.id], o.id).toBeDefined();
      expect(EN_ZKRACENE[o.id], o.id).toBeTruthy();
      for (const v of o.volby ?? []) {
        expect(EN_VOLBY[v.value]?.label, v.value).toBeTruthy();
      }
    }
    for (const p of POUZITI) expect(EN_POUZITI[p.id], p.id).toBeTruthy();
    for (const k of Object.keys(PRAZDNE_DOPLNKY)) {
      expect(EN_DOPLNKY[k as keyof typeof EN_DOPLNKY], k).toBeTruthy();
    }
    for (const id of CHECKLIST_POLOZKY_IDS) {
      expect(EN_CHECKLIST[id], id).toBeDefined();
      expect(EN_CHECKLIST[id].length, id).toBeGreaterThan(0);
    }
  });

  it("v anglických textech nezůstala čeština (kromě názvu Unie)", () => {
    const vse = JSON.stringify({
      EN_POVINNOSTI,
      EN_OTAZKY,
      EN_VOLBY,
      EN_POUZITI,
      EN_DOPLNKY,
      EN_CHECKLIST,
      EN_ZKRACENE,
      EN_NASTROJE,
    });
    expect(bezPovolenych(vse)).not.toMatch(CESKE_ZNAKY);
    const uiEn = JSON.stringify(UI.en, (k, v) =>
      typeof v === "function" ? undefined : v
    );
    expect(bezPovolenych(uiEn)).not.toMatch(CESKE_ZNAKY);
  });

  it("v českém UI nepřibyly anglické řetězce", () => {
    expect(UI.cs.spolecne.ano).toBe("Ano");
    expect(UI.cs.report.nadpis).toContain("Váš výsledek");
    expect(UI.cs.katalog.k4Nadpis).toBe("Zkontrolujte navržené odpovědi");
  });

  it("katalogové názvy: „Vlastní chatbot“ je anglicky „Custom chatbot“, značky beze změny", () => {
    const chatbot = NASTROJE.find((n) => n.id === "vlastni-chatbot")!;
    expect(nastrojNazev(chatbot, "cs")).toBe("Vlastní chatbot");
    expect(nastrojNazev(chatbot, "en")).toBe("Custom chatbot");
    // anglické hledání najde obě zadání ze zadání QA
    const aliasyEn = [nastrojNazev(chatbot, "en"), ...nastrojAliasy(chatbot, "en")]
      .map((s) => s.toLowerCase());
    expect(aliasyEn).toContain("custom chatbot");
    expect(aliasyEn).toContain("website chatbot");
    // česká sada beze změny
    expect(nastrojAliasy(chatbot, "cs")).toEqual(["chatbot na webu"]);
    // žádný anglický název položky nenese české znaky a značky se nepřekládají
    for (const n of NASTROJE) {
      expect(nastrojNazev(n, "en"), n.id).not.toMatch(CESKE_ZNAKY);
      if (n.id !== "vlastni-chatbot") {
        expect(nastrojNazev(n, "en"), n.id).toBe(n.name);
      }
    }
    expect(JSON.stringify(EN_NASTROJE)).not.toContain("Vlastní chatbot");
    // důvody navržených odpovědí nesou lokalizovaný název
    const vybrane = [
      { toolId: "vlastni-chatbot", useCases: ["zakaznicka-komunikace" as const] },
    ];
    const duvodyEn = navrhniOdpovedi(vybrane, PRAZDNE_DOPLNKY, "en")
      .navrhy.map((n) => n.reason)
      .join(" ");
    const duvodyCs = navrhniOdpovedi(vybrane, PRAZDNE_DOPLNKY, "cs")
      .navrhy.map((n) => n.reason)
      .join(" ");
    expect(duvodyEn).toContain("Custom chatbot");
    expect(duvodyEn).not.toContain("Vlastní chatbot");
    expect(duvodyCs).toContain("Vlastní chatbot");
  });

  it("přístupný popis loga je lokalizovaný", () => {
    expect(UI.cs.spolecne.altLogo).toBe(
      "Unie malých a středních podniků - hlavní web"
    );
    expect(UI.en.spolecne.altLogo).toBe(
      "Unie malých a středních podniků (Czech SME Union) - main website"
    );
  });

  it("volba role poskytovatele kryje uvedení do provozu, první použití, přeznačení i podstatnou změnu", () => {
    const cs = volbaTexty("provider", "cs");
    const csText = `${cs.label} ${cs.popis ?? ""}`;
    expect(csText).toMatch(/uvádíme AI do provozu/);
    expect(csText).toMatch(/prvního použití ve vlastní firmě/);
    expect(csText).toMatch(/přeznačení/);
    expect(csText).toMatch(/podstatné změny/);
    const en = volbaTexty("provider", "en");
    const enText = `${en.label} ${en.popis ?? ""}`;
    expect(enText).toMatch(/put AI into service/);
    expect(enText).toMatch(/first use in our own business/);
    expect(enText).toMatch(/rebranding/);
    expect(enText).toMatch(/substantially modifying/);
  });
});

describe("parita CZ = EN (stejná ID, pořadí i počty)", () => {
  for (const scenar of SCENARE) {
    it(scenar.nazev, () => {
      const v = classify(scenar.answers);
      // report: jazykově nezávislý Vysledek - parita daná konstrukcí; ověř sekvence ID
      const idsSekci = {
        zakazy: v.zakazy.map((p) => p.id),
        ted: v.tykaSeTed.map((p) => p.id),
        brzy: v.tykaSeBrzy.map((p) => p.id),
        odlozene: v.odlozene.map((p) => p.id),
        doporuceni: v.doporuceni.map((p) => p.id),
        netyka: v.netykaSe.map((n) => n.id),
      };
      // checklist: jedna ID sekvence, dvě jazykové sady o stejné délce a pořadí
      const ids = sestavChecklistIds(v);
      const cs = sestavChecklist(v, "cs");
      const en = sestavChecklist(v, "en");
      expect(cs.length).toBe(ids.length);
      expect(en.length).toBe(ids.length);
      expect(ids.length).toBeLessThanOrEqual(MAX_KROKU);
      // scénář 6: zákaz první, provider druhý
      if (scenar.nazev.startsWith("6.")) {
        expect(ids[0]).toBe("zakaz-emoce-prace");
        expect(ids[1]).toBe("provider-rezim");
      }
      // scénář 5: bez zákazu je provider první (v checklistu)
      if (scenar.nazev.startsWith("5.")) {
        expect(ids[0]).toBe("provider-rezim");
      }
      // EN report texty existují pro každé zobrazené ID
      for (const seznam of Object.values(idsSekci)) {
        for (const id of seznam) expect(EN_POVINNOSTI[id], id).toBeDefined();
      }
    });
  }

  it("návrhy katalogu: stejná questionId a hodnoty v obou jazycích", () => {
    const nastroje = [
      { toolId: "tidio", useCases: ["zakaznicka-komunikace" as const] },
      { toolId: "midjourney", useCases: ["verejny-obsah" as const] },
    ];
    const doplnky = {
      ...PRAZDNE_DOPLNKY,
      pracujiDalsi: true,
      zakaznikPrimo: true,
      realistickaOsoba: false,
    };
    const cs = navrhniOdpovedi(nastroje, doplnky, "cs");
    const en = navrhniOdpovedi(nastroje, doplnky, "en");
    expect(en.navrhy.map((n) => n.questionId)).toEqual(
      cs.navrhy.map((n) => n.questionId)
    );
    expect(en.navrhy.map((n) => n.value)).toEqual(cs.navrhy.map((n) => n.value));
    expect(en.answers).toEqual(cs.answers);
    for (const n of en.navrhy) expect(bezPovolenych(n.reason)).not.toMatch(CESKE_ZNAKY);
  });
});

describe("doménový model EN edice (0.2.0)", () => {
  it("CESTY a protejsek vracejí kanonické absolutní protějšky pro oba tvary cest", async () => {
    const { CESTY, protejsek } = await import("@/lib/locale");
    expect(CESTY.pruvodce).toEqual({ cs: "/pruvodce", en: "/guide" });
    expect(CESTY.soukromi).toEqual({ cs: "/soukromi", en: "/privacy" });
    expect(CESTY.domov).toEqual({ cs: "/", en: "/" });
    // kanonická EN cesta i interní /en/* tvar dávají tentýž výsledek (hydratace)
    for (const vstup of ["/guide", "/en/guide"]) {
      expect(protejsek(vstup)).toEqual({
        cs: "https://ai-akt.sme-union.cz/pruvodce",
        en: "https://aiactwithoutpanic.eu/guide",
      });
    }
    expect(protejsek("/pruvodce").en).toBe("https://aiactwithoutpanic.eu/guide");
    expect(protejsek("/en").en).toBe("https://aiactwithoutpanic.eu");
    expect(protejsek("/metodika").cs).toBe("https://ai-akt.sme-union.cz/metodika");
    expect(protejsek("/en/privacy")).toEqual({
      cs: "https://ai-akt.sme-union.cz/soukromi",
      en: "https://aiactwithoutpanic.eu/privacy",
    });
  });
});
