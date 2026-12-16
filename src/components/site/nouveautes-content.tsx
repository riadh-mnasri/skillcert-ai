"use client";

import { ExternalLink } from "lucide-react";
import { useLanguage } from "@/components/site/language-provider";
import { news, NEWS_UPDATED } from "@/content/news";
import { providers } from "@/content/providers";

export function NouveautesContent() {
  const { t, lang } = useLanguage();
  const fmt = (d: string) =>
    new Date(`${d}T12:00:00`).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", { day: "numeric", month: "long", year: "numeric" });

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="font-heading text-3xl font-semibold sm:text-4xl">{t("nouveautes", "title")}</h1>
      <p className="mt-4 text-pretty text-muted-foreground">{t("nouveautes", "intro")}</p>
      <p className="mt-3 text-sm text-muted-foreground">
        {t("nouveautes", "updated")} : {fmt(NEWS_UPDATED)}
      </p>

      <ol className="mt-10 space-y-5 border-l border-border pl-5">
        {news.map((item) => {
          const provider = providers[item.providerId];
          return (
            <li key={`${item.date}-${item.providerId}-${item.en.slice(0, 20)}`} className="relative">
              <span className="absolute -left-[26px] top-6 size-2.5 rounded-full bg-primary" aria-hidden />
              <article className="rounded-xl border border-border bg-card p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                    {provider?.shortName ?? item.providerId}
                  </span>
                  <time dateTime={item.date} className="text-xs text-muted-foreground">
                    {fmt(item.date)}
                  </time>
                </div>
                <p className="mt-3 text-sm leading-relaxed [overflow-wrap:anywhere]">{lang === "fr" ? item.fr : item.en}</p>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                >
                  {t("nouveautes", "source")}
                  <ExternalLink className="size-3.5" aria-hidden />
                </a>
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
