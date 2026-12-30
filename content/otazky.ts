import type { Answers } from "@/lib/types";

export interface Volba {
  value: string;
  label: string;
  popis?: string;
}

export interface Otazka {
  id: keyof Answers;
  text: string;
  /** „proč se ptáme" - krátké vysvětlení, buduje důvěru */
  proc: string;
  typ: "anone" | "volba";
  volby?: Volba[];
  zobrazitKdyz?: (a: Partial<Answers>) => boolean;
}

const pouzivaAi = (a: Partial<Answers>) => a.pouzivaAI === true;

export const OTAZKY: Otazka[] = [
  {
    id: "pouzivaAI",
    text: "Používáte, vyvíjíte nebo prodáváte ve firmě umělou inteligenci? (ChatGPT, Copilot, AI v marketingu, chatbot na webu, vlastní AI produkt…)",
    proc: "Pokud s AI vůbec nepracujete, většina pravidel AI Actu se vás zatím netýká - a řekneme vám to rovnou.",
    typ: "anone",
  },
  {
    id: "role",
    text: "Jakou roli vůči AI máte?",
    proc: "AI Act rozlišuje, kdo AI systém vyvíjí a dodává (poskytovatel) a kdo hotový nástroj jen používá (zavádějící subjekt). Povinnosti se zásadně liší.",
    typ: "volba",
    volby: [
      {
        value: "deployer",
        label: "Jen používáme hotové nástroje",
        popis: "ChatGPT, Copilot, hotový chatbot, AI funkce v software…",
      },
      {
        value: "provider",
        label: "Vyvíjíme nebo uvádíme AI do provozu pod vlastním jménem",
        popis:
          "Včetně prodeje, prvního použití ve vlastní firmě, přeznačení nebo podstatné změny cizího systému.",
      },
      {
        value: "both",
        label: "Obojí",
      },
    ],
    zobrazitKdyz: pouzivaAi,
  },
  {
    id: "zamestnanciPouzivajiAI",
    text: "Pracuje s AI při činnosti firmy i někdo další - zaměstnanci, jednatel, externí spolupracovníci?",
    proc: "Firmy mají od února 2025 přijímat opatření na podporu AI gramotnosti (čl. 4) u všech, kdo AI používají jejich jménem, včetně vedení a externistů.",
    typ: "anone",
    zobrazitKdyz: pouzivaAi,
  },
  {
    id: "chatbotProZakazniky",
    text: "Komunikuje s vašimi zákazníky chatbot nebo hlasový asistent?",
    proc: "Od 2. 8. 2026 musí být lidem jasné, že mluví s AI, ne s člověkem (čl. 50); povinnost už platí.",
    typ: "anone",
    zobrazitKdyz: pouzivaAi,
  },
  {
    id: "publikujeAIObsah",
    text: "Zveřejňujete obsah vytvořený AI? (texty na web či sociální sítě, obrázky, video, audio)",
    proc: "Pro zveřejňovaný AI obsah platí od 2. 8. 2026 pravidla transparentnosti - liší se podle typu obsahu.",
    typ: "anone",
    zobrazitKdyz: pouzivaAi,
  },
  {
    id: "deepfake",
    text: "Vytváříte nebo upravujete obsah zachycující skutečné osoby, místa či události tak, že vypadá jako pravý? (tzv. deep fake)",
    proc: "Deep fakes se od 2. 8. 2026 musí viditelně označovat (čl. 50 odst. 4).",
    typ: "anone",
    zobrazitKdyz: pouzivaAi,
  },
  {
    id: "biometrieNeboEmoce",
    text: "Používáte AI k rozpoznávání emocí, nebo k zařazování lidí do skupin podle biometrických znaků (obličej, hlas…)?",
    proc: "Tady je AI Act nejpřísnější - část praktik je úplně zakázaná, zbytek má zvláštní pravidla. Běžné biometrické odemykání či ověření totožnosti sem nepatří - na to se neptáme.",
    typ: "anone",
    zobrazitKdyz: pouzivaAi,
  },
  {
    id: "emoceNaPracovisti",
    text: "Používáte rozpoznávání emocí u zaměstnanců na pracovišti (nebo ve škole)?",
    proc: "Rozpoznávání emocí na pracovišti a ve vzdělávání je od 2. 2. 2025 zakázané (čl. 5), až na úzké výjimky.",
    typ: "anone",
    zobrazitKdyz: (a) => pouzivaAi(a) && a.biometrieNeboEmoce === true,
  },
  {
    id: "aiPriNaboru",
    text: "Pomáhá vám AI při náboru nebo hodnocení lidí? (třídění životopisů, vyhodnocování pohovorů…)",
    proc: "Nábor může patřit mezi „vysoce riziková“ použití AI. Záleží na účelu systému. Přísná pravidla se použijí od 2. 12. 2027; základní zásady se vyplatí dodržovat už dnes.",
    typ: "anone",
    zobrazitKdyz: pouzivaAi,
  },
  {
    id: "aiScoringOsob",
    text: "Hodnotí u vás AI bonitu či rizikovost konkrétních lidí? (úvěruschopnost, skóring klientů, životní a zdravotní pojištění)",
    proc: "Úvěrové bodování a životní/zdravotní pojištění mohou být „vysoce riziková“ použití AI. Pravidla se použijí od 2. 12. 2027 a ve financích má dle návrhu zákona dohlížet ČNB.",
    typ: "anone",
    zobrazitKdyz: pouzivaAi,
  },
  {
    id: "aiRozhodujeBezCloveka",
    text: "Rozhoduje u vás AI o věcech s dopadem na konkrétní lidi bez lidské kontroly? (reklamace, ceny pro zákazníka, přístup ke službě…)",
    proc: "Plně automatizovaná rozhodnutí nesou rizika i mimo AI Act (GDPR čl. 22). Doporučíme, jak nastavit lidský dohled.",
    typ: "anone",
    zobrazitKdyz: pouzivaAi,
  },
  {
    id: "sektor",
    text: "V jakém oboru podnikáte?",
    proc: "Podle oboru doplníme, kdo na AI ve vaší oblasti dohlíží a na co si dát pozor.",
    typ: "volba",
    volby: [
      { value: "finance", label: "Finance a pojišťovnictví" },
      { value: "zdravotnictvi", label: "Zdravotnictví" },
      { value: "hr", label: "Personalistika / agentury práce" },
      { value: "eshop", label: "E-shop a maloobchod" },
      { value: "vyroba", label: "Výroba a řemesla" },
      { value: "sluzby", label: "Služby a poradenství" },
      { value: "jine", label: "Jiné" },
    ],
    zobrazitKdyz: pouzivaAi,
  },
  {
    id: "velikost",
    text: "Jak velká je vaše firma?",
    proc: "Pro malé a střední podniky platí u pokut mírnější strop - a report tomu přizpůsobíme.",
    typ: "volba",
    volby: [
      { value: "osvc", label: "OSVČ / živnostník bez zaměstnanců" },
      { value: "do10", label: "Do 10 lidí" },
      { value: "do50", label: "Do 50 lidí" },
      { value: "vice", label: "Více než 50 lidí" },
    ],
    zobrazitKdyz: pouzivaAi,
  },
];

export const VYCHOZI_ODPOVEDI: Answers = {
  pouzivaAI: false,
  role: "deployer",
  zamestnanciPouzivajiAI: false,
  chatbotProZakazniky: false,
  publikujeAIObsah: false,
  deepfake: false,
  biometrieNeboEmoce: false,
  emoceNaPracovisti: false,
  aiPriNaboru: false,
  aiScoringOsob: false,
  aiRozhodujeBezCloveka: false,
  sektor: null,
  velikost: null,
};
