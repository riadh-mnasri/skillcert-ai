"use client";

import Link from "next/link";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { toggleModuleRead } from "@/lib/progress";
import { useCertProgress } from "@/lib/use-progress";
import { useLanguage } from "@/components/site/language-provider";
import { Button } from "@/components/ui/button";

export function ModuleReadToggle({ certSlug, moduleSlug }: { certSlug: string; moduleSlug: string }) {
  const progress = useCertProgress(certSlug);
  const { t } = useLanguage();
  const isRead = progress.modulesRead.includes(moduleSlug);

  return (
    <Button
      variant={isRead ? "default" : "outline"}
      onClick={() => toggleModuleRead(certSlug, moduleSlug)}
      className="w-full sm:w-auto"
    >
      <Check className="size-4" />
      {isRead ? t("moduleUi", "moduleRead") : t("moduleUi", "markAsRead")}
    </Button>
  );
}

export function ModulePagination({
  certSlug,
  prevHref,
  prevLabel,
  nextHref,
  nextLabel,
}: {
  certSlug: string;
  prevHref?: string;
  prevLabel?: string;
  nextHref?: string;
  nextLabel?: string;
}) {
  const { t } = useLanguage();

  return (
    <div className="flex items-center justify-between gap-3">
      {prevHref ? (
        <Button nativeButton={false} render={<Link href={prevHref} />} variant="outline" className="h-11 min-w-0 flex-1 basis-0 justify-start sm:flex-none sm:basis-auto">
          <ChevronLeft className="size-4" />
          <span className="truncate">{prevLabel}</span>
        </Button>
      ) : (
        <Button
          nativeButton={false}
          render={<Link href={`/certifications/${certSlug}/cours`} />}
          variant="outline"
          className="h-11 min-w-0 flex-1 basis-0 justify-start sm:flex-none sm:basis-auto"
        >
          <ChevronLeft className="size-4" />
          {t("moduleUi", "allModules")}
        </Button>
      )}
      {nextHref && (
        <Button nativeButton={false} render={<Link href={nextHref} />} className="h-11 min-w-0 flex-1 basis-0 justify-end sm:flex-none sm:basis-auto">
          <span className="truncate">{nextLabel}</span>
          <ChevronRight className="size-4" />
        </Button>
      )}
    </div>
  );
}
