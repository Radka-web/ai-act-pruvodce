import type { Answers } from "@/lib/types";
import type { UseCaseId, Doplnky } from "@/lib/katalog";
import type { ToolCategory } from "@/content/katalog";

/**
 * ANGLICKÝ OVERLAY právních a obsahových textů podle stabilních ID.
 * Logika (predikáty, data, pořadí) žije výhradně v českých zdrojích;
 * tento soubor obsahuje POUZE texty. Úplnost hlídá test
 * lib/__tests__/lokalizace.test.ts - chybějící klíč = červený test.
 * Terminologie dle anglického znění nařízení (EU) 2024/1689:
 * provider, deployer, placing on the market, putting into service,
 * AI literacy, prohibited AI practices, high-risk AI system,
 * general-purpose AI model (GPAI model), deep fake.
 */

const EURLEX_AIACT_EN = "https://eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27/eng";
const EURLEX_OMNIBUS_EN =
  "https://eur-lex.europa.eu/eli/reg/2026/1744/oj?locale=en";
const EURLEX_GDPR_EN = "https://eur-lex.europa.eu/eli/reg/2016/679/oj?locale=en";

export interface PolozkaTextyEn {
  nazev: string;
  shrnuti: string;
  coUdelat: string[];
  pravniZaklad: string;
  zdrojUrl: string;
  poznamka?: string;
  mytusDuvod?: string;
}

const ODKLAD_POZNAMKA_EN =
  "Regulation (EU) 2026/1744 was published on 24 July 2026 and has applied since " +
  "27 July 2026. The Annex III high-risk rules apply from 2 December 2027; the Annex I " +
  "product-related rules apply from 2 August 2028.";

