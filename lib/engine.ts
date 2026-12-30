import { POLOZKY, POZNAMKY_SEKTOR, POZNAMKA_SME } from "@/content/povinnosti";
import { PRAVNI_STAV_KE_DNI } from "@/content/meta";
import type { Answers, Vysledek } from "./types";

/**
 * Roztřídí položky obsahu podle odpovědí. `keDni` je injektovatelné kvůli
 * testům a budoucím posunům právního stavu; default = ověřený stav obsahu.
 */
export function classify(
  a: Answers,
  keDni: string = PRAVNI_STAV_KE_DNI
): Vysledek {
  const v: Vysledek = {
    zakazy: [],
    tykaSeTed: [],
    tykaSeBrzy: [],
    odlozene: [],
    doporuceni: [],
    netykaSe: [],
    poznamky: [],
  };

  for (const p of POLOZKY) {
    if (p.vztahujeSe(a)) {
      if (p.typ === "zakaz") v.zakazy.push(p);
      else if (p.typ === "doporuceni") v.doporuceni.push(p);
      else if (p.odlozenoNa && p.odlozenoNa > keDni) v.odlozene.push(p);
      else if ((p.odlozenoNa ?? p.platiOd) <= keDni) v.tykaSeTed.push(p);
      else v.tykaSeBrzy.push(p);
    } else if (p.mytus?.kdyz(a)) {
      v.netykaSe.push({ id: p.id, nazev: p.nazev, duvod: p.mytus.duvod });
    }
  }

  if (a.pouzivaAI) {
    if (a.sektor) {
      const pozn = POZNAMKY_SEKTOR[a.sektor];
      if (pozn) v.poznamky.push(pozn);
    }
    if (a.velikost) v.poznamky.push(POZNAMKA_SME);
  }

  return v;
}
