import type { Polozka, Sektor } from "@/lib/types";

const EURLEX_AIACT =
  "https://eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27/ces";
const EURLEX_OMNIBUS =
  "https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32026R1744";
const EURLEX_GDPR =
  "https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32016R0679";

const ODKLAD_POZNAMKA =
  "Nařízení (EU) 2026/1744 bylo vyhlášeno 24. 7. 2026 a je účinné od 27. 7. 2026. " +
  "Pravidla pro vysoce rizikové systémy podle přílohy III se použijí od 2. 12. 2027; " +
  "pro systémy spojené s výrobky podle přílohy I od 2. 8. 2028.";

/**
 * Jediný zdroj právní pravdy nástroje. Každá položka je napsána PROTI doslovnému
 * znění v nařízení (EU) 2024/1689 ve znění nařízení (EU) 2026/1744. Při změně
 * práva aktualizovat i PRAVNI_STAV_KE_DNI.
 */
export const POLOZKY: Polozka[] = [
  {
    id: "zakaz-emoce-prace",
    nazev: "Rozpoznávání emocí na pracovišti je zakázané",
    shrnuti:
      "Systémy AI, které odvozují emoce zaměstnanců na pracovišti (nebo studentů ve školách), " +
      "jsou od 2. 2. 2025 zakázané. Výjimka platí jen pro lékařské nebo bezpečnostní důvody. " +
      "Za porušení zákazů hrozí nejvyšší kategorie pokut.",
    coUdelat: [
      "Používání takového systému co nejdříve ukončete nebo ověřte, zda opravdu spadá pod lékařskou/bezpečnostní výjimku.",
      "Poraďte se s odborníkem - jde o nejpřísněji postihovanou část nařízení (až 35 mil. € / 7 % obratu; pro MSP nižší z obou hodnot).",
    ],
    pravniZaklad: "čl. 5 odst. 1 písm. f) nařízení (EU) 2024/1689",
    zdrojUrl: EURLEX_AIACT,
    platiOd: "2025-02-02",
    typ: "zakaz",
    vztahujeSe: (a) => a.pouzivaAI && a.emoceNaPracovisti,
  },
  {
    id: "ai-gramotnost",
    nazev: "AI gramotnost lidí, kteří s AI pracují",
    shrnuti:
      "AI gramotnost znamená, že lidé pracující s AI rozumí jejím možnostem, rizikům a vašim " +
      "pravidlům. Firmy musí přijmout opatření na podporu zlepšování AI gramotnosti zaměstnanců " +
      "i dalších lidí, kteří AI používají jejich jménem. Rozsah má odpovídat konkrétní roli a rizikům; " +
      "nařízení nevyžaduje zaručit každému jednotlivci určitou úroveň. Platí už od 2. 2. 2025.",
    coUdelat: [
      "Uspořádejte krátké interní školení: co AI nástroje umí a neumí, co do nich nevkládat (osobní údaje, tajemství), jak ověřovat výstupy.",
      "Pořiďte si o školení jednoduchý záznam (kdo, kdy, co) - vygenerujete ho v tomto nástroji.",
      "Nové kolegy s AI nástroji seznamte při nástupu.",
    ],
    pravniZaklad: "čl. 4 nařízení (EU) 2024/1689 ve znění nařízení (EU) 2026/1744",
    zdrojUrl: EURLEX_OMNIBUS,
    platiOd: "2025-02-02",
    typ: "povinnost",
    vztahujeSe: (a) => a.pouzivaAI && a.zamestnanciPouzivajiAI,
    mytus: {
      kdyz: (a) => a.pouzivaAI && !a.zamestnanciPouzivajiAI,
      duvod:
        "Povinnost AI gramotnosti (čl. 4) cílí na lidi, kteří AI používají vaším jménem - zaměstnance a spolupracovníky. " +
        "Pokud pracujete úplně sami, není komu nastavovat firemní opatření vůči dalším lidem. Vzdělávat se ale vyplatí; jakmile někoho přiberete, článek 4 se uplatní.",
    },
  },
  {
    id: "chatbot-transparentnost",
    nazev: "Zákazník musí poznat, že mluví s AI",
    shrnuti:
      "Chatboty a hlasoví asistenti komunikující s lidmi musí být navrženi tak, aby dotčení lidé " +
      "věděli, že komunikují s AI - ledaže je to zjevné. Formálně je to povinnost výrobce (poskytovatele) " +
      "systému; v praxi ale nástroj vybíráte a nastavujete vy, takže si to pohlídejte.",
    coUdelat: [
      "Nastavte, aby se bot hned v první zprávě jasně představil jako AI asistent (text vám vygenerujeme).",
      "Informace musí zaznít nejpozději při první interakci, jasně a přístupně (čl. 50 odst. 5).",
      "Při výběru chatbota preferujte dodavatele, který tuto povinnost plní „od výroby“.",
    ],
    pravniZaklad: "čl. 50 odst. 1 a 5 nařízení (EU) 2024/1689",
    zdrojUrl: EURLEX_AIACT,
    platiOd: "2026-08-02",
    typ: "povinnost",
    poznamka:
      "Pokud je z kontextu naprosto zjevné, že jde o AI, povinnost odpadá - jasná úvodní věta ale nic nestojí a kryje vás.",
    vztahujeSe: (a) => a.pouzivaAI && a.chatbotProZakazniky,
  },
  {
    id: "oznaceni-ai-obsahu",
    nazev: "Označování AI textů - jen v užších případech, než se tvrdí",
    shrnuti:
      "Povinné označení se týká AI textů zveřejněných proto, aby informovaly veřejnost o záležitostech " +
      "veřejného zájmu. Výjimka platí, jen pokud text prošel skutečnou věcnou (redakční) kontrolou člověkem " +
      "A zároveň za něj konkrétní osoba nese redakční odpovědnost - tedy text věcně zkontrolovala " +
      "a odpovídá za jeho zveřejnění. Obě podmínky musí platit současně. Běžný marketing " +
      "a produktové texty pod tuto povinnost typicky nespadají. U běžných AI obrázků či grafiky (pokud nejde " +
      "o deep fake) viditelné označení zákon nevyžaduje - strojové značení výstupů je povinností výrobce nástroje.",
    coUdelat: [
      "Publikujete-li AI texty o věcech veřejného zájmu (zpravodajství, osvěta): buď je viditelně označte, nebo zajistěte věcnou lidskou kontrolu + redakční odpovědnost (pouhá jazyková korektura podle pokynů Komise k čl. 50, bod 135, nestačí).",
      "Označení umístěte viditelně na začátek textu (např. k nadpisu nebo nad první odstavec), aby ho čtenář viděl nejpozději při prvním zobrazení (čl. 50 odst. 5). Pokyny Komise k čl. 50 (Úř. věst. C/2026/6005 z 12. 11. 2026, body 142 a 143) uvádějí začátek textu jako příklad a zmínku jen v podmínkách užití označují za nedostatečnou; na konec textu nebo patičku webu proto nespoléhejte.",
      "U běžného marketingu se povinnost typicky neuplatní; lidská kontrola před zveřejněním se přesto vyplatí kvůli kvalitě i odpovědnosti za obsah.",
      "Dobrovolné označování AI obsahu je slušnost k zákazníkům a buduje důvěru; EU k němu nabízí jednotné ikony (kodex z června 2026).",
    ],
    pravniZaklad: "čl. 50 odst. 2 a odst. 4 druhý pododstavec nařízení (EU) 2024/1689",
    zdrojUrl: EURLEX_AIACT,
    platiOd: "2026-08-02",
    typ: "povinnost",
    vztahujeSe: (a) => a.pouzivaAI && a.publikujeAIObsah,
  },
  {
    id: "oznaceni-deepfake",
    nazev: "Deep fakes musíte viditelně označit",
    shrnuti:
      "Obrazový, zvukový nebo video obsah, který vypadá jako skutečné osoby, místa či události, " +
      "ale je uměle vytvořený či zmanipulovaný, musíte od 2. 8. 2026 zveřejnit s informací, že jde o umělý obsah. " +
      "U zjevně uměleckých či satirických děl stačí přiměřené zveřejnění, které nebrání zážitku z díla.",
    coUdelat: [
      "Ke každému takovému obsahu připojte viditelnou informaci (text vám vygenerujeme).",
      "Zvažte i strojové značení / EU ikony podle kodexu k označování AI obsahu.",
      "U obsahu se skutečnými osobami prověřte osobnostní práva, GDPR i autorská práva (vhodný právní titul - typicky souhlas) a účel použití.",
      "POZOR na zákaz: od 2. 12. 2026 je zakázané používat AI k vytvoření nebo úpravě realistického intimního obsahu identifikovatelné osoby bez jejího výslovného souhlasu a materiálu zachycujícího sexuální zneužívání dětí (čl. 5 odst. 1 písm. ba) a bb)). Zákazy podle jiných předpisů tím nejsou dotčeny. Označení na zákazu nic nemění.",
    ],
    pravniZaklad: "čl. 50 odst. 4 první pododstavec nařízení (EU) 2024/1689; související zákaz: čl. 5 odst. 1 písm. ba) a bb)",
    zdrojUrl: EURLEX_AIACT,
    platiOd: "2026-08-02",
    typ: "povinnost",
    vztahujeSe: (a) => a.pouzivaAI && a.deepfake,
  },
  {
    id: "informovani-biometrie",
    nazev: "O rozpoznávání emocí či biometrické kategorizaci musíte informovat",
    shrnuti:
      "Pokud provozujete systém rozpoznávání emocí nebo biometrické kategorizace - tedy zařazování " +
      "osob do skupin podle biometrických znaků (mimo zakázané případy) - musíte o jeho provozu " +
      "informovat osoby, které jsou mu vystaveny, a zpracování údajů sladit s GDPR. Běžného " +
      "biometrického ověření totožnosti (např. odemykání obličejem) se tato informační povinnost netýká.",
    coUdelat: [
      "Připravte srozumitelnou informaci pro dotčené osoby (cedule, text ve smlouvě či na webu) - nejpozději při první expozici systému.",
      "Proveďte GDPR posouzení: biometrické údaje zpracovávané za účelem jedinečné identifikace osoby jsou zvláštní kategorií údajů - prověřte právní titul a případnou DPIA.",
      "POZOR: biometrická kategorizace odvozující rasu, politické názory, náboženství či sexuální orientaci je zakázaná (čl. 5 odst. 1 písm. g)).",
      "Zvažte, zda přínos systému stojí za compliance náklady - často existuje jednodušší cesta.",
      "Nezakázané systémy rozpoznávání emocí a biometrické kategorizace podle citlivých znaků zpravidla patří mezi vysoce rizikové (příloha III bod 1 písm. b) a c), výjimka čl. 6 odst. 3); tato pravidla se použijí od 2. 12. 2027. Zákazy podle čl. 5 platí už teď.",
    ],
    pravniZaklad: "čl. 50 odst. 3 nařízení (EU) 2024/1689; související: příloha III bod 1 písm. b) a c)",
    zdrojUrl: EURLEX_AIACT,
    platiOd: "2026-08-02",
    typ: "povinnost",
    vztahujeSe: (a) => a.pouzivaAI && a.biometrieNeboEmoce && !a.emoceNaPracovisti,
  },
  {
    id: "hr-nabor-highrisk",
    nazev: "AI v náboru a řízení lidí - může být vysoce riziková",
    shrnuti:
      "Nábor, hodnocení a řízení pracovníků patří mezi oblasti přílohy III. Zda je konkrétní systém " +
      "skutečně „vysoce rizikový“, závisí na jeho zamýšleném účelu - úzce procesní, přípravné či pomocné " +
      "nástroje mohou spadat pod výjimku čl. 6 odst. 3 (ta ale nikdy neplatí, pokud systém profiluje osoby). " +
      "Samotná přítomnost AI v HR tedy klasifikaci nezakládá; posuďte konkrétní použití.",
    coUdelat: [
      "Doporučujeme, aby finální rozhodnutí o uchazeči či zaměstnanci dělal člověk - u čistě automatizovaných rozhodnutí s právními účinky to už dnes vyžaduje GDPR (čl. 22).",
      "Informujte uchazeče, že v procesu používáte AI podporu.",
      "Údaje uchazečů zpracovávejte podle GDPR (právní titul, výmaz po skončení výběru).",
      "Pokud váš systém pod vysoce rizikové spadne, čeká vás režim provozovatele dle čl. 26: používání podle návodu, lidský dohled, kontrola vstupních dat, monitoring a hlášení incidentů, uchování logů min. 6 měsíců, informování zaměstnanců předem.",
      "Pravidla se použijí od 2. 12. 2027. Využijte odklad k ověření klasifikace systému a přípravě evidence, lidského dohledu a procesu pro incidenty.",
    ],
    pravniZaklad: "příloha III bod 4 a čl. 6 odst. 3 nařízení (EU) 2024/1689",
    zdrojUrl: EURLEX_AIACT,
    platiOd: "2026-08-02",
    odlozenoNa: "2027-12-02",
    typ: "povinnost",
    poznamka: ODKLAD_POZNAMKA,
    vztahujeSe: (a) => a.pouzivaAI && a.aiPriNaboru,
    mytus: {
      kdyz: (a) => a.pouzivaAI && !a.aiPriNaboru,
      duvod:
        "„Vysoce rizikové“ povinnosti u AI v HR se vás netýkají - AI při náboru a hodnocení lidí nepoužíváte. " +
        "A i tam, kde se používá, rozhoduje konkrétní účel systému (čl. 6 odst. 3); tato pravidla se použijí od 2. 12. 2027.",
    },
  },
  {
    id: "scoring-highrisk",
    nazev: "AI skóring osob - může být vysoce rizikový",
    shrnuti:
      "Do přílohy III (bod 5) patří zejména hodnocení úvěruschopnosti a úvěrové bodování osob " +
      "(s výjimkou systémů na odhalování finančních podvodů) a posuzování rizik a cen u životního " +
      "a zdravotního pojištění. Jiné skórování pod vysoce rizikové spadat nemusí - rozhoduje zamýšlený " +
      "účel systému a výjimka čl. 6 odst. 3 (neplatí při profilování osob). Už dnes ale platí GDPR limity " +
      "pro automatizovaná rozhodnutí.",
    coUdelat: [
      "Zajistěte možnost lidského přezkumu každého rozhodnutí s právním či obdobným dopadem (GDPR čl. 22).",
      "Dokumentujte, na základě čeho AI skóruje - ať umíte rozhodnutí vysvětlit.",
      "Pokud váš systém pod vysoce rizikové spadne, počítejte s režimem provozovatele dle čl. 26 (návod, lidský dohled, kontrola vstupních dat, monitoring, logy min. 6 měsíců, informování dotčených).",
      "Ve financích sledujte metodiku ČNB, která má na AI v sektoru podle návrhu českého zákona dohlížet.",
    ],
    pravniZaklad: "příloha III bod 5 a čl. 6 odst. 3 nařízení (EU) 2024/1689",
    zdrojUrl: EURLEX_AIACT,
    platiOd: "2026-08-02",
    odlozenoNa: "2027-12-02",
    typ: "povinnost",
    poznamka: ODKLAD_POZNAMKA,
    vztahujeSe: (a) => a.pouzivaAI && a.aiScoringOsob,
    mytus: {
      kdyz: (a) => a.pouzivaAI && !a.aiScoringOsob,
      duvod:
        "AI skóring osob neprovozujete, takže „vysoce rizikové“ povinnosti kolem hodnocení bonity a rizikovosti lidí se vás netýkají. " +
        "A i tam, kde se skóring používá, rozhoduje konkrétní účel systému; tato pravidla se použijí od 2. 12. 2027.",
    },
  },
  {
    id: "lidsky-dohled",
    nazev: "Plně automatizovaná rozhodnutí: dejte do smyčky člověka",
    shrnuti:
      "Když AI rozhoduje o lidech bez lidské kontroly, narážíte už dnes na GDPR: člověk má právo " +
      "nebýt předmětem čistě automatizovaného rozhodnutí s právními či obdobně významnými účinky. " +
      "Lidský dohled je navíc nejlevnější pojistka proti chybám AI.",
    coUdelat: [
      "Určete, která AI rozhodnutí mají reálný dopad na konkrétní lidi, a přidejte k nim lidské schválení.",
      "Dejte zákazníkům jednoduchou cestu, jak se ozvat člověku (e-mail, telefon).",
      "Pravidelně kontrolujte vzorek automatických rozhodnutí.",
    ],
    pravniZaklad: "čl. 22 nařízení (EU) 2016/679 (GDPR)",
    zdrojUrl: EURLEX_GDPR,
    platiOd: "2018-05-25",
    typ: "doporuceni",
    vztahujeSe: (a) => a.pouzivaAI && a.aiRozhodujeBezCloveka,
  },
  {
    id: "registr-nastroju",
    nazev: "Veďte si jednoduchý registr AI nástrojů",
    shrnuti:
      "Jedna tabulka: jaké AI nástroje používáte, k čemu, s jakými daty a kdo za ně odpovídá. " +
      "Není to zákonná povinnost, ale základ každé budoucí kontroly, podklad pro školení podle čl. 4 " +
      "- a uděláte ji za 20 minut.",
    coUdelat: [
      "Stáhněte si šablonu registru z tohoto nástroje a vyplňte ji.",
      "Určete jednoho člověka, který registr udržuje (stačí aktualizace jednou za kvartál).",
      "U každého nástroje si poznamenejte, zda do něj smí osobní údaje a interní data.",
    ],
    pravniZaklad: "dobrá praxe navazující na čl. 4 nařízení (EU) 2024/1689",
    zdrojUrl: EURLEX_AIACT,
    platiOd: "2025-02-02",
    typ: "doporuceni",
    vztahujeSe: (a) => a.pouzivaAI,
  },
  {
    id: "provider-rezim",
    nazev: "Vyvíjíte vlastní AI? Máte vlastní sadu povinností",
    shrnuti:
      "Jako poskytovatel (vyvíjíte AI a uvádíte ji na trh či do provozu pod svým jménem - včetně " +
      "prvního použití ve vlastní firmě - nebo jste cizí systém přeznačili či podstatně změnili) " +
      "odpovídáte mj. za to, aby systémy komunikující s lidmi svou „umělost“ prozrazovaly už designem " +
      "a aby výstupy generativní AI nesly strojově čitelné označení (od 2. 8. 2026). Podle typu " +
      "produktu mohou přibýt další povinnosti.",
    coUdelat: [
      "POZOR: tento průvodce NENÍ úplným posouzením povinností poskytovatele - pokrývá jen vybrané transparentnostní povinnosti. Před uvedením AI systému na trh nebo do provozu je nutné samostatné posouzení podle čl. 16–25; u obecného modelu AI (GPAI) před uvedením na trh také podle čl. 51–55.",
      "Ověřte klasifikaci svého produktu: běžný systém × generativní AI × obecný model AI (GPAI) × vysoce rizikový (příloha III + čl. 6 odst. 3).",
      "Zaveďte strojové značení výstupů (watermarking) - vodítkem je kodex EU k označování AI obsahu z června 2026.",
      "Jste-li poskytovatelem systému, který vytváří syntetický obsah a byl uveden na trh před 2. 8. 2026: přechodná lhůta pro soulad s čl. 50 odst. 2 uplynula 2. 12. 2026. Pokud strojové značení chybí a nevztahuje se na vás výjimka z čl. 50 odst. 2, doplňte ho bez odkladu. U cizích nástrojů je značení povinností jejich poskytovatele.",
      "Jako poskytovatel si dopřejte odbornou konzultaci - rádi pomůžeme.",
    ],
    poznamka:
      "Zvláštní povinnosti mají i dovozci a distributoři AI systémů (čl. 23–24) a subjekt, který cizí systém přeznačí nebo podstatně změní, se může stát poskytovatelem (čl. 25). Přechodnou lhůtu do 2. 12. 2026 pro starší systémy stanovil čl. 111 odst. 4 ve znění nařízení (EU) 2026/1744.",
    pravniZaklad: "čl. 50 odst. 1 a 2 nařízení (EU) 2024/1689; kontext čl. 16–25 a 51–55",
    zdrojUrl: EURLEX_AIACT,
    platiOd: "2026-08-02",
    typ: "doporuceni",
    vztahujeSe: (a) => a.pouzivaAI && a.role !== "deployer",
  },
  {
    id: "mytus-pokuty",
    nazev: "„Hrozí vám likvidační pokuta“",
    shrnuti: "Prodejní strašák - realita je klidnější.",
    coUdelat: ["Zaveďte v klidu základní kroky z tohoto reportu - to je celé."],
    pravniZaklad: "čl. 99 odst. 4 a 6 nařízení (EU) 2024/1689",
    zdrojUrl: EURLEX_AIACT,
    platiOd: "2025-08-02",
    typ: "doporuceni",
    vztahujeSe: () => false,
    mytus: {
      kdyz: (a) => a.pouzivaAI,
      duvod:
        "Stropy pokut jsou vysoké (u transparentnosti až 15 mil. € / 3 % obratu), ale pro malé a střední podniky se ze zákona použije NIŽŠÍ z obou hodnot a orgány mají výslovně zohledňovat zájmy MSP (čl. 99 odst. 1 a 6). " +
        "Navíc český zákon, který určí, kdo a jak bude pokuty v ČR ukládat, je zatím jen návrh (od 17. 12. 2026 v Poslanecké sněmovně jako sněmovní tisk 387) - počítá s dozorem ČTÚ a umožňuje úřadu u méně závažných porušení nejdřív upozornit a dát lhůtu k nápravě. Povinnosti, které se už použijí, ale platí přímo i bez něj. Nejlepší prevencí je klidný a včasný postup podle tohoto reportu.",
    },
  },
  {
    id: "mytus-zakaz-ai",
    nazev: "„AI Act vám zakáže používat ChatGPT“",
    shrnuti: "Nezakáže - běžné používání AI zůstává legální.",
    coUdelat: ["Používejte AI dál - jen s rozumem a s pár jednoduchými pravidly výše."],
    pravniZaklad: "čl. 5 nařízení (EU) 2024/1689 (a contrario)",
    zdrojUrl: EURLEX_AIACT,
    platiOd: "2025-02-02",
    typ: "doporuceni",
    vztahujeSe: () => false,
    mytus: {
      kdyz: (a) => a.pouzivaAI,
      duvod:
        "AI Act běžné používání nástrojů typu ChatGPT či Copilot nezakazuje ani neomezuje. Zakázané jsou jen konkrétní škodlivé praktiky (manipulace, social scoring, odvozování emocí na pracovišti…), které normální firma nedělá. Pro běžné uživatele AI platí jen lehké povinnosti transparentnosti a gramotnosti.",
    },
  },
];