export const EN_POVINNOSTI: Record<string, PolozkaTextyEn> = {
  "zakaz-emoce-prace": {
    nazev: "Emotion recognition at the workplace is prohibited",
    shrnuti:
      "AI systems that infer the emotions of employees at the workplace (or of students in schools) " +
      "have been prohibited since 2 February 2025. The only exceptions are medical and safety reasons. " +
      "Breaching a prohibited AI practice carries the highest category of fines.",
    coUdelat: [
      "Stop using such a system as soon as possible, or verify that it really falls under the medical or safety exception.",
      "Seek professional advice - this is the most heavily fined part of the regulation (up to EUR 35 million / 7% of turnover; for SMEs the lower of the two applies).",
    ],
    pravniZaklad: "Article 5(1)(f) of Regulation (EU) 2024/1689",
    zdrojUrl: EURLEX_AIACT_EN,
  },
  "ai-gramotnost": {
    nazev: "AI literacy for the people who work with AI",
    shrnuti:
      "AI literacy means that people working with AI understand what it can do, what its risks are " +
      "and what your rules say. Businesses must take measures to support the development of AI " +
      "literacy among staff and other persons using AI on their behalf. Measures should fit the " +
      "person's role and the risks; the regulation does not require a guaranteed level for each " +
      "individual. This has applied since 2 February 2025.",
    coUdelat: [
      "Run a short internal training: what AI tools can and cannot do, what must not be entered into them (personal data, secrets), and how to verify outputs.",
      "Keep a simple record of the training (who, when, what) - you can generate one in this tool.",
      "Introduce new colleagues to your AI tools when they join.",
    ],
    pravniZaklad: "Article 4 of Regulation (EU) 2024/1689, as amended by Regulation (EU) 2026/1744",
    zdrojUrl: EURLEX_OMNIBUS_EN,
    mytusDuvod:
      "The AI literacy obligation (Article 4) targets the people who use AI on your behalf - employees and collaborators. " +
      "If you work entirely alone, there are no other people for whom you need to set company measures. Learning is still worthwhile; Article 4 applies as soon as someone works with AI on your behalf.",
  },
  "chatbot-transparentnost": {
    nazev: "Customers must be able to tell they are talking to AI",
    shrnuti:
      "Chatbots and voice assistants that interact with people must be designed so that people know " +
      "they are communicating with AI - unless that is obvious. Formally this is an obligation of the " +
      "system’s provider; in practice you choose and configure the tool, so make sure it happens.",
    coUdelat: [
      "Set the bot to introduce itself clearly as an AI assistant in its first message (we generate the text for you).",
      "The information must come no later than the first interaction, clearly and accessibly (Article 50(5)).",
      "When choosing a chatbot, prefer a supplier that handles this obligation out of the box.",
    ],
    pravniZaklad: "Article 50(1) and (5) of Regulation (EU) 2024/1689",
    zdrojUrl: EURLEX_AIACT_EN,
    poznamka:
      "If it is entirely obvious from the context that this is AI, the obligation does not apply - but a clear opening sentence costs nothing and keeps you covered.",
  },
  "oznaceni-ai-obsahu": {
    nazev: "Labelling AI texts - in narrower cases than people claim",
    shrnuti:
      "Mandatory labelling applies to AI texts published to inform the public on matters of public " +
      "interest. Even there an exception applies if the text has gone through real human editorial " +
      "review AND a specific person holds editorial responsibility - meaning they checked the text " +
      "and answer for its publication. Both conditions must hold at once. Ordinary marketing and " +
      "product copy is typically out of scope. For ordinary AI images or graphics (unless they are " +
      "a deep fake) the law requires no visible label - machine-readable marking is the tool " +
      "provider’s duty.",
    coUdelat: [
      "If you publish AI texts on matters of public interest (news, public information): either label them visibly, or ensure real human review plus editorial responsibility (a language check alone is not enough under the Commission's Article 50 guidelines, point 135).",
      "Place the label visibly at the start of the text (for example next to the headline or above the first paragraph) so that readers see it no later than their first exposure (Article 50(5)). The Commission guidelines on Article 50 (OJ C/2026/6005 of 12 November 2026, points 142 and 143) give the start of the text as an example and treat a mention only in the terms of use as insufficient, so do not rely on the end of the text or the website footer.",
      "For ordinary marketing the obligation typically does not apply; human review before publishing is still worth having for quality and accountability.",
      "Voluntarily labelling AI content is fair to your customers and builds trust; the EU offers uniform icons for it (code of practice, June 2026).",
    ],
    pravniZaklad: "Article 50(2) and the second subparagraph of Article 50(4) of Regulation (EU) 2024/1689",
    zdrojUrl: EURLEX_AIACT_EN,
  },
  "oznaceni-deepfake": {
    nazev: "Deep fakes must be visibly disclosed",
    shrnuti:
      "Image, audio or video content that looks like real people, places or events but is artificially " +
      "generated or manipulated must be disclosed as such from 2 August 2026. For clearly artistic or " +
      "satirical works an appropriate disclosure that does not spoil the work is enough.",
    coUdelat: [
      "Attach a visible notice to every such piece of content (we generate the text for you).",
      "Consider machine-readable marking / the EU icons under the code of practice for labelling AI content.",
      "For content showing real people, also check personality rights, data protection and copyright (a suitable legal basis - typically consent) and the purpose of use.",
      "Mind the prohibition: since 2 December 2026 it has been prohibited to use AI to create or manipulate realistic intimate content of an identifiable person without that person’s explicit consent, or child sexual abuse material (Article 5(1)(ba) and (bb)). Prohibitions under other laws remain unaffected. A label does not change the prohibition.",
    ],
    pravniZaklad: "First subparagraph of Article 50(4) of Regulation (EU) 2024/1689; related prohibition: Article 5(1)(ba) and (bb)",
    zdrojUrl: EURLEX_AIACT_EN,
  },
  "informovani-biometrie": {
    nazev: "You must inform people about emotion recognition or biometric categorisation",
    shrnuti:
      "If you operate an emotion recognition or biometric categorisation system - one that sorts " +
      "people into groups by biometric features (outside the prohibited cases) - you must inform " +
      "the people exposed to it and align the data processing with the GDPR. Ordinary biometric " +
      "identity verification (e.g. face unlock) is not covered by this information duty.",
    coUdelat: [
      "Prepare a clear notice for the people concerned (a sign, contract text or website notice) - no later than the first exposure to the system.",
      "Do a GDPR assessment: biometric data processed to uniquely identify a person is a special category of data - check your legal basis and a possible DPIA.",
      "CAUTION: biometric categorisation inferring race, political opinions, religion or sexual orientation is prohibited (Article 5(1)(g)).",
      "Consider whether the system’s benefit is worth the compliance cost - a simpler route often exists.",
      "Emotion recognition and biometric categorisation by sensitive attributes that are not prohibited are, as a rule, high-risk systems (Annex III, point 1(b) and (c); exception in Article 6(3)); those rules apply from 2 December 2027. The Article 5 prohibitions already apply.",
    ],
    pravniZaklad: "Article 50(3) of Regulation (EU) 2024/1689; related: Annex III, point 1(b) and (c)",
    zdrojUrl: EURLEX_AIACT_EN,
  },
  "hr-nabor-highrisk": {
    nazev: "AI in recruitment and people management - may be high-risk",
    shrnuti:
      "Recruitment, assessment and management of workers belong to the areas listed in Annex III. " +
      "Whether a specific system is actually a high-risk AI system depends on its intended purpose - " +
      "narrow procedural, preparatory or supporting tools may fall under the Article 6(3) exception " +
      "(which never applies where the system profiles people). The mere presence of AI in HR does not " +
      "trigger the classification; assess the concrete use.",
    coUdelat: [
      "We recommend that the final decision about a candidate or employee is always made by a human - for purely automated decisions with legal effects, the GDPR (Article 22) requires it already.",
      "Tell candidates that you use AI support in the process.",
      "Process candidate data in line with the GDPR (legal basis, deletion after the selection ends).",
      "If your system does end up high-risk, expect the deployer regime of Article 26: use per instructions, human oversight, input data checks, monitoring and incident reporting, keeping logs for at least six months, informing workers in advance.",
      "The rules apply from 2 December 2027. Use the extra time to verify the classification and prepare records, human oversight and an incident process.",
    ],
    pravniZaklad: "Annex III, point 4, and Article 6(3) of Regulation (EU) 2024/1689",
    zdrojUrl: EURLEX_AIACT_EN,
    poznamka: ODKLAD_POZNAMKA_EN,
    mytusDuvod:
      "The high-risk obligations for AI in HR do not apply to you - you do not use AI in recruitment or people assessment. " +
      "And even where it is used, the system’s concrete purpose decides (Article 6(3)); these rules apply from 2 December 2027.",
  },
  "scoring-highrisk": {
    nazev: "AI scoring of people - may be high-risk",
    shrnuti:
      "Annex III (point 5) notably covers assessing the creditworthiness of people or their credit " +
      "score (except systems used to detect financial fraud) and risk assessment and pricing in life " +
      "and health insurance. Other scoring may fall outside the high-risk class - the system’s " +
      "intended purpose and the Article 6(3) exception decide (never applicable when profiling " +
      "people). GDPR limits on automated decisions apply already today.",
    coUdelat: [
      "Ensure meaningful human review of every decision with legal or similarly significant effects (GDPR Article 22).",
      "Document what the AI scores on - so you can explain each decision.",
      "If your system does end up high-risk, expect the deployer regime of Article 26 (instructions, human oversight, input data checks, monitoring, logs for at least six months, informing the people concerned).",
      "In finance, follow the guidance of your national supervisor.",
    ],
    pravniZaklad: "Annex III, point 5, and Article 6(3) of Regulation (EU) 2024/1689",
    zdrojUrl: EURLEX_AIACT_EN,
    poznamka: ODKLAD_POZNAMKA_EN,
    mytusDuvod:
      "You do not run AI scoring of people, so the high-risk obligations around creditworthiness and risk assessment do not apply to you. " +
      "And even where scoring is used, the concrete purpose decides; these rules apply from 2 December 2027.",
  },
  "lidsky-dohled": {
    nazev: "Fully automated decisions: put a human in the loop",
    shrnuti:
      "When AI decides about people without human control, you already run into the GDPR: a person " +
      "has the right not to be subject to a purely automated decision with legal or similarly " +
      "significant effects. Meaningful human review is also the cheapest insurance against AI errors.",
    coUdelat: [
      "Identify which AI decisions really affect specific people and add human approval to them.",
      "Give customers a simple way to reach a human (e-mail, phone).",
      "Regularly check a sample of the automated decisions.",
    ],
    pravniZaklad: "Article 22 of Regulation (EU) 2016/679 (GDPR)",
    zdrojUrl: EURLEX_GDPR_EN,
  },
  "registr-nastroju": {
    nazev: "Keep a simple register of your AI tools",
    shrnuti:
      "One table: which AI tools you use, what for, with what data and who is responsible. It is not " +
      "a legal obligation, but it is the basis of any future check, the input for Article 4 training " +
      "- and it takes 20 minutes.",
    coUdelat: [
      "Download the register template from this tool and fill it in.",
      "Appoint one person to maintain the register (a quarterly update is enough).",
      "For each tool, note whether personal data and internal data may go into it.",
    ],
    pravniZaklad: "good practice building on Article 4 of Regulation (EU) 2024/1689",
    zdrojUrl: EURLEX_AIACT_EN,
  },
  "provider-rezim": {
    nazev: "Developing your own AI? You have your own set of obligations",
    shrnuti:
      "As a provider (you develop AI and place it on the market or put it into service under your own " +
      "name - including first use in your own business - or you have rebranded or substantially " +
      "modified someone else’s system), you are responsible among other things for systems that " +
      "interact with people disclosing their artificial nature by design, and for generative AI " +
      "outputs carrying machine-readable marking (from 2 August 2026). Depending on the product, " +
      "further obligations may apply.",
    coUdelat: [
      "CAUTION: this guide is NOT a complete assessment of provider obligations - it covers selected transparency duties only. Before placing an AI system on the market or putting it into service, a separate assessment under Articles 16–25 is needed; for a general-purpose AI model (GPAI model), before placing on the market, also under Articles 51–55.",
      "Verify your product’s classification: ordinary system × generative AI × general-purpose AI model (GPAI model) × high-risk (Annex III plus Article 6(3)).",
      "Introduce machine-readable marking of outputs (watermarking) - the EU code of practice on labelling AI content (June 2026) is the reference.",
      "If you are the provider of a synthetic-content system placed on the market before 2 August 2026: the transition period for Article 50(2) ended on 2 December 2026. If machine-readable marking is still missing and no Article 50(2) exception applies to you, add it without delay. For third-party tools, marking is their provider’s obligation.",
      "As a provider, get professional advice - we are happy to help.",
    ],
    pravniZaklad: "Article 50(1) and (2) of Regulation (EU) 2024/1689; context: Articles 16–25 and 51–55",
    zdrojUrl: EURLEX_AIACT_EN,
    poznamka:
      "Importers and distributors of AI systems have their own obligations too (Articles 23–24), and whoever rebrands or substantially modifies someone else’s system may become its provider (Article 25). The transition period to 2 December 2026 for older systems was set by Article 111(4), as amended by Regulation (EU) 2026/1744.",
  },
  "mytus-pokuty": {
    nazev: "“Ruinous fines are coming for you”",
    shrnuti: "A sales scare - the reality is calmer.",
    coUdelat: ["Calmly take the basic steps from this report - that is all."],
    pravniZaklad: "Article 99(4) and (6) of Regulation (EU) 2024/1689",
    zdrojUrl: EURLEX_AIACT_EN,
    mytusDuvod:
      "The fine ceilings are high (up to EUR 15 million / 3% of turnover for transparency), but for small and medium-sized enterprises the LOWER of the two values applies by law, and authorities must expressly consider SME interests (Article 99(1) and (6)). " +
      "Enforcement runs through national authorities, and several member states are still completing their national set-up. The obligations already in application apply directly regardless. The best prevention is a calm, timely response based on this report.",
  },
  "mytus-zakaz-ai": {
    nazev: "“The AI Act will ban you from using ChatGPT”",
    shrnuti: "It will not - ordinary AI use remains legal.",
    coUdelat: ["Keep using AI - just sensibly, with the few simple rules above."],
    pravniZaklad: "Article 5 of Regulation (EU) 2024/1689 (a contrario)",
    zdrojUrl: EURLEX_AIACT_EN,
    mytusDuvod:
      "The AI Act does not ban or restrict ordinary use of tools like ChatGPT or Copilot. Only specific harmful practices are prohibited (manipulation, social scoring, emotion recognition at work…), which a normal business does not do. For ordinary AI users only light transparency and AI literacy duties apply.",
  },
};

