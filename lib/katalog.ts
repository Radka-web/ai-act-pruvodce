import type { Answers, Role } from "./types";
import type { Locale } from "./locale";
import { VYCHOZI_ODPOVEDI } from "@/content/otazky";
import { NASTROJE } from "@/content/katalog";
import { EN_NASTROJE } from "@/content/preklady-en";

/** Osm kategorií použití - právně významný je ÚČEL, nikdy značka produktu. */
export type UseCaseId =
  | "interni"
  | "verejny-obsah"
  | "zakaznicka-komunikace"
  | "nabor"
  | "skoring"
  | "auto-rozhodovani"
  | "biometrie"
  | "vyvoj-prodej";

export const POUZITI: { id: UseCaseId; label: string }[] = [
  { id: "interni", label: "Interní tvorba, rešerše nebo brainstorming" },
  { id: "verejny-obsah", label: "Texty, obrázky, audio či video určené ke zveřejnění" },
  { id: "zakaznicka-komunikace", label: "Komunikace se zákazníky" },
  { id: "nabor", label: "Nábor nebo hodnocení pracovníků" },
  { id: "skoring", label: "Bonita, skóring či pojistné riziko konkrétních osob" },
  { id: "auto-rozhodovani", label: "Automatické rozhodování s významným dopadem na lidi" },
  { id: "biometrie", label: "Biometrie nebo rozpoznávání emocí" },
  { id: "vyvoj-prodej", label: "Vlastní AI produkt nebo výrazně upravený systém" },
];

export interface VybranyNastroj {
  toolId: string;
  /** Jen u položky „Jiný nástroj“ - bezpečně escapováno Reactem, délku hlídá UI. */
  customName?: string;
  useCases: UseCaseId[];
}

/** Globální doplňující otázky - slučují se napříč nástroji (žádná stěna duplicit). */
export interface Doplnky {
  pracujiDalsi: boolean | null;
  zakaznikPrimo: boolean | null;
  realistickaOsoba: boolean | null;
  clovekSchvaluje: boolean | null;
  emoceNaPracovisti: boolean | null;
  uvadiVlastniSystem: boolean | null;
}

export const PRAZDNE_DOPLNKY: Doplnky = {
  pracujiDalsi: null,
  zakaznikPrimo: null,
  realistickaOsoba: null,
  clovekSchvaluje: null,
  emoceNaPracovisti: null,
  uvadiVlastniSystem: null,
};

export const DOPLNKY_TEXTY: Record<keyof Doplnky, string> = {
  pracujiDalsi:
    "Pracuje s AI jménem firmy i někdo další - zaměstnanci, jednatel, externí spolupracovníci?",
  zakaznikPrimo:
    "Komunikuje výstup nástroje se zákazníkem přímo, bez okamžitého převzetí člověkem?",
  realistickaOsoba:
    "Zachycuje zveřejňovaný výstup skutečnou osobu, místo nebo událost tak, že může působit jako pravý?",
  clovekSchvaluje:
    "Schvaluje konečné rozhodnutí člověk, který je může skutečně změnit?",
  emoceNaPracovisti:
    "Jde o rozpoznávání emocí zaměstnanců na pracovišti (nebo ve škole)?",
  uvadiVlastniSystem:
    "Uvádíte vlastní nebo výrazně upravený AI systém na trh či do provozu?",
};

const mnozina = (nastroje: VybranyNastroj[]): Set<UseCaseId> => {
  const s = new Set<UseCaseId>();
  for (const t of nastroje) for (const u of t.useCases) s.add(u);
  return s;
};

