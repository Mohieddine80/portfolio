"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";

type Txt = { fr: string; en: string };

type Part = {
  id: string;
  x: number;
  y: number;
  label: string;
  lx: number;
  ly: number;
  anchor?: "start" | "middle";
  later?: boolean;
  title: Txt;
  text: Txt;
  tech: Txt[];
};

// Les composants d'ESSOR : position sur le schéma + explication affichée à côté.
const PARTS: Part[] = [
  {
    id: "mcu", x: 168, y: 190, label: "MCU · BLE", lx: 178, ly: 214, anchor: "middle",
    title: { fr: "Microcontrôleur Bluetooth", en: "Bluetooth microcontroller" },
    text: {
      fr: "Le cerveau du maillot. Il lit tous les capteurs plusieurs dizaines de fois par seconde, horodate chaque mesure et l'envoie en Bluetooth basse consommation.",
      en: "The brain of the shirt. It reads every sensor dozens of times per second, timestamps each measurement and sends it over Bluetooth Low Energy.",
    },
    tech: [{ fr: "c++ embarqué", en: "embedded c++" }, { fr: "bluetooth le", en: "bluetooth le" }],
  },
  {
    id: "imu", x: 112, y: 190, label: "IMU", lx: 104, ly: 214, anchor: "middle",
    title: { fr: "Centrale inertielle", en: "Inertial measurement unit" },
    text: {
      fr: "Accéléromètre et gyroscope : accélérations, sprints, changements de direction, sauts et impacts. C'est la base de la charge mécanique d'un joueur.",
      en: "Accelerometer and gyroscope: accelerations, sprints, changes of direction, jumps and impacts. The foundation of a player's mechanical load.",
    },
    tech: [{ fr: "6 axes", en: "6-axis" }, { fr: "accéléro + gyro", en: "accel + gyro" }],
  },
  {
    id: "cardio", x: 140, y: 130, label: "cardio", lx: 152, ly: 134,
    title: { fr: "Capteur cardiaque", en: "Heart-rate sensor" },
    text: {
      fr: "La fréquence cardiaque en continu : intensité de l'effort, temps passé dans chaque zone et vitesse de récupération entre deux sprints.",
      en: "Continuous heart rate: effort intensity, time spent in each zone and how fast the player recovers between two sprints.",
    },
    tech: [{ fr: "fréquence cardiaque", en: "heart rate" }, { fr: "zones d'effort", en: "effort zones" }],
  },
  {
    id: "battery", x: 140, y: 252, label: "batterie", lx: 152, ly: 256,
    title: { fr: "Batterie LiPo", en: "LiPo battery" },
    text: {
      fr: "Petite et légère, dimensionnée pour tenir un entraînement ou un match complet sans recharge.",
      en: "Small and light, sized to last a full training session or match without recharging.",
    },
    tech: [{ fr: "lipo", en: "lipo" }, { fr: "autonomie", en: "battery life" }],
  },
  {
    id: "gps", x: 140, y: 82, label: "GPS · phase 2", lx: 152, ly: 86, later: true,
    title: { fr: "Module GPS (phase 2)", en: "GPS module (phase 2)" },
    text: {
      fr: "Distance parcourue, vitesse maximale et zones occupées sur le terrain. Il arrivera une fois le premier prototype validé.",
      en: "Distance covered, top speed and areas covered on the pitch. It comes once the first prototype is validated.",
    },
    tech: [{ fr: "gps", en: "gps" }, { fr: "à venir", en: "coming next" }],
  },
  {
    id: "textile", x: 62, y: 86, label: "textile", lx: 62, ly: 110, anchor: "middle",
    title: { fr: "Textile de compression", en: "Compression fabric" },
    text: {
      fr: "Il maintient les capteurs au contact du corps pour des mesures stables, sans gêner les mouvements du joueur.",
      en: "It keeps the sensors against the body for stable readings, without restricting the player's movements.",
    },
    tech: [{ fr: "textile", en: "fabric" }, { fr: "intégration", en: "integration" }],
  },
  {
    id: "app", x: 320, y: 190, label: "appli", lx: 320, ly: 244, anchor: "middle",
    title: { fr: "Appli mobile", en: "Mobile app" },
    text: {
      fr: "Elle reçoit les données en direct pendant la séance et les affiche au joueur comme au coach, même sans connexion internet.",
      en: "It receives the data live during the session and shows it to the player and the coach, even without an internet connection.",
    },
    tech: [{ fr: "react native", en: "react native" }, { fr: "expo", en: "expo" }],
  },
  {
    id: "dash", x: 440, y: 187, label: "staff", lx: 440, ly: 244, anchor: "middle",
    title: { fr: "Tableau de bord du staff", en: "Staff dashboard" },
    text: {
      fr: "Historique des séances, charge d'entraînement, comparaison entre joueurs et alertes de fatigue : l'outil pensé pour les préparateurs physiques.",
      en: "Session history, training load, player comparisons and fatigue alerts: the tool built for fitness coaches.",
    },
    tech: [{ fr: "next.js", en: "next.js" }, { fr: "supabase", en: "supabase" }, { fr: "python", en: "python" }],
  },
];

