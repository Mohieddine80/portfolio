"use client";

import Link from "next/link";

interface ProfilPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const TIMELINE = [
  { when: "bac", what: "Bac général, spécialité NSI, mathématiques — option grec" },
  { when: "2023 — 2026", what: "BUT Informatique, parcours RACA — IUT d'Amiens · diplômé" },
  { when: "2026 — 2029", what: "Cycle ingénieur TIPS (Technologies de l'Information pour la Santé) — EiJV, UPJV" },
  { when: "stage · 2026", what: "AAEML80 — plateforme de mentoring, conçue et déployée en solo" },
  { when: "stage", what: "ALPHA IDF — AutoLISP / modélisation CAO" },
  { when: "été 2026", what: "Amazon — préparateur de commandes en entrepôt logistique" },
  { when: "objectif", what: "Trouver une alternance de 2 ans dès septembre 2027 — la quête continue" },
];

export default function ProfilPanel({ isOpen, onClose }: ProfilPanelProps) {
  return (
    <>
      <div
        className={`panel-overlay${isOpen ? " open" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`panel${isOpen ? " open" : ""}`} role="dialog" aria-label="Profil">
        <button className="panel-close mono" onClick={onClose}>
          fermer ✕
        </button>

        <div className="chapter-tag">profil</div>
        <h3 className="serif-title">Mon parcours</h3>

        <div className="panel-section">
          {TIMELINE.map((item) => (
            <div className="timeline-item" key={item.when + item.what}>
              <div className="when mono">{item.when}</div>
              <div className="what">{item.what}</div>
            </div>
          ))}
        </div>

        <h3 className="serif-title">Réseaux</h3>
        <div className="panel-section net-links">
          <Link href="/contact" onClick={onClose} data-cursor="ouvrir">
            mail →
          </Link>
          <a href="https://www.linkedin.com/in/mohieddine-hamoudi" target="_blank" rel="noopener noreferrer" data-cursor="ouvrir">
            linkedin →
          </a>
          <a href="https://github.com/Mohieddine80/" target="_blank" rel="noopener noreferrer" data-cursor="ouvrir">
            github →
          </a>
        </div>

      </aside>
    </>
  );
}
