import type { Locale } from "@/lib/locale";

/**
 * Slovník UI textů. Klíče jsou stabilní, hodnoty per jazyk.
 * České texty jsou převzaty doslova z verzí ≤1.0.0; angličtina je
 * přirozená evropská B1–B2 s oficiální terminologií nařízení.
 */
export interface UITexty {
  spolecne: {
    ano: string;
    ne: string;
    zpet: string;
    pokracovat: string;
    zacitZnovu: string;
    vyplnitZnovu: string;
    zdroj: string;
    altLogo: string;
  };
  volba: {
    nadpis: string;
    popis: string;
    doporucena: string;
    katalogNadpis: string;
    katalogPopis: string;
    rucneNadpis: string;
    rucnePopis: string;
    rovnocenne: string;
  };
  wizard: {
    uvodniOtazka: string;
    otazka: (cislo: number, celkem: number) => string;
    procSePtame: string;
  };
  katalog: {
    kroky: [string, string, string, string];
    zmenitCestu: string;
    k1Nadpis: string;
    k1Popis: string;
    hledatLabel: string;
    hledatPlaceholder: string;
    vlastniLabel: string;
    vlastniPlaceholder: string;
    pridat: string;
    vybrano: (n: number) => string;
    odebrat: (jmeno: string) => string;
    k2Nadpis: string;
    k2Popis: string;
    oznacAspon: string;
    k3Nadpis: string;
    k3Popis: string;
    vyberte: string;
    k4Nadpis: string;
    k4Upozorneni: string;
    navrzeno: string;
    upravenoVami: string;
    vyplnenoVami: string;
    procNavrhujeme: string;
    vytvoritReport: string;
    chybaK1: string;
    chybaK2: (jmena: string) => string;
    chybaK3: string;
    postupLabel: string;
  };
  report: {
    nadpis: string;
    introBezAI: string;
    introProvider: string;
    introNic: string;
    introBezne: string;
    zakazy: { t: string; u: string };
    provider: { t: string; u: string };
    ted: { t: string };
    brzy: { t: string; u: string };
    doporuceni: { t: string; u: string };
    odlozene: { t: string; u: string };
    netyka: { t: string; u: string };
    poznamky: { t: string };
    dokumenty: { t: string; u: string; stahnout: string; pripravuji: string; mobilPozn1: string; mobilPozn2: string; mobilPozn3: string };
    checklist: { t: string; u: string; krokAria: (i: number, text: string) => string };
    badgeOdklad: (datum: string) => string;
    badgeDoporuceni: string;
    badgePlatiOd: (datum: string) => string;
    tisk: string;
    firmaLabel: string;
    firmaPlaceholder: string;
    firmaPozn: string;
    hlavickaTisku: string;
    vytvoreno: (datum: string) => string;
    footerPravniStav: (datum: string) => string;
    footerDohled: string;
    footerMetodika: string;
    footerLokalne: string;
    ctaNovinky: string | null;
    ctaNovinkyOdkaz: string;
  };
}

