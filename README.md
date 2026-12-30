# AI Act bez paniky

Průvodce nařízením EU o umělé inteligenci pro malé firmy. Odpovíte na krátký dotazník, dostanete přehled povinností s odkazy na články nařízení a stáhnete si připravené dokumenty ve formátu .docx.

- Česky: https://ai-akt.sme-union.cz
- English: https://aiactwithoutpanic.eu

Provozuje Unie malých a středních podniků ČR, z.s. Použití je zdarma.

## Právní stav

Obsah odpovídá právnímu stavu k 30. 12. 2026 (verze obsahu 1.1.2, anglická edice 0.3.2 beta). Průvodce je orientační pomůcka a nenahrazuje právní radu.

## Jak to funguje

Web je statický export z Next.js. Nemá server ani databázi a nikam nic neodesílá. Odpovědi zůstávají v prohlížeči (localStorage) a dokumenty .docx vznikají přímo v něm.

- `content/`: právní obsah. Povinnosti jsou v `content/povinnosti.ts`, otázky v `content/otazky.ts`, datum právního stavu v `content/meta.ts`.
- `lib/`: vyhodnocení odpovědí (`engine.ts`), generování dokumentů (`dokumenty.ts`, `docx.ts`) a testy.
- `app/`, `components/`: stránky a rozhraní. Česká verze je v `app/(cs)`, anglická v `app/(en)`.

## Spuštění

Potřebujete Node.js 20.19 nebo 22.12 a novější.

```bash
npm ci
npm run dev      # vývojový server na http://localhost:3000
npm test         # testy (vitest)
npm run build    # statický web do složky out/
```

Build stahuje písmo z Google Fonts, potřebuje tedy internet. Po dokončení přejmenuje `out/index.html` na `out/cs.html`. Kořen webu pak podle domény určuje `vercel.json`. Příkaz `npm start` se statickým exportem nefunguje.

## Chyba v obsahu

Našli jste chybu v právním obsahu nebo zastaralý údaj? Založte issue a uveďte článek nařízení, o který jde.

## Licence

Kód je pod licencí MIT, viz [LICENSE](LICENSE). Texty průvodce a vzory dokumentů (`content/`, `lib/dokumenty.ts`), název a logo Unie malých a středních podniků ČR pod ni nepatří.
