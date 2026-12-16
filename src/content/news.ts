// © 2026 Riadh MNASRI. Journal des nouveautés des certifications IA, du plus récent au plus ancien.
import type { ProviderId } from "@/content/types";

export interface NewsItem {
  date: string;
  providerId: ProviderId;
  fr: string;
  en: string;
  href: string;
}

export const NEWS_UPDATED = "2026-12-16";

export const news: NewsItem[] = [
  {
    date: "2026-12-16",
    providerId: "azure",
    fr: "Azure AI Fundamentals s'obtient désormais avec l'examen AI-901 (programme du 15 avril 2026) : 40 à 45 % sur les concepts et capacités de l'IA, 55 à 60 % sur la mise en œuvre avec Microsoft Foundry. Notre parcours, encore aligné sur AI-900, affiche un avertissement en attendant sa refonte.",
    en: "Azure AI Fundamentals is now earned with exam AI-901 (outline of April 15, 2026): 40 to 45% on AI concepts and capabilities, 55 to 60% on implementation with Microsoft Foundry. Our track, still aligned with AI-900, shows a warning until it is rebuilt.",
    href: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-901",
  },
  {
    date: "2026-12-16",
    providerId: "anthropic",
    fr: "Côté produit, rien ne change le programme Claude Certified Associate en décembre : aucun nouveau modèle, mais Claude Duet est sorti de la preview (10 décembre) et Claude Design est intégré à Claude (14 décembre).",
    en: "On the product side, nothing changes the Claude Certified Associate outline in December: no new model, but Claude Duet left preview (December 10) and Claude Design is built into Claude (December 14).",
    href: "https://claude.com/changelog",
  },
  {
    date: "2026-12-14",
    providerId: "openai",
    fr: "OpenAI fusionne Chat et Work dans ChatGPT et partage le quota entre ChatGPT et Codex (Plus, Pro, Business). GPT-6.3 Astra est le nouveau modèle phare depuis le 11 décembre.",
    en: "OpenAI merges Chat and Work in ChatGPT and shares the allowance between ChatGPT and Codex (Plus, Pro, Business). GPT-6.3 Astra has been the new flagship model since December 11.",
    href: "https://learn.chatgpt.com/docs/changelog",
  },
  {
    date: "2026-12-07",
    providerId: "anthropic",
    fr: "Le guide officiel Claude Certified Associate (CCAO-F v1.1) s'applique depuis le 7 décembre 2026 : six domaines, 70 questions en 120 minutes. Notre parcours le suit.",
    en: "The official Claude Certified Associate guide (CCAO-F v1.1) applies since December 7, 2026: six domains, 70 questions in 120 minutes. Our track follows it.",
    href: "https://anthropic-partners.skilljar.com/page/partner-certifications",
  },
  {
    date: "2026-10-15",
    providerId: "aws",
    fr: "AWS Certified AI Practitioner : les versions italienne et allemande de l'examen sont retirées après le 15 octobre 2026. L'examen reste à 65 questions en 90 minutes pour 100 USD.",
    en: "AWS Certified AI Practitioner: the Italian and German versions of the exam are retired after October 15, 2026. The exam remains 65 questions in 90 minutes for 100 USD.",
    href: "https://aws.amazon.com/certification/certified-ai-practitioner/",
  },
];
