import type { UseCaseId } from "@/lib/katalog";

/** Verze a datum poslední revize katalogu (nezávislé na právním stavu). */
export const KATALOG_VERZE = "1.0.1";
export const KATALOG_REVIZE = "2026-07-18";

export type ToolCategory =
  | "assistant"
  | "image"
  | "customer"
  | "audio-video"
  | "dev";

export interface ToolCatalogEntry {
  id: string;
  name: string;
  category: ToolCategory;
  aliases?: string[];
  /** Jen zkratka v UI (předvyplní zaškrtnutí použití). NIKDY přímo nenastavuje odpovědi. */
  suggestedUseCases: UseCaseId[];
  reviewedAt: string;
}

export const KATEGORIE_NAZVY: Record<ToolCategory, string> = {
  assistant: "Text a asistenti",
  image: "Obraz a design",
  customer: "Zákaznická komunikace",
  "audio-video": "Audio a video",
  dev: "Vývoj",
};

const R = KATALOG_REVIZE;

/** Orientační seznam - jen názvy a kategorie, žádná tvrzení o funkcích produktů. */
export const NASTROJE: ToolCatalogEntry[] = [
  { id: "chatgpt", name: "ChatGPT", category: "assistant", aliases: ["gpt", "openai"], suggestedUseCases: ["interni"], reviewedAt: R },
  { id: "ms-copilot", name: "Microsoft Copilot", category: "assistant", aliases: ["bing", "office", "m365"], suggestedUseCases: ["interni"], reviewedAt: R },
  { id: "gemini", name: "Google Gemini", category: "assistant", aliases: ["bard"], suggestedUseCases: ["interni"], reviewedAt: R },
  { id: "claude", name: "Claude", category: "assistant", aliases: ["anthropic"], suggestedUseCases: ["interni"], reviewedAt: R },
  { id: "perplexity", name: "Perplexity", category: "assistant", suggestedUseCases: ["interni"], reviewedAt: R },
  { id: "midjourney", name: "Midjourney", category: "image", suggestedUseCases: ["verejny-obsah"], reviewedAt: R },
  { id: "dalle", name: "OpenAI Images / DALL·E", category: "image", aliases: ["dall-e", "dalle", "sora"], suggestedUseCases: ["verejny-obsah"], reviewedAt: R },
  { id: "firefly", name: "Adobe Firefly", category: "image", aliases: ["photoshop"], suggestedUseCases: ["verejny-obsah"], reviewedAt: R },
  { id: "canva", name: "Canva Magic Studio", category: "image", aliases: ["canva"], suggestedUseCases: ["verejny-obsah"], reviewedAt: R },
  { id: "tidio", name: "Tidio", category: "customer", suggestedUseCases: ["zakaznicka-komunikace"], reviewedAt: R },
  { id: "intercom-fin", name: "Intercom Fin", category: "customer", aliases: ["intercom"], suggestedUseCases: ["zakaznicka-komunikace"], reviewedAt: R },
  { id: "zendesk-ai", name: "Zendesk AI", category: "customer", aliases: ["zendesk"], suggestedUseCases: ["zakaznicka-komunikace"], reviewedAt: R },
  { id: "vlastni-chatbot", name: "Vlastní chatbot", category: "customer", aliases: ["chatbot na webu"], suggestedUseCases: ["zakaznicka-komunikace"], reviewedAt: R },
  { id: "synthesia", name: "Synthesia", category: "audio-video", suggestedUseCases: ["verejny-obsah"], reviewedAt: R },
  { id: "elevenlabs", name: "ElevenLabs", category: "audio-video", aliases: ["eleven labs", "tts"], suggestedUseCases: ["verejny-obsah"], reviewedAt: R },
  { id: "github-copilot", name: "GitHub Copilot", category: "dev", aliases: ["copilot"], suggestedUseCases: ["interni"], reviewedAt: R },
];
