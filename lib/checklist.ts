import type { Vysledek } from "./types";
import type { Locale } from "./locale";
import { EN_CHECKLIST } from "@/content/preklady-en";

/**
 * Kurátorované úkoly pro souhrnný kontrolní seznam - imperativní, konkrétní.
 * Významově shodné formulace jsou záměrně IDENTICKÉ (dedup je sloučí),
 * např. lidský přezkum u skóringu a u automatických rozhodnutí.
 */
const KROKY_CS: Record<string, string[]> = {
  "zakaz-emoce-prace": [
    "Ukončete odvozování emocí zaměstnanců na pracovišti, nebo písemně doložte lékařský či bezpečnostní důvod výjimky.",
  ],
  "ai-gramotnost": [
    "Uspořádejte interní školení o práci s AI a pořiďte o něm záznam (šablona ke stažení výše).",
  ],
  "chatbot-transparentnost": [
    "Nastavte chatbot tak, aby se hned v první zprávě představil jako AI (hotový text v šabloně oznámení).",
  ],
  "oznaceni-ai-obsahu": [
    "Pokud zveřejňujete AI texty o věcech veřejného zájmu, zajistěte jejich věcnou lidskou kontrolu s redakční odpovědností, nebo je viditelně označujte hned na začátku textu.",
  ],
  "oznaceni-deepfake": [
    "Doplňte viditelné označení ke každému deep fake obsahu (hotový text v šabloně oznámení).",
  ],
  "informovani-biometrie": [
    "Umístěte informaci o rozpoznávání emocí či biometrické kategorizaci tak, aby ji lidé viděli před vystavením systému, a prověřte soulad s GDPR.",
  ],
  "hr-nabor-highrisk": [
    "Nastavte náborový proces tak, aby finální rozhodnutí dělal vždy člověk, a informujte uchazeče o využití AI.",
  ],
  "scoring-highrisk": [
    "Zajistěte lidský přezkum AI rozhodnutí s právním či obdobným dopadem na konkrétní osoby (GDPR čl. 22).",
  ],
  "lidsky-dohled": [
    "Zajistěte lidský přezkum AI rozhodnutí s právním či obdobným dopadem na konkrétní osoby (GDPR čl. 22).",
  ],
  "registr-nastroju": [
    "Vyplňte registr používaných AI nástrojů (šablona ke stažení výše) a určete, kdo ho bude udržovat.",
  ],
  "provider-rezim": [
    "Objednejte samostatné posouzení povinností poskytovatele (čl. 16–25, příp. čl. 51–55), než budete AI systém dál uvádět na trh nebo do provozu.",
  ],
};

export const MAX_KROKU = 8;

/** ID položek, které mají checklistový krok (pro testy úplnosti překladů). */
export const CHECKLIST_POLOZKY_IDS = Object.keys(KROKY_CS);

/** Významově shodné kroky sdílejí skupinu - deduplikace je jazykově nezávislá. */
const KROK_SKUPINA: Record<string, string> = {
  "scoring-highrisk": "gdpr-prezkum",
  "lidsky-dohled": "gdpr-prezkum",
};

/**
 * Jazykově nezávislá sekvence ID položek checklistu v pořadí naléhavosti
 * (zákazy → poskytovatel → platí teď → od srpna → odložené → ostatní
 * doporučení), deduplikovaná po skupinách, max. MAX_KROKU. Texty pro oba
 * jazyky se mapují až z této jediné sekvence - parita je dána konstrukcí.
 */
export function sestavChecklistIds(v: Vysledek): string[] {
  const provider = v.doporuceni.filter((p) => p.id === "provider-rezim");
  const ostatniDoporuceni = v.doporuceni.filter(
    (p) => p.id !== "provider-rezim"
  );
  const poradi = [
    v.zakazy,
    provider,
    v.tykaSeTed,
    v.tykaSeBrzy,
    v.odlozene,
    ostatniDoporuceni,
  ];
  const ids: string[] = [];
  const videnoSkupiny = new Set<string>();
  for (const skupina of poradi) {
    for (const polozka of skupina) {
      if (!(polozka.id in KROKY_CS)) continue;
      const klic = KROK_SKUPINA[polozka.id] ?? polozka.id;
      if (videnoSkupiny.has(klic)) continue;
      videnoSkupiny.add(klic);
      ids.push(polozka.id);
    }
  }
  return ids.slice(0, MAX_KROKU);
}

export function sestavChecklist(v: Vysledek, locale: Locale = "cs"): string[] {
  const mapa = locale === "cs" ? KROKY_CS : EN_CHECKLIST;
  return sestavChecklistIds(v).flatMap((id) => mapa[id] ?? []);
}