export const EN_POZNAMKY_SEKTOR: Record<string, string> = {
  finance:
    "Finance: AI credit scoring and life/health insurance belong to Annex III (high-risk depending on the system’s purpose; the rules apply from 2 December 2027) - follow your national financial supervisor’s guidance and prepare internal rules early.",
  zdravotnictvi:
    "Healthcare: AI that is part of a medical device falls under a stricter regime (Annex I - after the delay, from 8/2028) and CE certification. Ask suppliers for documentation; ordinary administrative AI only needs the basic rules in this report.",
  hr: "HR: recruitment and people management may be a high-risk area (Annex III, point 4; the system’s purpose decides under Article 6(3); the rules apply from 2 December 2027). Already today we recommend: a human makes the final decision and candidates know AI is involved.",
  eshop:
    "E-commerce: the most common obligations are the chatbot (it must disclose it is AI) and AI content. Recommender systems and personalisation are fine - the boundary is manipulative practices exploiting vulnerabilities (Article 5).",
  vyroba:
    "Manufacturing: AI in safety components of machinery is primarily the machine manufacturer’s issue. Since the amendment by Regulation (EU) 2026/1744, machinery sits in Annex I, Section B: for high-risk AI in machinery, essentially only Article 6(1), Article 60a and Articles 102 to 112 of the AI Act apply (Article 2(2)). The Commission is to add the requirements for it to the Machinery Regulation (EU) 2023/1230 so that they start to apply by 2 August 2028. Office and operational AI only needs the basic rules in this report.",
  sluzby:
    "Services and consulting: in practice you will mainly meet transparency for chatbots and published content (Article 50) and AI literacy for your team (Article 4). Telling clients where you use AI builds trust.",
  jine: "",
};

