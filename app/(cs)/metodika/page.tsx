import type { Metadata } from "next";
import { PRAVNI_STAV_KE_DNI, VERZE_OBSAHU } from "@/content/meta";
import { KATALOG_REVIZE, KATALOG_VERZE } from "@/content/katalog";

export const metadata: Metadata = {
  title: "Metodika a zdroje - AI Act bez paniky",
  description:
    "Z čeho nástroj čerpá, jak počítá výsledek a co nedělá. Právní stav, klíčová data a všechny zdroje.",
  alternates: {
    canonical: "/metodika",
    languages: {
      "cs-CZ": "/metodika",
      en: "https://aiactwithoutpanic.eu/methodology",
      "x-default": "https://aiactwithoutpanic.eu/methodology",
    },
  },
};

const datumCz = (iso: string) => {
  const [r, m, d] = iso.split("-");
  return `${Number(d)}. ${Number(m)}. ${r}`;
};

const ZDROJE: { nazev: string; url: string; pozn: string }[] = [
  {
    nazev: "Nařízení (EU) 2024/1689 (AI Act) - konsolidované české znění k 27. 7. 2026, EUR-Lex",
    url: "https://eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27/ces",
    pozn: "Primární zdroj všech citací (čl. 4, 5, 50, 99, příloha III).",
  },
  {
    nazev: "Nařízení (EU) 2026/1744 (Digital Omnibus), české znění, EUR-Lex",
    url: "https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32026R1744",
    pozn: "Finální změna čl. 4, nové zákazy v čl. 5, přechodné pravidlo čl. 111 odst. 4 a odklad přílohy III na 2. 12. 2027 a přílohy I na 2. 8. 2028.",
  },
  {
    nazev: "Evropská komise: pokyny k transparentnosti podle čl. 50 (Úřední věstník C/2026/6005, 12. 11. 2026)",
    url: "https://eur-lex.europa.eu/eli/C/2026/6005/oj",
    pozn: "Výklad označování syntetického obsahu, deep fakes, textů ve veřejném zájmu a informačních povinností.",
  },
  {
    nazev: "Kodex praxe k označování AI obsahu (červen 2026)",
    url: "https://digital-strategy.ec.europa.eu/en/policies/code-practice-ai-generated-content",
    pozn: "Dobrovolný kodex včetně jednotných EU ikon pro označování AI obsahu.",
  },
  {
    nazev: "Nařízení (EU) 2016/679 (GDPR) - české znění, EUR-Lex",
    url: "https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32016R0679",
    pozn: "Automatizovaná rozhodnutí (čl. 22), zpracování biometrických údajů.",
  },
  {
    nazev: "ČTÚ - rozcestník k umělé inteligenci",
    url: "https://ctu.gov.cz/umela-inteligence",
    pozn: "Podle vládního návrhu zákona (sněmovní tisk 387) má být ČTÚ hlavním dozorovým orgánem a jednotným kontaktním místem.",
  },
  {
    nazev: "MPO - umělá inteligence",
    url: "https://mpo.gov.cz/cz/podnikani/digitalni-ekonomika/umela-inteligence/",
    pozn: "Informace Ministerstva průmyslu a obchodu, které je gestorem AI Actu v ČR.",
  },
];