// Trajets des données (petites lueurs qui circulent).
const FLOWS = [
  { d: "M140,130 L168,190", delay: "0s", dur: "2.4s" },
  { d: "M112,190 L168,190", delay: "-1.2s", dur: "2.4s" },
  { d: "M140,252 L168,190", delay: "-0.6s", dur: "2.8s" },
  { d: "M168,190 C230,140 262,206 303,190", delay: "0s", dur: "3s" },
  { d: "M168,190 C230,140 262,206 303,190", delay: "-1.5s", dur: "3s" },
  { d: "M337,190 L398,188", delay: "-0.4s", dur: "2s" },
];

export default function EssorSchema() {
  const { t } = useLang();
  const [active, setActive] = useState("mcu");
  const [auto, setAuto] = useState(true);

  // Tant que le visiteur n'a rien touché, le schéma présente les composants un par un.
  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => {
      setActive((cur) => {
        const i = PARTS.findIndex((p) => p.id === cur);
        return PARTS[(i + 1) % PARTS.length].id;
      });
    }, 4500);
    return () => clearInterval(id);
  }, [auto]);

  const pick = (id: string) => {
    setAuto(false);
    setActive(id);
  };

  const part = PARTS.find((p) => p.id === active) ?? PARTS[0];

  return (
    <div className="essor">
      <svg viewBox="0 0 500 290" id="essor-schema" role="img" aria-label={t({ fr: "Schéma du projet ESSOR", en: "ESSOR project diagram" })}>
        {/* Maillot */}
        <path
          className="essor-shirt"
          d="M100,40 Q140,64 180,40 L238,66 L222,116 L196,104 L196,286 L84,286 L84,104 L58,116 L42,66 Z"
        />

        {/* Liaisons internes */}
        <g className="essor-wires">
          <line x1="140" y1="130" x2="168" y2="190" />
          <line x1="112" y1="190" x2="168" y2="190" />
          <line x1="140" y1="252" x2="168" y2="190" />
          <line x1="140" y1="82" x2="168" y2="190" strokeDasharray="3 5" />
          <path d="M168,190 C230,140 262,206 303,190" />
          <line x1="337" y1="190" x2="398" y2="188" />
        </g>

        {/* Ondes Bluetooth */}
        <g className="essor-waves" fill="none" stroke="#e8b04b" strokeWidth="1.4">
          <path d="M184,176 a14,14 0 0 1 0,20" />
          <path d="M190,170 a22,22 0 0 1 0,32" />
          <path d="M196,164 a30,30 0 0 1 0,44" />
        </g>

        {/* Téléphone */}
        <g className="essor-device">
          <rect x="303" y="158" width="34" height="64" rx="6" />
          <rect className="essor-bar essor-bar--1" x="310" y="196" width="5" height="16" />
          <rect className="essor-bar essor-bar--2" x="317" y="190" width="5" height="22" />
          <rect className="essor-bar essor-bar--3" x="324" y="200" width="5" height="12" />
        </g>

        {/* Ordinateur du staff */}
        <g className="essor-device">
          <rect x="398" y="160" width="84" height="54" rx="4" />
          <line x1="388" y1="220" x2="492" y2="220" />
          <polyline className="essor-chart" points="406,202 420,192 432,198 446,180 458,188 474,172" />
        </g>

        {/* Lueurs de données */}
        {FLOWS.map((f, i) => (
          <circle
            key={i}
            className="essor-flow"
            r="3"
            fill="#e8b04b"
            style={{ offsetPath: `path('${f.d}')`, animationDelay: f.delay, animationDuration: f.dur }}
          />
        ))}

        {/* Composants cliquables */}
        {PARTS.map((p) => (
          <g
            key={p.id}
            className={`essor-node${p.id === active ? " is-active" : ""}${p.later ? " is-later" : ""}`}
            role="button"
            tabIndex={0}
            aria-label={t(p.title)}
            data-cursor={t({ fr: "détail", en: "detail" })}
            onClick={() => pick(p.id)}
            onMouseEnter={() => pick(p.id)}
            onFocus={() => pick(p.id)}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && pick(p.id)}
          >
            <circle className="essor-hit" cx={p.x} cy={p.y} r="16" />
            <circle className="essor-halo" cx={p.x} cy={p.y} r="8" />
            <circle className="essor-dot" cx={p.x} cy={p.y} r={p.id === "app" || p.id === "dash" ? 4 : 6} />
            <text x={p.lx} y={p.ly} textAnchor={p.anchor ?? "start"}>{p.label}</text>
          </g>
        ))}
      </svg>

      <div className="essor-info" aria-live="polite">
        <div className="essor-info-step mono">
          {String(PARTS.indexOf(part) + 1).padStart(2, "0")} / {String(PARTS.length).padStart(2, "0")}
        </div>
        <h4 key={part.id} className="serif-title">{t(part.title)}</h4>
        <p>{t(part.text)}</p>
        <div className="stack">
          {part.tech.map((s) => (
            <span key={s.fr}>{t(s)}</span>
          ))}
        </div>
        <div className="essor-pager">
          {PARTS.map((p) => (
            <button
              key={p.id}
              className={p.id === active ? "is-active" : ""}
              aria-label={t(p.title)}
              onClick={() => pick(p.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
