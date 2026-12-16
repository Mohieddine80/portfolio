"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";

interface ProfilPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const TIMELINE = [
  {
    when: { fr: "bac", en: "high school" },
    what: {
      fr: "Bac général, spécialité NSI, mathématiques — option grec",
      en: "French Baccalaureate, Computer Science & Mathematics — Ancient Greek option",
    },
  },
  {
    when: { fr: "2023 — 2026", en: "2023 — 2026" },
    what: {
      fr: "BUT Informatique, parcours RACA — IUT d'Amiens · diplômé",
      en: "Bachelor's degree in Computer Science (BUT) — IUT d'Amiens · graduated",
    },
  },
  {
    when: { fr: "stage · 2025", en: "internship · 2025" },
    what: { fr: "ALPHA IDF — AutoLISP / modélisation CAO", en: "ALPHA IDF — AutoLISP / CAD modelling" },
  },
  {
    when: { fr: "stage · 2026", en: "internship · 2026" },
    what: {
      fr: "AAEML80 — plateforme de mentoring, conçue et déployée en solo",
      en: "AAEML80 — mentoring platform, designed and deployed on my own",
    },
  },
  {
    when: { fr: "2026 — 2029", en: "2026 — 2029" },
    what: {
      fr: "Cycle ingénieur TIPS (Technologies de l'Information pour la Santé) — EiJV, UPJV",
      en: "Engineering degree in Health Information Technology (TIPS) — EiJV, UPJV",
    },
  },
  {
    when: { fr: "objectif", en: "goal" },
    what: {
      fr: "Trouver une alternance de 2 ans dès septembre 2027 — la quête continue",
      en: "Find a 2-year work-study position from September 2027 — the quest continues",
    },
  },
];

export default function ProfilPanel({ isOpen, onClose }: ProfilPanelProps) {
  const { t } = useLang();
  const open = t({ fr: "ouvrir", en: "open" });

  return (
    <>
      <div
        className={`panel-overlay${isOpen ? " open" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`panel${isOpen ? " open" : ""}`} role="dialog" aria-label={t({ fr: "Profil", en: "Profile" })}>
        <button className="panel-close mono" onClick={onClose}>
          {t({ fr: "fermer ✕", en: "close ✕" })}
        </button>

        <div className="chapter-tag">{t({ fr: "profil", en: "profile" })}</div>
        <h3 className="serif-title">{t({ fr: "Mon parcours", en: "My journey" })}</h3>

        <div className="panel-section">
          {TIMELINE.map((item) => (
            <div className="timeline-item" key={item.what.fr}>
              <div className="when mono">{t(item.when)}</div>
              <div className="what">{t(item.what)}</div>
            </div>
          ))}
        </div>

        <h3 className="serif-title">{t({ fr: "Réseaux", en: "Links" })}</h3>
        <div className="panel-section net-links">
          <Link href="/contact" onClick={onClose} data-cursor={open}>
            mail →
          </Link>
          <a href="https://www.linkedin.com/in/mohieddine-hamoudi" target="_blank" rel="noopener noreferrer" data-cursor={open}>
            linkedin →
          </a>
          <a href="https://github.com/Mohieddine80/" target="_blank" rel="noopener noreferrer" data-cursor={open}>
            github →
          </a>
        </div>
      </aside>
    </>
  );
}