export default function MetodikaPage() {
  return (
    <main className="mx-auto max-w-3xl space-y-10 px-4 py-12">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Metodika a zdroje</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Právní stav ke dni <strong>{datumCz(PRAVNI_STAV_KE_DNI)}</strong> ·
          verze obsahu {VERZE_OBSAHU}
        </p>
      </header>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">Jak nástroj funguje</h2>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Vaše odpovědi porovnáme s databází povinností, zákazů a doporučení,
          kterou jsme sestavili z doslovného českého znění AI Actu a navazujících
          dokumentů EU. Každá položka v reportu nese přesný článek nařízení a
          odkaz na zdroj. Klasifikace probíhá výhradně ve vašem prohlížeči:
          odpovědi se ukládají pouze do jeho místního úložiště (smažete je
          tlačítkem „Začít znovu“) a na naše servery se neodesílají - nevidíme
          je. Technické údaje o návštěvě webu (např. IP adresa) může zpracovat
          poskytovatel hostingu Vercel kvůli bezpečnosti a provozu. Podrobnosti
          jsou v zásadách soukromí dostupných v patičce.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">Jak funguje katalog nástrojů</h2>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Katalogová cesta šetří čas: vyberete nástroje, které používáte
          (např. ChatGPT nebo Tidio), a označíte, k čemu je ve firmě skutečně
          používáte. Z potvrzeného <em>způsobu použití</em> - nikdy ze samotné
          značky produktu - průvodce navrhne odpovědi na stejné otázky, jaké
          klade ruční průchod, u každé vysvětlí důvod a před vytvořením
          reportu vám je celé zobrazí ke kontrole a úpravě. Vaše ruční změna
          má vždy přednost. Značka produktu sama o sobě žádnou povinnost
          nezakládá: tentýž nástroj lze užívat interně (minimální dopady) i
          způsobem, na který AI Act míří - rozhoduje účel, dotčené osoby a
          míra lidské kontroly. Seznam nástrojů je orientační, netvrdí nic o
          funkcích konkrétních produktů a lze doplnit vlastním názvem. Katalog
          verze {KATALOG_VERZE}, poslední revize {datumCz(KATALOG_REVIZE)}.
          Výběr nástrojů se stejně jako odpovědi nikam neodesílá.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">Klíčová data</h2>
        <ul className="space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <li>
            <strong>2. 2. 2025</strong> - zákazy škodlivých praktik (čl. 5) a AI
            gramotnost (čl. 4).
          </li>
          <li>
            <strong>2. 8. 2025</strong> - pravidla pro obecné AI modely (GPAI),
            správní struktura, sankční rámec.
          </li>
          <li>
            <strong>2. 8. 2026</strong> - transparentnost (čl. 50): chatboty,
            označování deep fakes a některých AI textů.
          </li>
          <li>
            <strong>2. 12. 2026</strong> - nové zákazy podle čl. 5 odst. 1 písm.
            ba) a bb) a konečný termín pro soulad starších systémů vytvářejících
            syntetický obsah se strojovým značením podle čl. 50 odst. 2.
          </li>
          <li>
            <strong>2. 12. 2027</strong> - pravidla pro vysoce rizikové systémy
            podle přílohy III (např. nábor, skóring a vzdělávání).
          </li>
          <li>
            <strong>2. 8. 2028</strong> - pravidla pro vysoce rizikové
            systémy vestavěné do výrobků (příloha I).
          </li>
        </ul>
        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          Nařízení (EU) 2026/1744 bylo vyhlášeno 24. 7. 2026 a vstoupilo v
          platnost 27. 7. 2026. Uvedené odklady proto nejsou návrh ani očekávaný
          termín, ale platné právo.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">Kdo na AI Act dohlíží v ČR</h2>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Český prováděcí zákon zatím neplatí. Vládní návrh (gestor Ministerstvo
          průmyslu a obchodu) je od 17. 12. 2026 v Poslanecké sněmovně jako
          sněmovní tisk 387 a čeká na první čtení. Počítá s Českým
          telekomunikačním úřadem (ČTÚ)
          jako hlavním dozorovým orgánem a jednotným kontaktním místem, s ČNB
          pro finanční sektor a s ÚOOÚ pro vysoce rizikové systémy podle čl. 74
          odst. 8 nařízení (mj. vymáhání práva, správa hranic a justice).
          Dokud zákon nenabude účinnosti, není v ČR dokončen vnitrostátní
          sankční mechanismus. Povinnosti, které se už použijí (např. čl. 4, 5
          a 50), ale platí přímo - správný postup je zavést je v klidu a včas,
          ne panikařit.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">Zdroje</h2>
        <ul className="space-y-3 text-sm">
          {ZDROJE.map((z) => (
            <li key={z.url}>
              <a
                href={z.url}
                target="_blank"
                rel="noreferrer"
                className="font-medium underline decoration-dotted hover:text-slate-600 dark:hover:text-slate-300"
              >
                {z.nazev}
              </a>
              <span className="block text-xs text-slate-500 dark:text-slate-400">{z.pozn}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">Co nástroj nedělá</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <li>
            Neposkytuje právní poradenství a nenahrazuje individuální posouzení
            - je to kvalifikovaný rozcestník.
          </li>
          <li>
            Nepokrývá do hloubky povinnosti poskytovatelů AI (vývojářů; čl.
            16–25, u obecných modelů čl. 51–55), dovozců a distributorů (čl.
            23–24) ani úplný režim provozovatelů vysoce rizikových systémů (čl.
            26) - tam doporučujeme konzultaci.
          </li>
          <li>
            Neposuzuje, zda konkrétní systém spadá pod výjimku z vysoce
            rizikových dle čl. 6 odst. 3 - výsledek je první orientace, ne
            klasifikace vašeho systému.
          </li>
          <li>
            Ze zakázaných praktik (čl. 5) se aktivně ptá jen na dvě u firem
            nejčastější (emoce na pracovišti, citlivá biometrická
            kategorizace). Nehodnotí nové zákazy účinné od 2. 12. 2026 týkající
            se intimního obsahu bez výslovného souhlasu zobrazené osoby a
            materiálů zachycujících sexuální zneužívání dětí. Úplný výčet
            zákazů najdete v nařízeních uvedených výše.
          </li>
          <li>
            Neodesílá vaše odpovědi na žádný server - nemá je tedy kdo číst;
            hosting zpracovává jen běžné technické údaje o návštěvě.
          </li>
        </ul>
      </section>

      <section className="space-y-1">
        <h2 className="text-lg font-bold">Historie změn</h2>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          1.1.2 (30. 12. 2026) - zákazy podle čl. 5 odst. 1 písm. ba) a bb)
          uvedeny jako platné od 2. 12. 2026, i v kartě k deep fakes; doplněno,
          že přechodná lhůta pro čl. 50 odst. 2 téhož dne uplynula; pokyny
          Komise k čl. 50 citovány podle Úředního věstníku (C/2026/6005); stav
          českého zákona (sněmovní tisk 387); upřesněna poznámka ke strojním
          zařízením a k biometrice; odkazy vedou na konsolidované znění
          nařízení; právní stav ověřen k 30. 12. 2026. Logika vyhodnocení
          beze změny.
        </p>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          1.1.1 (5. 9. 2026) - umístění oznámení AI původu podle pokynů Komise
          k čl. 50 (na začátku textu); právní stav znovu ověřen k 5. 9. 2026.
          Logika vyhodnocení beze změny.
        </p>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          1.1.0 (3. 8. 2026) - zapracováno účinné nařízení (EU) 2026/1744,
          finální pokyny Komise k čl. 50, nový právní stav a zásady soukromí;
          zpřesněna přístupnost stahování a metadata pro sdílení.
        </p>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          19. 7. 2026 - anglická edice se přestěhovala na vlastní doménu
          aiactwithoutpanic.eu (0.2.0 beta); staré adresy /en trvale
          přesměrovány. Česká verze i sdílené jádro beze změny.
        </p>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          1.0.2 (18. 7. 2026) - plnohodnotný tmavý režim podle systémového
          nastavení (dosud byla část webu ve tmavém režimu nečitelná),
          sjednocení české značky na „AI Act“ a vycentrování tří karet na
          úvodní stránce. Logika vyhodnocení, katalog i dokumenty beze změny.
        </p>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          1.0.1 (18. 7. 2026) - přesnější znění ruční volby role poskytovatele
          (nově výslovně kryje i první použití ve vlastní firmě, přeznačení a
          podstatnou změnu cizího systému); logika vyhodnocení beze změny.
          Současně drobné opravy anglické edice (0.1.1 beta): dopřeložený
          název „Custom chatbot“, anglický přístupný popis loga a mobilní
          přepínač jazyka na jednom řádku.
        </p>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          18. 7. 2026 - spuštěna anglická EU edice (0.1.0 beta, /en) na
          sdíleném vyhodnocovacím jádru 1.0.0; právní stav obou jazyků ověřen
          k 18. 7. 2026 (odklad stále čeká na vyhlášení v Úředním věstníku).
        </p>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          1.0.0 (18. 7. 2026) - stabilní verze po dokončeném produkčním QA
          (tři nezávislé kontroly obsahu, funkční i mobilní testy). Logika
          beze změny oproti 0.5.4.
        </p>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          0.5.4 (18. 7. 2026) - krok kontrolního seznamu k AI textům je nově
          podmíněný a zúžený na texty o věcech veřejného zájmu (dle finální
          QA).
        </p>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          0.5.3 (18. 7. 2026) - oficiální logo Unie MSP v hlavičce webu
          (odkaz na hlavní web Unie).
        </p>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          0.5.2 (18. 7. 2026) - šablony Word: kompatibilita s mobilními Google
          Dokumenty (panely a podpisové bloky už nejsou rozvrhové tabulky,
          datové tabulky mají pevné šířky), vyváženější stránkování záznamu o
          školení a oddílu deep fake, poznámka k mobilnímu zobrazení u
          stahování.
        </p>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          0.5.1 (18. 7. 2026) - srozumitelnější formulace pro čtenáře bez
          právního vzdělání (úvod webu, blok změn, poskytovatelská otázka,
          vysvětlení pojmů AI gramotnost, redakční odpovědnost a obecný model
          AI). Právní význam, logika ani citace se nemění.
        </p>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          0.5.0 (18. 7. 2026) - profesionální sjednocení Word šablon s
          vizuálním stylem nástroje: společná hlavička a patička s číslem
          strany, jednotná typografie a barvy, zvýrazněná pole [DOPLŇTE],
          registr nástrojů na šířku s definovanými sloupci, podpisové bloky.
          Obsah šablon beze změny významu.
        </p>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          0.4.2 (18. 7. 2026) - sjednocení textů poskytovatelského reportu s
          vlastním uvedením do provozu (karta, souhrn, nadpis i krok
          checklistu nově říkají „na trh nebo do provozu“).
        </p>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          0.4.1 (18. 7. 2026) - zpřesnění poskytovatelské větve katalogu
          (mapování 1.0.1): roli poskytovatele nově navrhuje i první uvedení
          vlastního vyvinutého systému do provozu ve vlastní firmě pod svým
          jménem - nejen prodej pod vlastní značkou. Odůvodnění záporné
          odpovědi vysvětluje, že se typicky týká vývoje a testování před
          prvním nasazením.
        </p>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          0.4.0 (18. 7. 2026) - katalog AI nástrojů: druhá cesta vyplnění
          (výběr nástrojů a způsobu použití → navržené odpovědi s důvody a
          povinnou kontrolou). Ruční průchod beze změny; obě cesty používají
          stejné vyhodnocení.
        </p>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          0.3.1 (18. 7. 2026) - krok „posouzení povinností poskytovatele“ má v
          kontrolním seznamu prioritu hned po zákazech, aby ho limit osmi kroků
          nemohl vytěsnit.
        </p>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          0.3.0 (18. 7. 2026) - souhrnný kontrolní seznam dalších kroků na
          konci reportu, volitelný název firmy v hlavičce tisku, odkaz na AI
          novinky Unie.
        </p>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          0.2.0 (17. 7. 2026) - zapracována nezávislá právní revize: přesnější
          rámování schváleného, dosud nevyhlášeného odkladu; zúžení biometrické
          otázky na emoce a kategorizaci; podmínky přílohy III a čl. 6 odst. 3 u
          náboru a skóringu; definice MSP u pokut; jasnější hranice pokrytí
          nástroje.
        </p>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          0.1.0 (17. 7. 2026) - první verze nástroje.
        </p>
      </section>
    </main>
  );
}
