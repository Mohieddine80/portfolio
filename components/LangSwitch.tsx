"use client";

import { useLang } from "@/lib/i18n";

// Interrupteur FR / EN, même style que le bouton « profil ».
// En haut à gauche sur l'accueil ; en haut à droite sur la page contact (alone).
export default function LangSwitch({ alone = false }: { alone?: boolean }) {
  const { lang, setLang, t } = useLang();
  const next = lang === "fr" ? "en" : "fr";

  return (
    <button
      className={`lang-switch mono${alone ? " lang-switch--right" : ""}${lang === "en" ? " is-en" : ""}`}
      onClick={() => setLang(next)}
      role="switch"
      aria-checked={lang === "en"}
      aria-label={t({ fr: "Switch to English", en: "Passer en français" })}
      data-cursor="fr / en"
    >
      <span className="lang-switch-thumb" aria-hidden="true" />
      <span className={`lang-switch-opt${lang === "fr" ? " is-active" : ""}`}>fr</span>
      <span className={`lang-switch-opt${lang === "en" ? " is-active" : ""}`}>en</span>
    </button>
  );
}
