"use client";

import { useLang } from "@/lib/i18n";

// Bouton « chapitre suivant » placé en bas de chaque section.
export default function NextButton({
  targetId,
  label,
  kicker,
  className = "",
}: {
  targetId: string;
  label: string;
  kicker?: string;
  className?: string;
}) {
  const { t } = useLang();

  const go = () => document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <button className={`next-btn ${className}`} onClick={go} data-cursor={t({ fr: "suivant", en: "next" })}>
      <span className="next-btn-kicker mono">{kicker ?? t({ fr: "chapitre suivant", en: "next chapter" })}</span>
      <span className="next-btn-label">{label}</span>
      <span className="next-btn-arrow" aria-hidden="true" />
    </button>
  );
}
