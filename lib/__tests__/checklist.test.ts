import { describe, expect, it } from "vitest";
import { sestavChecklist, MAX_KROKU } from "@/lib/checklist";
import { classify } from "@/lib/engine";
import { VYCHOZI_ODPOVEDI } from "@/content/otazky";
import type { Answers } from "@/lib/types";

const zaklad: Answers = { ...VYCHOZI_ODPOVEDI, pouzivaAI: true };

describe("sestavChecklist", () => {
  it("bez AI → žádné kroky (sekce se nezobrazí)", () => {
    expect(sestavChecklist(classify({ ...VYCHOZI_ODPOVEDI, pouzivaAI: false }))).toHaveLength(0);
  });

  it("základní uživatel → aspoň krok s registrem, nic uměle nedoplněno", () => {
    const kroky = sestavChecklist(classify(zaklad));
    expect(kroky.length).toBeGreaterThanOrEqual(1);
    expect(kroky.length).toBeLessThanOrEqual(3);
    expect(kroky.join(" ")).toContain("registr");
  });

  it("zákaz je vždy první", () => {
    const kroky = sestavChecklist(
      classify({ ...zaklad, biometrieNeboEmoce: true, emoceNaPracovisti: true, chatbotProZakazniky: true })
    );
    expect(kroky[0]).toContain("emocí");
    expect(kroky[0].toLowerCase()).toContain("ukončete");
  });

  it("významově shodné kroky se slučují (scoring + automatická rozhodnutí)", () => {
    const kroky = sestavChecklist(
      classify({ ...zaklad, aiScoringOsob: true, aiRozhodujeBezCloveka: true })
    );
    const gdpr = kroky.filter((k) => k.includes("čl. 22"));
    expect(gdpr).toHaveLength(1);
  });

  it("maximálně 8 kroků i při všech vlajkách", () => {
    const vse: Answers = {
      ...zaklad,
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
    };
    const kroky = sestavChecklist(classify(vse));
    expect(kroky.length).toBeLessThanOrEqual(MAX_KROKU);
    expect(kroky.length).toBeGreaterThanOrEqual(5);
  });

  it("role both se všemi vlajkami: poskytovatel je v checklistu hned druhý po zákazu, max 8, bez duplicit", () => {
    const vse: Answers = {
      ...zaklad,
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
    };
    const kroky = sestavChecklist(classify(vse));
    expect(kroky.join(" ")).toContain("poskytovatele");
    expect(kroky[0].toLowerCase()).toContain("ukončete"); // zákaz první
    expect(kroky[1]).toContain("poskytovatele"); // poskytovatel hned za zákazem
    expect(kroky.length).toBeLessThanOrEqual(MAX_KROKU);
    expect(new Set(kroky).size).toBe(kroky.length); // žádné duplicity
  });

  it("poskytovatel → krok se samostatným posouzením „na trh nebo do provozu“", () => {
    const kroky = sestavChecklist(classify({ ...zaklad, role: "provider" }));
    const krok = kroky.find((k) => k.includes("poskytovatele"));
    expect(krok).toContain("na trh nebo do provozu");
  });

  it("bez zákazu je poskytovatelský krok první", () => {
    const kroky = sestavChecklist(
      classify({ ...zaklad, role: "provider", zamestnanciPouzivajiAI: true })
    );
    expect(kroky[0]).toContain("poskytovatele");
  });

  it("Tidio + Midjourney (publikace ano, deep fake ne): krok o AI textech je podmíněný a zúžený", () => {
    const kroky = sestavChecklist(
      classify({
        ...zaklad,
        zamestnanciPouzivajiAI: true,
        chatbotProZakazniky: true,
        publikujeAIObsah: true,
        deepfake: false,
        sektor: "eshop",
        velikost: "do10",
      })
    );
    const texty = kroky.join(" | ");
    expect(texty).not.toContain("Zaveďte u publikovaných AI textů");
    const krok = kroky.find((k) => k.includes("veřejného zájmu"));
    expect(krok).toBeDefined();
    expect(krok!.startsWith("Pokud")).toBe(true);
    expect(krok).toContain("AI texty o věcech veřejného zájmu");
    expect(kroky.length).toBeLessThanOrEqual(MAX_KROKU);
    expect(new Set(kroky).size).toBe(kroky.length);
  });

  it("kroky jsou konkrétní činnosti (imperativ), ne obecné rady", () => {
    const kroky = sestavChecklist(
      classify({ ...zaklad, zamestnanciPouzivajiAI: true, chatbotProZakazniky: true })
    );
    for (const k of kroky) {
      expect(k.length).toBeGreaterThan(30);
      expect(k).toMatch(/^[A-ZÚŽŠČŘ]/);
    }
  });
});