export const EN_POZNAMKA_SME =
  "About fines: the milder SME ceilings (the LOWER of the two values applies, Article 99(6)) follow the EU SME definition - fewer than 250 staff and turnover up to EUR 50 million or balance-sheet total up to EUR 43 million (partner and linked enterprises count too). Headcount alone does not confirm SME status; if you do meet the definition, authorities must also consider your economic viability (Article 99(1)).";

/** Checklist - texty kroků podle ID položky (pořadí a limity řídí logika). */
export const EN_CHECKLIST: Record<string, string[]> = {
  "zakaz-emoce-prace": [
    "Stop inferring employees’ emotions at the workplace, or document in writing the medical or safety reason for the exception.",
  ],
  "ai-gramotnost": [
    "Run an internal training on working with AI and keep a record of it (template available above).",
  ],
  "chatbot-transparentnost": [
    "Set your chatbot to introduce itself as AI in its very first message (ready-made text in the notices template).",
  ],
  "oznaceni-ai-obsahu": [
    "If you publish AI texts on matters of public interest, ensure real human editorial review with editorial responsibility, or label them visibly right at the start of the text.",
  ],
  "oznaceni-deepfake": [
    "Add a visible disclosure to every deep fake (ready-made text in the notices template).",
  ],
  "informovani-biometrie": [
    "Place the notice about emotion recognition or biometric categorisation where people see it before they are exposed to the system, and check GDPR compliance.",
  ],
  "hr-nabor-highrisk": [
    "Set up your recruitment process so that a human always makes the final decision, and tell candidates AI is involved.",
  ],
  "scoring-highrisk": [
    "Ensure meaningful human review of AI decisions with legal or similarly significant effects on people (GDPR Article 22).",
  ],
  "lidsky-dohled": [
    "Ensure meaningful human review of AI decisions with legal or similarly significant effects on people (GDPR Article 22).",
  ],
  "registr-nastroju": [
    "Fill in the register of the AI tools you use (template above) and decide who will maintain it.",
  ],
  "provider-rezim": [
    "Order a separate assessment of provider obligations (Articles 16–25, and 51–55 where relevant) before you continue placing the AI system on the market or putting it into service.",
  ],
};