export const POZNAMKY_SEKTOR: Record<Sektor, string> = {
  finance:
    "Finance: na AI ve finančním sektoru má podle návrhu českého zákona dohlížet Česká národní banka (ČNB). Hodnocení úvěruschopnosti a životní/zdravotní pojištění patří do přílohy III (vysoce rizikové dle účelu systému; pravidla se použijí od 2. 12. 2027) - sledujte metodiku ČNB a interní pravidla si připravte dřív.",
  zdravotnictvi:
    "Zdravotnictví: AI, která je součástí zdravotnického prostředku, spadá pod přísnější režim (příloha I - po odkladu od 8/2028) a certifikaci CE. Od dodavatelů žádejte dokumentaci; běžná administrativní AI má jen základní pravidla z tohoto reportu.",
  hr: "Personalistika: nábor a řízení lidí může být vysoce riziková oblast (příloha III bod 4; rozhoduje účel systému dle čl. 6 odst. 3; pravidla se použijí od 2. 12. 2027). Doporučujeme už dnes: finální rozhodnutí dělá člověk a uchazeči vědí, že v procesu figuruje AI.",
  eshop:
    "E-shop: nejčastější povinnosti jsou chatbot (musí se hlásit jako AI) a AI obsah. Doporučovací systémy a personalizace jsou v pořádku - hranicí jsou manipulativní praktiky zneužívající zranitelnosti (čl. 5).",
  vyroba:
    "Výroba: AI v bezpečnostních komponentách strojů řeší primárně výrobce stroje. Strojní zařízení jsou po novele (EU) 2026/1744 v příloze I oddílu B: na vysoce rizikovou AI v nich se z AI Actu použije v zásadě jen čl. 6 odst. 1, čl. 60a a čl. 102 až 112 (čl. 2 odst. 2). Požadavky na ni má Komise doplnit do nařízení o strojních zařízeních (EU) 2023/1230 tak, aby se začaly uplatňovat do 2. 8. 2028. Kancelářská a provozní AI má jen základní pravidla z tohoto reportu.",
  sluzby:
    "Služby a poradenství: prakticky vás potká hlavně transparentnost u chatbotů a publikovaného obsahu (čl. 50) a AI gramotnost týmu (čl. 4). Klientům se vyplatí říkat, kde AI používáte - buduje to důvěru.",
  jine: "",
};

export const POZNAMKA_SME =
  "K pokutám: mírnější stropy pro malé a střední podniky (použije se NIŽŠÍ z obou hodnot, čl. 99 odst. 6) se odvíjejí od unijní definice MSP - méně než 250 pracovníků a zároveň obrat do 50 mil. € nebo bilanční suma do 43 mil. € (posuzují se i partnerské a propojené podniky). Počet lidí sám o sobě status MSP nepotvrzuje; pokud definici splňujete, orgány mají navíc zohledňovat vaši ekonomickou životaschopnost (čl. 99 odst. 1).";