export const UI: Record<Locale, UITexty> = {
  cs: {
    spolecne: {
      ano: "Ano",
      ne: "Ne",
      zpet: "← Zpět",
      pokracovat: "Pokračovat",
      zacitZnovu: "Začít znovu",
      vyplnitZnovu: "Vyplnit znovu",
      zdroj: "zdroj",
      altLogo: "Unie malých a středních podniků - hlavní web",
    },
    volba: {
      nadpis: "Jak chcete začít?",
      popis:
        "Obě cesty vedou ke stejnému výsledku - poctivému reportu s citacemi. Výběr nástrojů i odpovědi zůstávají jen ve vašem prohlížeči.",
      doporucena: "Doporučená cesta",
      katalogNadpis: "Vybrat používané AI nástroje",
      katalogPopis:
        "Vyberete například ChatGPT, Copilot nebo Tidio a doplníte, k čemu je ve firmě používáte. Průvodce vám navrhne odpovědi ke kontrole.",
      rucneNadpis: "Projít otázky ručně",
      rucnePopis: "Odpovíte postupně na 12–13 otázek jako dosud.",
      rovnocenne:
        "Obě cesty jsou rovnocenné - katalog jen šetří čas. Právně významný je vždy skutečný způsob použití, který potvrdíte, ne značka produktu.",
    },
    wizard: {
      uvodniOtazka: "Úvodní otázka",
      otazka: (c, n) => `Otázka ${c} z ${n}`,
      procSePtame: "Proč se ptáme:",
    },
    katalog: {
      kroky: ["Výběr nástrojů", "Použití", "Doplnění", "Kontrola"],
      zmenitCestu: "← Změnit cestu",
      k1Nadpis: "Které AI nástroje používáte?",
      k1Popis:
        "Výběr nástrojů i odpovědi zůstávají jen ve vašem prohlížeči. Seznam je orientační - co tu není, přidejte vlastním názvem.",
      hledatLabel: "Hledat nástroj",
      hledatPlaceholder: "např. chatgpt, tidio…",
      vlastniLabel: "Jiný nástroj (vlastní název)",
      vlastniPlaceholder: "např. interní nástroj Skladník AI",
      pridat: "Přidat",
      vybrano: (n) => `Vybráno (${n}):`,
      odebrat: (j) => `Odebrat ${j}`,
      k2Nadpis: "K čemu nástroje používáte?",
      k2Popis:
        "U každého nástroje označte aspoň jeden skutečný způsob použití - právě ten je právně významný, ne značka produktu.",
      oznacAspon: "Označte aspoň jedno použití.",
      k3Nadpis: "Doplňte pár údajů",
      k3Popis:
        "Ptáme se jen na to, co z nástrojů nelze poznat. Stejné otázky za více nástrojů klademe jen jednou.",
      vyberte: "Vyberte…",
      k4Nadpis: "Zkontrolujte navržené odpovědi",
      k4Upozorneni:
        "Nástroje neznají váš skutečný proces. Zkontrolujte proto navržené odpovědi - právně významný je způsob použití, ne značka produktu.",
      navrzeno: "navrženo",
      upravenoVami: "upraveno vámi",
      vyplnenoVami: "vyplněno vámi",
      procNavrhujeme: "Proč to navrhujeme:",
      vytvoritReport: "Vytvořit report",
      chybaK1: "Vyberte aspoň jeden nástroj, nebo přidejte vlastní.",
      chybaK2: (jmena) => `Označte aspoň jedno použití u: ${jmena}.`,
      chybaK3:
        "Odpovězte prosím na všechny doplňující otázky a vyberte obor i velikost.",
      postupLabel: "Postup katalogové cesty",
    },
    report: {
      nadpis: "Váš výsledek: co řešit a co ne",
      introBezAI:
        "Uvedli jste, že AI zatím nepoužíváte. Pak se vás povinnosti AI Actu v tuto chvíli prakticky netýkají. Až AI nasadíte, projděte průvodce znovu - první krok bude vždy základní poučení lidí, kteří s AI pracují.",
      introProvider:
        "V oblastech pokrytých tímto průvodcem jsme nenašli okamžitou povinnost. Protože ale můžete být i v roli poskytovatele AI, potřebujete jeho povinnosti posoudit samostatně - viz upozornění níže.",
      introNic:
        "Dobrá zpráva: podle vašich odpovědí na vás aktuálně nedopadá žádná tvrdá povinnost. Projděte si doporučení níže - jsou to levné kroky, které vás připraví na budoucnost.",
      introBezne:
        "Tento přehled je první orientace, seřazená podle důležitosti: nejdřív zákazy a povinnosti, které už platí, potom doporučené kroky a odložená pravidla. Na konci odděluje fakta od strašáků.",
      zakazy: {
        t: "Pozor - zakázané praktiky",
        u: "Tyto praktiky evropské nařízení zakazuje už od 2. 2. 2025. Doporučujeme je ukončit a poradit se s odborníkem.",
      },
      provider: {
        t: "Můžete být i poskytovatelem AI - ověřte širší povinnosti",
        u: "Tento průvodce je stavěný hlavně pro firmy, které AI používají. Povinnosti poskytovatele jsou širší a potřebují samostatné posouzení.",
      },
      ted: { t: "Platí pro vás už teď" },
      brzy: {
        t: "Začne platit později",
        u: "Připravte se podle data uvedeného u konkrétní povinnosti.",
      },
      doporuceni: {
        t: "Doporučené kroky",
        u: "Není to tvrdá povinnost, ale dobrá praxe, která se počítá.",
      },
      odlozene: {
        t: "Pravidla pro vysoce rizikové systémy byla odložena",
        u: "Nařízení (EU) 2026/1744 už platí. Režim přílohy III se použije od 2. 12. 2027 a režim přílohy I od 2. 8. 2028. Čas využijte k ověření klasifikace a klidné přípravě.",
      },
      netyka: {
        t: "Tímhle se nenechte strašit",
        u: "Časté omyly a prodejní strašáky - a proč se vás netýkají.",
      },
      poznamky: { t: "Poznámky pro vaši situaci" },
      dokumenty: {
        t: "Dokumenty k použití",
        u: "Vygenerované podle vašich odpovědí. Stáhněte, doplňte místa označená [DOPLŇTE] - a máte hotovo. Vše vzniká ve vašem prohlížeči.",
        stahnout: "Stáhnout .docx",
        pripravuji: "Připravuji…",
        mobilPozn1: "Na telefonu:",
        mobilPozn2:
          " Pokud Google Dokumenty text stlačí do úzkých sloupců, otevřete nabídku ⋮ a zapněte ",
        mobilPozn3:
          ". Pro pohodlné doplnění tabulek doporučujeme počítač.",
      },
      checklist: {
        t: "Kontrolní seznam vašich dalších kroků",
        u: "Interní pracovní podklad - vytiskněte a odškrtávejte podle plnění.",
        krokAria: (i, text) => `Krok ${i}: ${text}`,
      },
      badgeOdklad: (d) => `schválený odklad na ${d}`,
      badgeDoporuceni: "doporučení",
      badgePlatiOd: (d) => `platí od ${d}`,
      tisk: "Uložit jako PDF / vytisknout",
      firmaLabel: "Název firmy pro tento report (volitelné)",
      firmaPlaceholder: "např. Vaše firma s. r. o.",
      firmaPozn: "Použije se pouze v tomto reportu a nikam se neodesílá.",
      hlavickaTisku: "AI Act bez paniky - interní pracovní podklad",
      vytvoreno: (d) => `vytvořeno ${d}`,
      footerPravniStav: (d) => `Právní stav ke dni ${d}.`,
      footerDohled:
        "Nad dodržováním AI Actu má v ČR podle návrhu zákona dohlížet Český telekomunikační úřad (jednotné kontaktní místo); zákon zatím nebyl přijat. Jak nástroj počítá výsledek a z čeho čerpá:",
      footerMetodika: "metodika a zdroje",
      footerLokalne:
        "Odpovědi ukládá aplikace pouze do místního úložiště tohoto prohlížeče (smažete je tlačítkem „Vyplnit znovu“) a nikam je neodesílá.",
      ctaNovinky:
        "Chcete vědět, co se v AI Actu mění? Sledujte ",
      ctaNovinkyOdkaz: "https://www.sme-union.cz/category/ai-novinky/",
    },
  },
  en: {
    spolecne: {
      ano: "Yes",
      ne: "No",
      zpet: "← Back",
      pokracovat: "Continue",
      zacitZnovu: "Start over",
      vyplnitZnovu: "Start over",
      zdroj: "source",
      altLogo:
        "Unie malých a středních podniků (Czech SME Union) - main website",
    },
    volba: {
      nadpis: "How would you like to start?",
      popis:
        "Both paths lead to the same result - an honest report with legal sources. Your tool selection and answers stay in your browser.",
      doporucena: "Recommended path",
      katalogNadpis: "Select the AI tools you use",
      katalogPopis:
        "Pick tools such as ChatGPT, Copilot or Tidio and tell us what you use them for. The guide will suggest answers for you to review.",
      rucneNadpis: "Answer the questions manually",
      rucnePopis: "Go through 12–13 plain-language questions one by one.",
      rovnocenne:
        "Both paths are equal - the catalogue only saves time. What matters legally is always the actual use you confirm, never the product brand.",
    },
    wizard: {
      uvodniOtazka: "Opening question",
      otazka: (c, n) => `Question ${c} of ${n}`,
      procSePtame: "Why we ask:",
    },
    katalog: {
      kroky: ["Select tools", "Usage", "Details", "Review"],
      zmenitCestu: "← Change path",
      k1Nadpis: "Which AI tools do you use?",
      k1Popis:
        "Your tool selection and answers stay in your browser. The list is indicative - add anything missing under its own name.",
      hledatLabel: "Search for a tool",
      hledatPlaceholder: "e.g. chatgpt, tidio…",
      vlastniLabel: "Another tool (your own name)",
      vlastniPlaceholder: "e.g. our internal Warehouse AI",
      pridat: "Add",
      vybrano: (n) => `Selected (${n}):`,
      odebrat: (j) => `Remove ${j}`,
      k2Nadpis: "What do you use the tools for?",
      k2Popis:
        "Tick at least one real use for each tool - the use is what matters legally, not the product brand.",
      oznacAspon: "Tick at least one use.",
      k3Nadpis: "A few more details",
      k3Popis:
        "We only ask what the tools cannot tell us. Shared questions are asked once, not per tool.",
      vyberte: "Select…",
      k4Nadpis: "Review the suggested answers",
      k4Upozorneni:
        "Tools do not know your actual process. Please review the suggested answers - what matters legally is how you use AI, not the product brand.",
      navrzeno: "suggested",
      upravenoVami: "edited by you",
      vyplnenoVami: "entered by you",
      procNavrhujeme: "Why we suggest this:",
      vytvoritReport: "Create my report",
      chybaK1: "Select at least one tool, or add your own.",
      chybaK2: (jmena) => `Tick at least one use for: ${jmena}.`,
      chybaK3: "Please answer all the questions and select your sector and size.",
      postupLabel: "Catalogue path progress",
    },
    report: {
      nadpis: "Your result: what to act on - and what not",
      introBezAI:
        "You told us you do not use AI yet. In that case, the AI Act has practically no requirements for you right now. When you start using AI, run this guide again - the first step is always basic training for the people who work with it.",
      introProvider:
        "We found no immediate obligation in the areas this guide covers. However, because you may also act as an AI provider, you need a separate assessment of provider obligations - see the notice below.",
      introNic:
        "Good news: based on your answers, no hard obligation applies to you right now. Have a look at the recommendations below - they are low-cost steps that prepare you for what comes next.",
      introBezne:
        "This overview is a first orientation, ordered by priority: first the prohibitions and duties that already apply, then recommended steps and delayed rules. It ends by separating facts from scare tactics.",
      zakazy: {
        t: "Warning - prohibited AI practices",
        u: "The EU regulation has prohibited these practices since 2 February 2025. We recommend stopping them and seeking professional advice.",
      },
      provider: {
        t: "You may also be an AI provider - check the wider obligations",
        u: "This guide is built mainly for businesses that use AI. Provider obligations are wider and need a separate assessment.",
      },
      ted: { t: "Applies to you already" },
      brzy: {
        t: "Applies later",
        u: "Prepare by the date shown on the relevant obligation.",
      },
      doporuceni: {
        t: "Recommended steps",
        u: "Not a hard obligation, but good practice that counts.",
      },
      odlozene: {
        t: "The high-risk rules have been delayed",
        u: "Regulation (EU) 2026/1744 is in force. The Annex III regime applies from 2 December 2027 and the Annex I regime from 2 August 2028. Use the time to verify classification and prepare calmly.",
      },
      netyka: {
        t: "Do not let anyone scare you with this",
        u: "Common myths and sales scare tactics - and why they do not apply to you.",
      },
      poznamky: { t: "Notes for your situation" },
      dokumenty: {
        t: "Documents ready to use",
        u: "Generated from your answers. Download them, fill in the fields marked [COMPLETE: …] - and you are done. Everything is created in your browser.",
        stahnout: "Download .docx",
        pripravuji: "Preparing…",
        mobilPozn1: "On a phone:",
        mobilPozn2:
          " if Google Docs squeezes the text into narrow columns, open the ⋮ menu and switch on ",
        mobilPozn3: ". For comfortable editing of tables we recommend a computer.",
      },
      checklist: {
        t: "Checklist of your next steps",
        u: "Internal working document - print it and tick items off as you go.",
        krokAria: (i, text) => `Step ${i}: ${text}`,
      },
      badgeOdklad: (d) => `approved delay to ${d}`,
      badgeDoporuceni: "recommendation",
      badgePlatiOd: (d) => `applies from ${d}`,
      tisk: "Save as PDF / print",
      firmaLabel: "Company name for this report (optional)",
      firmaPlaceholder: "e.g. Your Company Ltd",
      firmaPozn: "Used only in this report and never sent anywhere.",
      hlavickaTisku: "AI Act, without the panic - internal working document",
      vytvoreno: (d) => `created ${d}`,
      footerPravniStav: (d) => `Legal status as of ${d}.`,
      footerDohled:
        "This tool covers the EU-level AI Act only. National employment, data-protection, consumer-protection and supervisory rules may add further requirements. How the tool works and what it draws on:",
      footerMetodika: "methodology and sources",
      footerLokalne:
        "The app stores your answers only in this browser’s local storage (delete them with “Start over”) and never sends them anywhere.",
      ctaNovinky: null,
      ctaNovinkyOdkaz: "",
    },
  },
};