/** Otázky ručního průvodce - texty podle ID. */
export const EN_OTAZKY: Record<keyof Answers | string, { text: string; proc: string }> = {
  pouzivaAI: {
    text: "Do you use, develop or sell artificial intelligence in your business? (ChatGPT, Copilot, AI in marketing, a website chatbot, your own AI product…)",
    proc: "If you do not work with AI at all, most of the AI Act does not concern you yet - and we will tell you so straight away.",
  },
  role: {
    text: "What is your role towards AI?",
    proc: "The AI Act distinguishes who develops and supplies an AI system (the provider) and who merely uses a finished tool (the deployer - a business using an AI system under its authority). The obligations differ fundamentally.",
  },
  zamestnanciPouzivajiAI: {
    text: "Does anyone else work with AI on the company’s behalf - employees, directors, external collaborators?",
    proc: "Since February 2025, businesses must take measures supporting AI literacy (Article 4) for everyone using AI on their behalf, including management and external collaborators.",
  },
  chatbotProZakazniky: {
    text: "Does a chatbot or voice assistant communicate with your customers?",
    proc: "Since 2 August 2026, people must be able to tell they are talking to AI, not to a person (Article 50).",
  },
  publikujeAIObsah: {
    text: "Do you publish content created by AI? (website or social media texts, images, video, audio)",
    proc: "Transparency rules have applied to published AI content since 2 August 2026; they differ by content type.",
  },
  deepfake: {
    text: "Do you create or edit content showing real people, places or events in a way that can look genuine? (a “deep fake”)",
    proc: "Deep fakes must be visibly disclosed from 2 August 2026 (Article 50(4)); the obligation now applies.",
  },
  biometrieNeboEmoce: {
    text: "Do you use AI for emotion recognition, or to sort people into groups by biometric features (face, voice…)?",
    proc: "This is where the AI Act is strictest - some practices are entirely prohibited, the rest have special rules. Ordinary biometric unlocking or identity verification does not belong here - we are not asking about that.",
  },
  emoceNaPracovisti: {
    text: "Do you use emotion recognition on employees at the workplace (or in a school)?",
    proc: "Emotion recognition at the workplace and in education has been prohibited since 2 February 2025 (Article 5), with narrow exceptions.",
  },
  aiPriNaboru: {
    text: "Does AI help you recruit or assess people? (CV screening, interview evaluation…)",
    proc: "Recruitment may belong to high-risk AI uses. It depends on the system's purpose. The strict rules apply from 2 December 2027; the basic principles are worth following today.",
  },
  aiScoringOsob: {
    text: "Does AI assess the creditworthiness or risk of specific people for you? (credit scoring, life and health insurance)",
    proc: "Credit scoring and life/health insurance may be high-risk AI uses. The rules apply from 2 December 2027, and national financial supervisors watch this area.",
  },
  aiRozhodujeBezCloveka: {
    text: "Does AI decide matters that affect specific people without human control? (complaints, customer pricing, access to a service…)",
    proc: "Fully automated decisions carry risks beyond the AI Act too (GDPR Article 22). We will recommend how to set up meaningful human review.",
  },
  sektor: {
    text: "What is your line of business?",
    proc: "Based on your sector we add who supervises AI in your area and what to watch for.",
  },
  velikost: {
    text: "How big is your business?",
    proc: "Small and medium-sized enterprises have a milder fine ceiling - and we adjust the report accordingly.",
  },
};

