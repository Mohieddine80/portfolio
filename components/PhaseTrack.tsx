"use client";

import { useLang } from "@/lib/i18n";

type Txt = { fr: string; en: string };

export interface PhaseStep {
  label: Txt;
  state: "done" | "now" | "next";
}

// Frise d'avancement : étapes passées, étape actuelle (qui pulse), étapes à venir.
export default function PhaseTrack({ steps }: { steps: PhaseStep[] }) {
  const { t } = useLang();
  const current = steps.find((s) => s.state === "now");

  return (
    <div className="phase">
      {current && (
        <div className="phase-now mono">
          <span className="phase-now-dot" />
          {t({ fr: "étape actuelle", en: "current stage" })} · {t(current.label)}
        </div>
      )}
      <ol className="phase-track">
        {steps.map((s, i) => (
          <li key={i} className={`phase-step is-${s.state}`}>
            <span className="phase-dot" />
            <span className="phase-label">{t(s.label)}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