/** Které doplňující otázky jsou pro daný výběr relevantní (pracujiDalsi vždy - globální údaj). */
export function relevantniDoplnky(nastroje: VybranyNastroj[]): (keyof Doplnky)[] {
  const u = mnozina(nastroje);
  const vysledek: (keyof Doplnky)[] = ["pracujiDalsi"];
  if (u.has("zakaznicka-komunikace")) vysledek.push("zakaznikPrimo");
  if (u.has("verejny-obsah")) vysledek.push("realistickaOsoba");
  if (u.has("nabor") || u.has("skoring") || u.has("auto-rozhodovani"))
    vysledek.push("clovekSchvaluje");
  if (u.has("biometrie")) vysledek.push("emoceNaPracovisti");
  if (u.has("vyvoj-prodej")) vysledek.push("uvadiVlastniSystem");
  return vysledek;
}

export interface NavrzenaOdpoved {
  questionId: keyof Answers;
  value: boolean | Role;
  reason: string;
  sourceToolIds: string[];
}

const jmenoNastroje = (t: VybranyNastroj, en = false): string =>
  t.customName?.trim() ||
  (en ? EN_NASTROJE[t.toolId]?.name : undefined) ||
  NASTROJE.find((k) => k.id === t.toolId)?.name ||
  (en ? "selected tool" : "vybraný nástroj");

const labelPouziti = (u: UseCaseId): string =>
  POUZITI.find((p) => p.id === u)?.label.toLowerCase() ?? u;

/**
 * Čistá mapovací funkce: potvrzený ZPŮSOB POUŽITÍ (nikdy samotná značka)
 * + doplňující odpovědi → návrh odpovědí průvodce s důvody.
 * Sektor a velikost se nikdy neodvozují - zůstávají null.
 */
