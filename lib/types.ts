export type Role = "deployer" | "provider" | "both";
export type Velikost = "osvc" | "do10" | "do50" | "vice";
export type Sektor =
  | "finance"
  | "zdravotnictvi"
  | "hr"
  | "eshop"
  | "vyroba"
  | "sluzby"
  | "jine";

export interface Answers {
  pouzivaAI: boolean;
  role: Role;
  zamestnanciPouzivajiAI: boolean;
  chatbotProZakazniky: boolean;
  publikujeAIObsah: boolean;
  deepfake: boolean;
  biometrieNeboEmoce: boolean;
  emoceNaPracovisti: boolean;
  aiPriNaboru: boolean;
  aiScoringOsob: boolean;
  aiRozhodujeBezCloveka: boolean;
  sektor: Sektor | null;
  velikost: Velikost | null;
}

export type TypPolozky = "povinnost" | "zakaz" | "doporuceni";

export interface Polozka {
  id: string;
  nazev: string;
  /** 1–3 věty lidsky, bez právničiny */
  shrnuti: string;
  /** konkrétní kroky k splnění */
  coUdelat: string[];
  /** např. "čl. 50 odst. 1 nařízení (EU) 2024/1689" */
  pravniZaklad: string;
  zdrojUrl: string;
  /** ISO datum, odkdy se ustanovení použije */
  platiOd: string;
  typ: TypPolozky;
  /** ISO datum - položka patří do sekce Odloženo (Digital Omnibus) */
  odlozenoNa?: string;
  poznamka?: string;
  vztahujeSe: (a: Answers) => boolean;
  /** vysvětlení „netýká se vás" pro časté mýty */
  mytus?: { kdyz: (a: Answers) => boolean; duvod: string };
}

export interface NetykaSe {
  id: string;
  nazev: string;
  duvod: string;
}

export interface Vysledek {
  zakazy: Polozka[];
  tykaSeTed: Polozka[];
  tykaSeBrzy: Polozka[];
  odlozene: Polozka[];
  doporuceni: Polozka[];
  netykaSe: NetykaSe[];
  poznamky: string[];
}
