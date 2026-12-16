import type { Metadata } from "next";
import { NouveautesContent } from "@/components/site/nouveautes-content";

export const metadata: Metadata = {
  title: "Nouveautés",
  description: "Les changements récents des certifications IA (Anthropic, OpenAI, AWS, Google Cloud, Microsoft Azure), datés et sourcés.",
};

export default function NouveautesPage() {
  return <NouveautesContent />;
}
