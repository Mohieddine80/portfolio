"use client";

import { useState } from "react";
import Image from "next/image";
import { useLang } from "@/lib/i18n";

type Txt = { fr: string; en: string };

// Les trois phases enregistrées sur le tapis de course, avec la capture EMG correspondante.
const PHASES: { id: string; label: Txt; caption: Txt; src: string }[] = [
  {
    id: "walk",
    label: { fr: "marche", en: "walking" },
    caption: {
      fr: "Essai 1 — marche : des bouffées d'activité régulières, calées sur chaque pas.",
      en: "Trial 1 — walking: regular bursts of activity, in step with each stride.",
    },
    src: "/memoire/emg-marche.jpg",
  },
  {
    id: "transition",
    label: { fr: "transition", en: "transition" },
    caption: {
      fr: "Essai 2 — transition : le moment où le corps bascule de la marche à la course.",
      en: "Trial 2 — transition: the moment the body switches from walking to running.",
    },
    src: "/memoire/emg-transition.jpg",
  },
  {
    id: "run",
    label: { fr: "course", en: "running" },
    caption: {
      fr: "Essai 3 — course : des pics plus hauts et plus rapprochés, surtout sur le soléaire.",
      en: "Trial 3 — running: higher, closer peaks, especially in the soleus.",
    },
    src: "/memoire/emg-course.jpg",
  },
];

export default function GaitViewer() {
  const { t } = useLang();
  const [active, setActive] = useState(0);
  const phase = PHASES[active];

  return (
    <div className="gait">
      {/* Tapis de course : la vitesse monte de la marche à la course */}
      <div className="gait-belt" role="tablist" aria-label={t({ fr: "Phases de l'essai", en: "Trial phases" })}>
        <div className="gait-runner" style={{ left: `${(active + 0.5) * (100 / PHASES.length)}%` }} aria-hidden="true">
          <span />
        </div>
        {PHASES.map((p, i) => (
          <button
            key={p.id}
            role="tab"
            aria-selected={i === active}
            className={`gait-zone${i === active ? " is-active" : ""}`}
            data-cursor={t(p.label)}
            onClick={() => setActive(i)}
          >
            {t(p.label)}
          </button>
        ))}
        <div className="gait-speed mono" aria-hidden="true">
          <span>{t({ fr: "vitesse du tapis", en: "treadmill speed" })}</span>
          <span className="gait-arrow" />
        </div>
      </div>

      <figure className="gait-screen">
        <Image
          key={phase.src}
          src={phase.src}
          alt={t({ fr: `Signaux EMG pendant la phase : ${phase.label.fr}`, en: `EMG signals during the ${phase.label.en} phase` })}
          width={1200}
          height={640}
          sizes="(max-width: 768px) 92vw, 520px"
        />
        <figcaption>{t(phase.caption)}</figcaption>
      </figure>
    </div>
  );
}
