import { describe, expect, it } from "vitest";
import { classify } from "@/lib/engine";
import { VYCHOZI_ODPOVEDI } from "@/content/otazky";
import type { Answers } from "@/lib/types";

const zaklad: Answers = { ...VYCHOZI_ODPOVEDI, pouzivaAI: true };

describe("classify", () => {
  it("nepoužívá AI → žádné povinnosti ani zákazy", () => {
    const v = classify({ ...VYCHOZI_ODPOVEDI, pouzivaAI: false });
    expect(v.tykaSeTed).toHaveLength(0);
    expect(v.tykaSeBrzy).toHaveLength(0);
    expect(v.zakazy).toHaveLength(0);
    expect(v.odlozene).toHaveLength(0);
  });

  it("zaměstnanci používají AI → AI gramotnost platí UŽ TEĎ", () => {
    const v = classify({ ...zaklad, zamestnanciPouzivajiAI: true });
    expect(v.tykaSeTed.map((p) => p.id)).toContain("ai-gramotnost");
  });

  it("OSVČ bez zaměstnanců → gramotnost není povinnost, ale je vysvětlena v netykaSe", () => {
    const v = classify({ ...zaklad, zamestnanciPouzivajiAI: false });
    expect(v.tykaSeTed.map((p) => p.id)).not.toContain("ai-gramotnost");
    expect(v.netykaSe.map((n) => n.id)).toContain("ai-gramotnost");
  });

  it("chatbot → transparentnost od srpna 2026 už patří do tykaSeTed", () => {
    const v = classify({ ...zaklad, chatbotProZakazniky: true });
    expect(v.tykaSeTed.map((p) => p.id)).toContain("chatbot-transparentnost");
    expect(v.tykaSeBrzy.map((p) => p.id)).not.toContain("chatbot-transparentnost");
  });

  it("po 2. 8. 2026 chatbot přeskočí do tykaSeTed", () => {
    const v = classify({ ...zaklad, chatbotProZakazniky: true }, "2026-08-02");
    expect(v.tykaSeTed.map((p) => p.id)).toContain("chatbot-transparentnost");
    expect(v.tykaSeBrzy.map((p) => p.id)).not.toContain("chatbot-transparentnost");
  });

  it("rozpoznávání emocí na pracovišti → ZÁKAZ", () => {
    const v = classify({
      ...zaklad,
      biometrieNeboEmoce: true,
      emoceNaPracovisti: true,
    });
    expect(v.zakazy.map((p) => p.id)).toContain("zakaz-emoce-prace");
  });

  it("biometrie mimo pracoviště → informační povinnost čl. 50(3), žádný zákaz", () => {
    const v = classify({ ...zaklad, biometrieNeboEmoce: true });
    expect(v.zakazy).toHaveLength(0);
    expect(v.tykaSeTed.map((p) => p.id)).toContain("informovani-biometrie");
  });

  it("AI při náboru → odloženo na 2. 12. 2027, NE mezi aktuálními povinnostmi", () => {
    const v = classify({ ...zaklad, aiPriNaboru: true });
    const odlozena = v.odlozene.find((p) => p.id === "hr-nabor-highrisk");
    expect(odlozena).toBeDefined();
    expect(odlozena?.odlozenoNa).toBe("2027-12-02");
    expect(v.tykaSeTed.map((p) => p.id)).not.toContain("hr-nabor-highrisk");
    expect(v.tykaSeBrzy.map((p) => p.id)).not.toContain("hr-nabor-highrisk");
  });

  it("po dosažení data odkladu (2. 12. 2027) se nábor přesune mezi aktivní povinnosti", () => {
    const v = classify({ ...zaklad, aiPriNaboru: true }, "2027-12-02");
    expect(v.tykaSeTed.map((p) => p.id)).toContain("hr-nabor-highrisk");
    expect(v.odlozene.map((p) => p.id)).not.toContain("hr-nabor-highrisk");
  });

  it("velikost nad 50 lidí → poznámka o MSP definici se zobrazí také", () => {
    const v = classify({ ...zaklad, velikost: "vice" });
    expect(v.poznamky.join(" ").toLowerCase()).toContain("pokut");
  });

  it("žádný high-risk → netykaSe vysvětluje mýtus", () => {
    const v = classify(zaklad);
    expect(v.netykaSe.map((n) => n.id)).toContain("hr-nabor-highrisk");
  });

  it("deployer bez speciálních použití → žádný zákaz, jen doporučení (registr)", () => {
    const v = classify(zaklad);
    expect(v.zakazy).toHaveLength(0);
    expect(v.doporuceni.map((p) => p.id)).toContain("registr-nastroju");
  });

  it("poskytovatel → režim poskytovatele v doporučeních", () => {
    const v = classify({ ...zaklad, role: "provider" });
    expect(v.doporuceni.map((p) => p.id)).toContain("provider-rezim");
  });

  it("sektor finance → poznámka o ČNB", () => {
    const v = classify({ ...zaklad, sektor: "finance" });
    expect(v.poznamky.join(" ")).toContain("ČNB");
  });

  it("velikost do10 → poznámka o mírnějších pokutách pro SME", () => {
    const v = classify({ ...zaklad, velikost: "do10" });
    expect(v.poznamky.join(" ").toLowerCase()).toContain("pokut");
  });
});