export function navrhniOdpovedi(
  nastroje: VybranyNastroj[],
  doplnky: Doplnky,
  locale: Locale = "cs"
): { navrhy: NavrzenaOdpoved[]; answers: Answers } {
  const en = locale === "en";
  const u = mnozina(nastroje);
  const navrhy: NavrzenaOdpoved[] = [];

  const zdroje = (id: UseCaseId): { jmena: string; toolIds: string[] } => {
    const t = nastroje.filter((x) => x.useCases.includes(id));
    return { jmena: t.map((x) => jmenoNastroje(x, en)).join(", "), toolIds: t.map((x) => x.toolId) };
  };
  const vsechnyIds = nastroje.map((t) => t.toolId);
  const pridat = (
    questionId: keyof Answers,
    value: boolean | Role,
    reason: string,
    sourceToolIds: string[]
  ) => navrhy.push({ questionId, value, reason, sourceToolIds });

  // pouzivaAI - vybrán aspoň jeden nástroj
  pridat(
    "pouzivaAI",
    nastroje.length > 0,
    nastroje.length > 0
      ? en ? `You selected these tools: ${nastroje.map((x) => jmenoNastroje(x, en)).join(", ")}.` : `Vybrali jste nástroje: ${nastroje.map((x) => jmenoNastroje(x, en)).join(", ")}.`
      : (en ? "You did not select any tool." : "Nevybrali jste žádný nástroj."),
    vsechnyIds
  );

  // role - jen z potvrzeného vývoje/prodeje pod vlastní značkou
  let role: Role = "deployer";
  let roleDuvod = en ? "You told us you only use finished tools." : "Uvedli jste jen používání hotových nástrojů.";
  if (u.has("vyvoj-prodej") && doplnky.uvadiVlastniSystem === true) {
    const jineUziti = [...u].some((x) => x !== "vyvoj-prodej");
    role = jineUziti ? "both" : "provider";
    roleDuvod = en ? `For ${zdroje("vyvoj-prodej").jmena} you confirmed placing a developed or modified system on the market or putting it into service under your own name${jineUziti ? " - and you also use AI" : ""}.` : `U nástroje ${zdroje("vyvoj-prodej").jmena} jste potvrdili uvedení vyvinutého či upraveného systému na trh nebo do provozu pod vlastním jménem${jineUziti ? " - a AI zároveň i používáte" : ""}.`;
  } else if (u.has("vyvoj-prodej")) {
    roleDuvod = en
      ? "You did not confirm placing the system on the market or putting it into service under your own name - that typically matches development, testing or prototyping before first deployment. Please review the role."
      : "Nepotvrdili jste uvedení systému na trh ani do provozu pod vlastním jménem - to typicky odpovídá vývoji, testování či prototypování před prvním nasazením. Roli prosím zkontrolujte.";
  }
  pridat("role", role, roleDuvod, u.has("vyvoj-prodej") ? zdroje("vyvoj-prodej").toolIds : vsechnyIds);

  // zaměstnanci - globální údaj, nikdy z názvu nástroje
  pridat(
    "zamestnanciPouzivajiAI",
    doplnky.pracujiDalsi === true,
    doplnky.pracujiDalsi === true
      ? (en ? "You confirmed that other people also work with AI on the company’s behalf." : "Potvrdili jste, že s AI jménem firmy pracují i další lidé.")
      : (en ? "You told us nobody else works with AI on the company’s behalf." : "Uvedli jste, že s AI jménem firmy nikdo další nepracuje."),
    vsechnyIds
  );

  // chatbot - jen potvrzená zákaznická komunikace BEZ okamžitého lidského převzetí
  const chatbot = u.has("zakaznicka-komunikace") && doplnky.zakaznikPrimo === true;
  pridat(
    "chatbotProZakazniky",
    chatbot,
    u.has("zakaznicka-komunikace")
      ? chatbot
        ? (en ? `For ${zdroje("zakaznicka-komunikace").jmena} you selected customer communication and the output reaches customers directly.` : `U nástroje ${zdroje("zakaznicka-komunikace").jmena} jste uvedli „${labelPouziti("zakaznicka-komunikace")}“ a výstup jde zákazníkovi přímo.`)
        : (en ? `For ${zdroje("zakaznicka-komunikace").jmena} a person takes over the outputs immediately - so AI does not communicate with customers directly.` : `U nástroje ${zdroje("zakaznicka-komunikace").jmena} výstupy okamžitě přebírá člověk - se zákazníkem tak přímo nekomunikuje AI.`)
      : (en ? "No selected tool has a confirmed customer-communication use." : "Žádný vybraný nástroj nemá potvrzené použití pro komunikaci se zákazníky."),
    u.has("zakaznicka-komunikace") ? zdroje("zakaznicka-komunikace").toolIds : []
  );

  // publikovaný obsah - přímo z potvrzeného účelu
  pridat(
    "publikujeAIObsah",
    u.has("verejny-obsah"),
    u.has("verejny-obsah")
      ? (en ? `For ${zdroje("verejny-obsah").jmena} you selected creating content intended for publication.` : `U nástroje ${zdroje("verejny-obsah").jmena} jste uvedli tvorbu obsahu určeného ke zveřejnění.`)
      : (en ? "No selected tool has a confirmed published-content use." : "Žádný vybraný nástroj nemá potvrzené použití pro zveřejňovaný obsah."),
    u.has("verejny-obsah") ? zdroje("verejny-obsah").toolIds : []
  );

  // deep fake - NIKDY jen z nástroje; až po potvrzení realistického zachycení
  const deepfake = u.has("verejny-obsah") && doplnky.realistickaOsoba === true;
  pridat(
    "deepfake",
    deepfake,
    deepfake
      ? (en ? "You confirmed the published output can look like a real person, place or event." : "Potvrdili jste, že zveřejňovaný výstup může působit jako skutečná osoba, místo nebo událost.")
      : (en ? "You did not confirm a realistic depiction of a real person, place or event - an ordinary illustration is not a deep fake." : "Nepotvrdili jste realistické zachycení skutečné osoby, místa či události - běžná ilustrace není deep fake."),
    u.has("verejny-obsah") ? zdroje("verejny-obsah").toolIds : []
  );

  // biometrie / emoce
  pridat(
    "biometrieNeboEmoce",
    u.has("biometrie"),
    u.has("biometrie")
      ? (en ? `For ${zdroje("biometrie").jmena} you selected biometrics or emotion recognition.` : `U nástroje ${zdroje("biometrie").jmena} jste uvedli biometrii nebo rozpoznávání emocí.`)
      : (en ? "No selected tool has a confirmed biometric use." : "Žádný vybraný nástroj nemá potvrzené biometrické použití."),
    u.has("biometrie") ? zdroje("biometrie").toolIds : []
  );
  pridat(
    "emoceNaPracovisti",
    u.has("biometrie") && doplnky.emoceNaPracovisti === true,
    u.has("biometrie") && doplnky.emoceNaPracovisti === true
      ? (en ? "You confirmed emotion recognition of employees at the workplace." : "Potvrdili jste rozpoznávání emocí zaměstnanců na pracovišti.")
      : (en ? "You did not confirm emotion recognition at the workplace." : "Nepotvrdili jste rozpoznávání emocí na pracovišti."),
    u.has("biometrie") ? zdroje("biometrie").toolIds : []
  );

  // nábor a skóring - přímo z potvrzeného účelu
  pridat(
    "aiPriNaboru",
    u.has("nabor"),
    u.has("nabor")
      ? (en ? `For ${zdroje("nabor").jmena} you selected recruitment or assessment of workers.` : `U nástroje ${zdroje("nabor").jmena} jste uvedli „${labelPouziti("nabor")}“.`)
      : (en ? "No selected tool has a confirmed recruitment use." : "Žádný vybraný nástroj nemá potvrzené použití při náboru."),
    u.has("nabor") ? zdroje("nabor").toolIds : []
  );
  pridat(
    "aiScoringOsob",
    u.has("skoring"),
    u.has("skoring")
      ? (en ? `For ${zdroje("skoring").jmena} you selected assessing the creditworthiness or risk of specific people.` : `U nástroje ${zdroje("skoring").jmena} jste uvedli hodnocení bonity či rizika konkrétních osob.`)
      : (en ? "No selected tool has a confirmed people-scoring use." : "Žádný vybraný nástroj nemá potvrzené použití pro skóring osob."),
    u.has("skoring") ? zdroje("skoring").toolIds : []
  );

  // automatická rozhodnutí - rozhoduje skutečný lidský přezkum
  const rozhodovani = u.has("nabor") || u.has("skoring") || u.has("auto-rozhodovani");
  const bezCloveka = u.has("auto-rozhodovani") && doplnky.clovekSchvaluje !== true;
  pridat(
    "aiRozhodujeBezCloveka",
    bezCloveka,
    bezCloveka
      ? (en ? "You selected automated decision-making and did not confirm meaningful human review." : "Uvedli jste automatické rozhodování a nepotvrdili skutečný lidský přezkum.")
      : rozhodovani && doplnky.clovekSchvaluje === true
        ? (en ? "A human who can genuinely change the outcome approves the final decision." : "Konečné rozhodnutí schvaluje člověk, který je může skutečně změnit.")
        : (en ? "You did not select automated decision-making with a significant impact on people." : "Neuvedli jste automatické rozhodování s významným dopadem na lidi."),
    rozhodovani ? [...new Set([...zdroje("nabor").toolIds, ...zdroje("skoring").toolIds, ...zdroje("auto-rozhodovani").toolIds])] : []
  );

  const answers: Answers = {
    ...VYCHOZI_ODPOVEDI,
    sektor: null,
    velikost: null,
  };
  for (const nvh of navrhy) {
    Object.assign(answers, { [nvh.questionId]: nvh.value });
  }
  return { navrhy, answers };
}

/** Finální odpovědi: návrh katalogu + ruční úpravy uživatele (úpravy mají VŽDY přednost). */
export function vytvorAnswers(
  nastroje: VybranyNastroj[],
  doplnky: Doplnky,
  upravy: Partial<Answers>
): Answers {
  const { answers } = navrhniOdpovedi(nastroje, doplnky, "cs");
  return { ...answers, ...upravy };
}