export const EN_VOLBY: Record<string, { label: string; popis?: string }> = {
  deployer: {
    label: "We only use finished tools",
    popis: "ChatGPT, Copilot, a ready-made chatbot, AI features in software…",
  },
  provider: {
    label: "We develop or put AI into service under our own name",
    popis:
      "Including selling it, first use in our own business, rebranding another system or substantially modifying it.",
  },
  both: { label: "Both" },
  finance: { label: "Finance and insurance" },
  zdravotnictvi: { label: "Healthcare" },
  hr: { label: "HR / recruitment agencies" },
  eshop: { label: "E-commerce and retail" },
  vyroba: { label: "Manufacturing and trades" },
  sluzby: { label: "Services and consulting" },
  jine: { label: "Other" },
  osvc: { label: "Sole trader without employees" },
  do10: { label: "Up to 10 people" },
  do50: { label: "Up to 50 people" },
  vice: { label: "More than 50 people" },
};

/** Zkrácená znění pro obrazovku kontroly. */
export const EN_ZKRACENE: Partial<Record<keyof Answers, string>> = {
  pouzivaAI: "Do you use, develop or sell AI?",
  role: "Your role towards AI",
  zamestnanciPouzivajiAI: "Do others work with AI on the company’s behalf?",
  chatbotProZakazniky: "Does AI communicate directly with customers?",
  publikujeAIObsah: "Do you publish AI-created content?",
  deepfake: "Do you create realistic deep fakes?",
  biometrieNeboEmoce: "Emotion recognition or biometric categorisation?",
  emoceNaPracovisti: "Employees’ emotions at the workplace?",
  aiPriNaboru: "AI in recruiting or assessing people?",
  aiScoringOsob: "AI scoring of people’s creditworthiness or risk?",
  aiRozhodujeBezCloveka: "Does AI decide without meaningful human review?",
  sektor: "Line of business",
  velikost: "Business size",
};

