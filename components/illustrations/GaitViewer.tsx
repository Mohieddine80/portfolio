"use client";

import { useState } from "react";
import Image from "next/image";
import { useLang } from "@/lib/i18n";

type Txt = { fr: string; en: string };

// Mes mesures sur le tapis instrumenté (rapports zebris FDM-T, moyenne pied gauche / pied droit).
const PHASES: {
  id: string;
  label: Txt;
  speed: string;
  finding: Txt;
  emg: { src: string; caption: Txt };
  foot: { src: string; w: number; h: number };
  video?: { src: string; poster: string };
  m: { cadence: number; stride: number; double: number; flight: number };
}[] = [
  {
    id: "walk",
    label: { fr: "marche", en: "walking" },
    speed: "4,5",
    finding: {
      fr: "Les deux pieds sont au sol ensemble 25 % du temps, et le talon encaisse une grosse part de la charge.",
      en: "Both feet are on the ground together 25% of the time, and the heel takes a large share of the load.",
    },
    emg: {
      src: "/memoire/emg-marche.jpg",
      caption: { fr: "Des bouffées d'activité régulières, calées sur chaque pas.", en: "Regular bursts of activity, in step with each stride." },
    },
    foot: { src: "/memoire/pression-marche.jpg", w: 522, h: 600 },
    video: { src: "/memoire/pression-marche.mp4", poster: "/memoire/pression-marche-poster.jpg" },
    m: { cadence: 111, stride: 134, double: 25.4, flight: 0 },
  },
  {
    id: "transition",
    label: { fr: "transition", en: "transition" },
    speed: "6,0",
    finding: {
      fr: "Le double appui disparaît presque et une phase de vol apparaît, très variable d'un pas à l'autre : le corps hésite entre les deux modes.",
      en: "Double support almost disappears and a flight phase appears, highly variable from one step to the next: the body hesitates between the two modes.",
    },
    emg: {
      src: "/memoire/emg-transition.jpg",
      caption: { fr: "Le moment où le corps bascule de la marche à la course.", en: "The moment the body switches from walking to running." },
    },
    foot: { src: "/memoire/pression-transition.jpg", w: 500, h: 517 },
    m: { cadence: 143, stride: 139, double: 1.3, flight: 4.5 },
  },
  {
    id: "run",
    label: { fr: "course", en: "running" },
    speed: "7,2",
    finding: {
      fr: "Plus de double appui, près de 8 % du temps en l'air, et c'est l'avant-pied qui prend l'essentiel de la charge.",
      en: "No more double support, almost 8% of the time airborne, and the forefoot takes most of the load.",
    },
    emg: {
      src: "/memoire/emg-course.jpg",
      caption: { fr: "Des pics plus hauts et plus rapprochés, surtout sur le soléaire.", en: "Higher, closer peaks, especially in the soleus." },
    },
    foot: { src: "/memoire/pression-course.jpg", w: 522, h: 565 },
    video: { src: "/memoire/pression-course.mp4", poster: "/memoire/pression-course-poster.jpg" },
    m: { cadence: 148, stride: 162, double: 0.1, flight: 7.9 },
  },
];

const METRICS: { key: keyof (typeof PHASES)[number]["m"]; label: Txt; unit: Txt }[] = [
  { key: "cadence", label: { fr: "cadence", en: "cadence" }, unit: { fr: "pas/min", en: "steps/min" } },
  { key: "stride", label: { fr: "foulée", en: "stride" }, unit: { fr: "cm", en: "cm" } },
  { key: "double", label: { fr: "double appui", en: "double support" }, unit: { fr: "%", en: "%" } },
  { key: "flight", label: { fr: "phase de vol", en: "flight phase" }, unit: { fr: "%", en: "%" } },
];

const fmt = (v: number, lang: string) => (lang === "fr" ? String(v).replace(".", ",") : String(v));

