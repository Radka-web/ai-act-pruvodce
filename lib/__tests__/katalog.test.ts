import { describe, expect, it } from "vitest";
import {
  navrhniOdpovedi,
  relevantniDoplnky,
  vytvorAnswers,
  PRAZDNE_DOPLNKY,
  type VybranyNastroj,
  type Doplnky,
} from "@/lib/katalog";
import { NASTROJE } from "@/content/katalog";
import { classify } from "@/lib/engine";

const n = (toolId: string, useCases: VybranyNastroj["useCases"], customName?: string): VybranyNastroj => ({
  toolId,
  useCases,
  ...(customName ? { customName } : {}),
});

const d = (prepis: Partial<Doplnky>): Doplnky => ({ ...PRAZDNE_DOPLNKY, ...prepis });

describe("katalog - data", () => {
  it("obsahuje zadané nástroje a revizi", () => {
    const jmena = NASTROJE.map((t) => t.name);
    for (const musi of ["ChatGPT", "Microsoft Copilot", "Google Gemini", "Claude", "Perplexity", "Midjourney", "Adobe Firefly", "Canva Magic Studio", "Tidio", "Intercom Fin", "Zendesk AI", "Vlastní chatbot", "Synthesia", "ElevenLabs", "GitHub Copilot"]) {
      expect(jmena, musi).toContain(musi);
    }
    for (const t of NASTROJE) expect(t.reviewedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

describe("navrhniOdpovedi - bezpečnostní hranice", () => {
  it("1. ChatGPT + interní brainstorming nezapne chatbot, publikování, nábor, skóring ani deep fake", () => {
    const { answers } = navrhniOdpovedi([n("chatgpt", ["interni"])], d({ pracujiDalsi: false }));
    expect(answers.pouzivaAI).toBe(true);
    expect(answers.chatbotProZakazniky).toBe(false);
    expect(answers.publikujeAIObsah).toBe(false);
    expect(answers.aiPriNaboru).toBe(false);
    expect(answers.aiScoringOsob).toBe(false);
    expect(answers.deepfake).toBe(false);
    expect(answers.role).toBe("deployer");
  });

  it("2. ChatGPT + nábor + skutečný lidský přezkum → nábor Ano, automatické rozhodování Ne", () => {
    const { answers, navrhy } = navrhniOdpovedi(
      [n("chatgpt", ["interni", "nabor"])],
      d({ pracujiDalsi: true, clovekSchvaluje: true })
    );
    expect(answers.aiPriNaboru).toBe(true);
    expect(answers.aiRozhodujeBezCloveka).toBe(false);
    const duvod = navrhy.find((x) => x.questionId === "aiPriNaboru");
    expect(duvod?.reason).toContain("ChatGPT");
  });

  it("3. Tidio + zákaznická komunikace (přímo se zákazníkem) → chatbot Ano", () => {
    const { answers, navrhy } = navrhniOdpovedi(
      [n("tidio", ["zakaznicka-komunikace"])],
      d({ pracujiDalsi: false, zakaznikPrimo: true })
    );
    expect(answers.chatbotProZakazniky).toBe(true);
    expect(navrhy.find((x) => x.questionId === "chatbotProZakazniky")?.reason).toContain("Tidio");
  });

  it("3b. Tidio, ale výstupy okamžitě přebírá člověk → chatbot Ne", () => {
    const { answers } = navrhniOdpovedi(
      [n("tidio", ["zakaznicka-komunikace"])],
      d({ pracujiDalsi: false, zakaznikPrimo: false })
    );
    expect(answers.chatbotProZakazniky).toBe(false);
  });

  it("4. Midjourney + běžná veřejná ilustrace → publikovaný obsah Ano, deep fake Ne", () => {
    const { answers } = navrhniOdpovedi(
      [n("midjourney", ["verejny-obsah"])],
      d({ pracujiDalsi: false, realistickaOsoba: false })
    );
    expect(answers.publikujeAIObsah).toBe(true);
    expect(answers.deepfake).toBe(false);
  });

  it("5. Midjourney + realistická podoba skutečné osoby → deep fake Ano", () => {
    const { answers } = navrhniOdpovedi(
      [n("midjourney", ["verejny-obsah"])],
      d({ pracujiDalsi: false, realistickaOsoba: true })
    );
    expect(answers.deepfake).toBe(true);
  });

  it("6. Vlastní chatbot prodávaný pod značkou firmy → role provider/both", () => {
    const jen = navrhniOdpovedi(
      [n("vlastni-chatbot", ["vyvoj-prodej"])],
      d({ pracujiDalsi: true, uvadiVlastniSystem: true })
    );
    expect(jen.answers.role).toBe("provider");
    const kombinace = navrhniOdpovedi(
      [n("vlastni-chatbot", ["vyvoj-prodej", "zakaznicka-komunikace"])],
      d({ pracujiDalsi: true, uvadiVlastniSystem: true, zakaznikPrimo: true })
    );
    expect(kombinace.answers.role).toBe("both");
    expect(kombinace.answers.chatbotProZakazniky).toBe(true);
  });

  it("7. Automatické rozhodování bez skutečné lidské kontroly → Ano", () => {
    const { answers } = navrhniOdpovedi(
      [n("chatgpt", ["auto-rozhodovani"])],
      d({ pracujiDalsi: true, clovekSchvaluje: false })
    );
    expect(answers.aiRozhodujeBezCloveka).toBe(true);
  });

  it("8. Více nástrojů nevytváří duplicitní návrhy ani povinnosti", () => {
    const { navrhy, answers } = navrhniOdpovedi(
      [n("chatgpt", ["verejny-obsah"]), n("claude", ["verejny-obsah"])],
      d({ pracujiDalsi: true, realistickaOsoba: false })
    );
    const ids = navrhy.map((x) => x.questionId);
    expect(new Set(ids).size).toBe(ids.length);
    const publikace = navrhy.find((x) => x.questionId === "publikujeAIObsah");
    expect(publikace?.sourceToolIds).toEqual(["chatgpt", "claude"]);
    const v = classify({ ...answers, sektor: "sluzby", velikost: "do10" });
    expect(v.tykaSeTed.filter((p) => p.id === "oznaceni-ai-obsahu")).toHaveLength(1);
  });

  it("9. Ruční změna má přednost před návrhem katalogu", () => {
    const answers = vytvorAnswers(
      [n("tidio", ["zakaznicka-komunikace"])],
      d({ pracujiDalsi: false, zakaznikPrimo: true }),
      { chatbotProZakazniky: false, sektor: "eshop", velikost: "osvc" }
    );
    expect(answers.chatbotProZakazniky).toBe(false);
    expect(answers.sektor).toBe("eshop");
  });

  it("emoce na pracovišti jen po potvrzení; jinak jen informační povinnost", () => {
    const bez = navrhniOdpovedi([n("chatgpt", ["biometrie"])], d({ pracujiDalsi: false, emoceNaPracovisti: false }));
    expect(bez.answers.biometrieNeboEmoce).toBe(true);
    expect(bez.answers.emoceNaPracovisti).toBe(false);
    const s = navrhniOdpovedi([n("chatgpt", ["biometrie"])], d({ pracujiDalsi: false, emoceNaPracovisti: true }));
    expect(s.answers.emoceNaPracovisti).toBe(true);
  });

  // ===== v0.4.1: poskytovatel = uvedení na trh NEBO do provozu pod vlastním jménem =====

  it("v0.4.1/1: vlastní systém + vývoj + uvedení do vlastního provozu → provider", () => {
    const { answers } = navrhniOdpovedi(
      [n("custom-1", ["vyvoj-prodej"], "Interní AI systém")],
      d({ pracujiDalsi: true, uvadiVlastniSystem: true })
    );
    expect(answers.role).toBe("provider");
  });

  it("v0.4.1/2: vlastní systém + vývoj + vlastní provoz + další použití → both", () => {
    const { answers } = navrhniOdpovedi(
      [n("custom-1", ["vyvoj-prodej", "interni"], "Interní AI systém")],
      d({ pracujiDalsi: true, uvadiVlastniSystem: true })
    );
    expect(answers.role).toBe("both");
  });

  it("v0.4.1/3: vývoj/prototyp před prvním uvedením + „Ne“ → bez poskytovatele; důvod nemluví jen o prodeji", () => {
    const { answers, navrhy } = navrhniOdpovedi(
      [n("custom-1", ["vyvoj-prodej"], "Interní AI systém")],
      d({ pracujiDalsi: true, uvadiVlastniSystem: false })
    );
    expect(answers.role).toBe("deployer");
    const duvod = navrhy.find((x) => x.questionId === "role")?.reason ?? "";
    expect(duvod).toContain("na trh ani do provozu");
    expect(duvod.toLowerCase()).toMatch(/vývoj|testování|prototyp/);
    expect(duvod.toLowerCase()).not.toMatch(/^neprodáváte/);
  });

  it("v0.4.1/4: prodej pod vlastní značkou → poskytovatelská větev", () => {
    const { answers } = navrhniOdpovedi(
      [n("vlastni-chatbot", ["vyvoj-prodej"])],
      d({ pracujiDalsi: true, uvadiVlastniSystem: true })
    );
    expect(answers.role).toBe("provider");
  });

  it("v0.4.1/5: přeznačení či podstatná změna cizího systému → poskytovatelská větev", () => {
    const { answers, navrhy } = navrhniOdpovedi(
      [n("custom-2", ["vyvoj-prodej"], "Přeznačený cizí model")],
      d({ pracujiDalsi: true, uvadiVlastniSystem: true })
    );
    expect(answers.role).toBe("provider");
    expect(navrhy.find((x) => x.questionId === "role")?.reason).toContain("upraveného");
  });

  it("v0.4.1/6: běžný ChatGPT interně zůstává deployer", () => {
    const { answers } = navrhniOdpovedi(
      [n("chatgpt", ["interni"])],
      d({ pracujiDalsi: false })
    );
    expect(answers.role).toBe("deployer");
  });

  it("v0.4.1/7: ruční přepsání role na kontrolní obrazovce vyhrává", () => {
    const answers = vytvorAnswers(
      [n("custom-1", ["vyvoj-prodej"], "Interní AI systém")],
      d({ pracujiDalsi: true, uvadiVlastniSystem: true }),
      { role: "deployer", sektor: "sluzby", velikost: "do10" }
    );
    expect(answers.role).toBe("deployer");
  });

  it("vlastní nástroj (custom) funguje a jeho název se objeví v důvodu", () => {
    const { navrhy } = navrhniOdpovedi(
      [n("custom-1", ["zakaznicka-komunikace"], "Náš interní bot")],
      d({ pracujiDalsi: false, zakaznikPrimo: true })
    );
    expect(navrhy.find((x) => x.questionId === "chatbotProZakazniky")?.reason).toContain("Náš interní bot");
  });
});

describe("relevantniDoplnky", () => {
  it("ptá se jen na otázky odpovídající zvolenému použití", () => {
    const jenInterni = relevantniDoplnky([n("chatgpt", ["interni"])]);
    expect(jenInterni).toContain("pracujiDalsi");
    expect(jenInterni).not.toContain("zakaznikPrimo");
    expect(jenInterni).not.toContain("clovekSchvaluje");
    expect(jenInterni).not.toContain("emoceNaPracovisti");

    const nabor = relevantniDoplnky([n("chatgpt", ["nabor"])]);
    expect(nabor).toContain("clovekSchvaluje");

    const bio = relevantniDoplnky([n("chatgpt", ["biometrie"])]);
    expect(bio).toContain("emoceNaPracovisti");
  });

  it("stejné doplňky z více nástrojů se slučují do jedné otázky", () => {
    const dva = relevantniDoplnky([
      n("tidio", ["zakaznicka-komunikace"]),
      n("intercom-fin", ["zakaznicka-komunikace"]),
    ]);
    expect(dva.filter((x) => x === "zakaznikPrimo")).toHaveLength(1);
  });
});