/** Katalog - kategorie a použití. */
/**
 * Anglické názvy a aliasy pro katalogové položky, které nejsou značkou
 * produktu. Značky (ChatGPT, Tidio…) se nepřekládají a klíč tu nemají.
 */
export const EN_NASTROJE: Record<string, { name: string; aliases?: string[] }> =
  {
    "vlastni-chatbot": {
      name: "Custom chatbot",
      aliases: ["website chatbot"],
    },
  };

export const EN_KATEGORIE: Record<ToolCategory, string> = {
  assistant: "Text and assistants",
  image: "Image and design",
  customer: "Customer communication",
  "audio-video": "Audio and video",
  dev: "Development",
};

export const EN_POUZITI: Record<UseCaseId, string> = {
  interni: "Internal drafting, research or brainstorming",
  "verejny-obsah": "Texts, images, audio or video intended for publication",
  "zakaznicka-komunikace": "Customer communication",
  nabor: "Recruitment or assessment of workers",
  skoring: "Creditworthiness, scoring or relevant insurance risk of specific people",
  "auto-rozhodovani": "Automated decisions with a significant impact on people",
  biometrie: "Biometrics or emotion recognition",
  "vyvoj-prodej": "Your own AI product or a substantially modified system",
};

export const EN_DOPLNKY: Record<keyof Doplnky, string> = {
  pracujiDalsi:
    "Does anyone else work with AI on the company’s behalf - employees, directors, external collaborators?",
  zakaznikPrimo:
    "Does the tool’s output reach the customer directly, without a person taking over immediately?",
  realistickaOsoba:
    "Does the published output show a real person, place or event in a way that can look genuine?",
  clovekSchvaluje:
    "Does a human who can genuinely change the outcome approve the final decision?",
  emoceNaPracovisti:
    "Is this emotion recognition of employees at the workplace (or in a school)?",
  uvadiVlastniSystem:
    "Do you place your own or a substantially modified AI system on the market or put it into service?",
};

export const EN_DOPLNKY_POPISKY: Partial<Record<keyof Doplnky, string>> = {
  uvadiVlastniSystem:
    "Answer Yes if you sell it or use it for the first time under your own name or brand, or if you have rebranded or substantially modified someone else’s system. First use of your own system may count as putting into service even if you never sell it.",
};