export default function GaitViewer() {
  const { t, lang } = useLang();
  const [active, setActive] = useState(0);
  const [view, setView] = useState<"foot" | "emg">("foot");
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
            <small>{p.speed} km/h</small>
          </button>
        ))}
        <div className="gait-speed mono" aria-hidden="true">
          <span>{t({ fr: "vitesse du tapis", en: "treadmill speed" })}</span>
          <span className="gait-arrow" />
        </div>
      </div>

      {/* Indicateurs spatio-temporels : la valeur de la phase choisie, et les trois phases en mini-barres */}
      <div className="gait-metrics">
        {METRICS.map((mt) => {
          const max = Math.max(...PHASES.map((p) => p.m[mt.key])) || 1;
          return (
            <div key={mt.key} className="gait-metric">
              <span className="gait-metric-label mono">{t(mt.label)}</span>
              <span className="gait-metric-value">
                {fmt(phase.m[mt.key], lang)}
                <small>{t(mt.unit)}</small>
              </span>
              <span className="gait-mini" aria-hidden="true">
                {PHASES.map((p, i) => (
                  <i
                    key={p.id}
                    className={i === active ? "is-active" : ""}
                    style={{ height: `${Math.max(4, (p.m[mt.key] / max) * 100)}%` }}
                  />
                ))}
              </span>
            </div>
          );
        })}
      </div>

      <p className="gait-finding">{t(phase.finding)}</p>

      {/* Deux regards sur la même phase : la pression des pieds, l'activité des muscles */}
      <div className="gait-views" role="tablist" aria-label={t({ fr: "Type de mesure", en: "Measurement" })}>
        <button role="tab" aria-selected={view === "foot"} className={view === "foot" ? "is-active" : ""} onClick={() => setView("foot")}>
          {t({ fr: "pression des pieds", en: "foot pressure" })}
        </button>
        <button role="tab" aria-selected={view === "emg"} className={view === "emg" ? "is-active" : ""} onClick={() => setView("emg")}>
          {t({ fr: "activité des muscles (emg)", en: "muscle activity (emg)" })}
        </button>
      </div>

      {view === "foot" ? (
        <figure className="gait-screen gait-screen--foot">
          <div className="gait-foot-row">
            <div className="gait-foot">
              <Image
                key={phase.foot.src}
                src={phase.foot.src}
                alt={t({ fr: `Carte de pression des deux pieds, ${phase.label.fr}`, en: `Pressure map of both feet, ${phase.label.en}` })}
                width={phase.foot.w}
                height={phase.foot.h}
                sizes="(max-width: 768px) 45vw, 260px"
              />
              <span className="mono">{t({ fr: "moyenne de l'appui", en: "stance average" })}</span>
            </div>
            {phase.video && (
              <div className="gait-foot gait-foot--video">
                <video key={phase.video.src} src={phase.video.src} poster={phase.video.poster} autoPlay muted loop playsInline />
                <span className="mono">{t({ fr: "en mouvement", en: "in motion" })}</span>
              </div>
            )}
          </div>
          <div className="gait-scale" aria-hidden="true">
            <span>{t({ fr: "faible", en: "low" })}</span>
            <i />
            <span>{t({ fr: "forte pression", en: "high pressure" })}</span>
          </div>
        </figure>
      ) : (
        <figure className="gait-screen">
          <Image
            key={phase.emg.src}
            src={phase.emg.src}
            alt={t({ fr: `Signaux EMG pendant la phase : ${phase.label.fr}`, en: `EMG signals during the ${phase.label.en} phase` })}
            width={1200}
            height={640}
            sizes="(max-width: 768px) 92vw, 520px"
          />
          <figcaption>{t(phase.emg.caption)}</figcaption>
        </figure>
      )}

      <p className="gait-source mono">
        {t({
          fr: "mes mesures · tapis instrumenté zebris · données brutes, analyse en cours",
          en: "my own measurements · zebris instrumented treadmill · raw data, analysis in progress",
        })}
      </p>
    </div>
  );
}
