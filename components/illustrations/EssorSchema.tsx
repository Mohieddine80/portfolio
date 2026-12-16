"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";

type Txt = { fr: string; en: string };

type Part = {
  id: string;
  title: Txt;
  text: Txt;
  tech?: Txt[];
  later?: boolean;
};

// Ce que le visiteur peut explorer sur le schéma (fiche affichée sous le dessin).
const PARTS: Part[] = [
  {
    id: "textile",
    title: { fr: "Textile de compression", en: "Compression shirt" },
    text: {
      fr: "Il maintient le boîtier en place en haut du dos et porte les électrodes, au contact du corps, sans gêner les mouvements du joueur.",
      en: "It holds the pod in place at the top of the back and carries the electrodes, against the body, without restricting the player's movements.",
    },
  },
  {
    id: "box",
    title: { fr: "Boîtier amovible", en: "Removable pod" },
    text: {
      fr: "Toute l'électronique est regroupée dans un seul boîtier, en haut du dos entre les omoplates. Il se retire du maillot après la séance.",
      en: "All the electronics sit in a single pod, at the top of the back between the shoulder blades. It comes out of the shirt after the session.",
    },
  },
  {
    id: "mcu",
    title: { fr: "MCU + BLE (ESP32-S3)", en: "MCU + BLE (ESP32-S3)" },
    text: {
      fr: "Le cerveau du boîtier : il lit les capteurs, horodate chaque mesure, l'écrit en mémoire, puis transmet les données en Bluetooth après le match.",
      en: "The brain of the pod: it reads the sensors, timestamps each measurement, writes it to memory, then sends the data over Bluetooth after the match.",
    },
    tech: [{ fr: "esp32-s3", en: "esp32-s3" }, { fr: "bluetooth le", en: "bluetooth le" }],
  },
  {
    id: "gps",
    title: { fr: "GPS", en: "GPS" },
    text: {
      fr: "Position sur le terrain, distance parcourue, vitesse et sprints. Il fait partie de la version 1.",
      en: "Position on the pitch, distance covered, speed and sprints. It is part of version 1.",
    },
  },
  {
    id: "imu",
    title: { fr: "IMU", en: "IMU" },
    text: {
      fr: "Accéléromètre et gyroscope : accélérations, changements de direction, sauts et impacts.",
      en: "Accelerometer and gyroscope: accelerations, changes of direction, jumps and impacts.",
    },
  },
  {
    id: "mem",
    title: { fr: "Mémoire", en: "Memory" },
    text: {
      fr: "Pendant le match, tout est enregistré dans le boîtier : aucun téléphone n'est nécessaire sur le terrain.",
      en: "During the match, everything is recorded inside the pod: no phone is needed on the pitch.",
    },
  },
  {
    id: "bat",
    title: { fr: "Batterie", en: "Battery" },
    text: {
      fr: "Elle alimente le boîtier pendant tout un entraînement ou un match.",
      en: "It powers the pod for a full training session or match.",
    },
  },
  {
    id: "cardio",
    later: true,
    title: { fr: "Électrodes cardio (phase 2)", en: "Heart-rate electrodes (phase 2)" },
    text: {
      fr: "Deux électrodes à l'avant, au niveau de la poitrine, reliées au boîtier, pour mesurer la fréquence cardiaque. Elles arrivent en phase 2.",
      en: "Two electrodes on the front, at chest level, wired to the pod to measure heart rate. They come in phase 2.",
    },
  },
  {
    id: "app",
    title: { fr: "Appli", en: "App" },
    text: {
      fr: "Après le match, elle récupère les données du boîtier en Bluetooth, puis les envoie vers le cloud.",
      en: "After the match, it pulls the data from the pod over Bluetooth, then sends it to the cloud.",
    },
    tech: [{ fr: "react native", en: "react native" }],
  },
  {
    id: "cloud",
    title: { fr: "Cloud · Supabase", en: "Cloud · Supabase" },
    text: {
      fr: "Il stocke les séances de chaque joueur et les met à disposition du staff.",
      en: "It stores each player's sessions and makes them available to the staff.",
    },
    tech: [{ fr: "supabase", en: "supabase" }],
  },
  {
    id: "staff",
    title: { fr: "Dashboard staff", en: "Staff dashboard" },
    text: {
      fr: "L'analyse des performances pour les préparateurs physiques : distances, sprints, charge d'entraînement, comparaison entre séances et entre joueurs.",
      en: "Performance analysis for fitness coaches: distances, sprints, training load, comparisons between sessions and players.",
    },
    tech: [{ fr: "next.js", en: "next.js" }],
  },
];

const BOX_ITEMS: { id: string; label: Txt }[] = [
  { id: "mcu", label: { fr: "MCU + BLE (ESP32-S3)", en: "MCU + BLE (ESP32-S3)" } },
  { id: "gps", label: { fr: "GPS", en: "GPS" } },
  { id: "imu", label: { fr: "IMU (accéléromètre + gyroscope)", en: "IMU (accelerometer + gyroscope)" } },
  { id: "mem", label: { fr: "Mémoire", en: "Memory" } },
  { id: "bat", label: { fr: "Batterie", en: "Battery" } },
];

const L = {
  title: { fr: "Textile de compression", en: "Compression shirt" },
  sub: { fr: "maintient le boîtier · porte les électrodes", en: "holds the pod · carries the electrodes" },
  back: { fr: "Vue de dos", en: "Back view" },
  box: { fr: "Boîtier amovible", en: "Removable pod" },
  cardio1: { fr: "Électrodes cardio", en: "Heart-rate electrodes" },
  cardio2: { fr: "Phase 2 (devant)", en: "Phase 2 (front)" },
  rec1: { fr: "Pendant le match :", en: "During the match:" },
  rec2: { fr: "enregistrement en mémoire", en: "recording to memory" },
  sync1: { fr: "Après le match :", en: "After the match:" },
  sync2: { fr: "synchro Bluetooth", en: "Bluetooth sync" },
  send: { fr: "Envoi des données", en: "Data upload" },
  ana1: { fr: "Analyse des", en: "Performance" },
  ana2: { fr: "performances", en: "analysis" },
  app: { fr: "Appli", en: "App" },
  cloud: { fr: "Cloud · Supabase", en: "Cloud · Supabase" },
  staff: { fr: "Dashboard staff", en: "Staff dashboard" },
  legend: { fr: "trait plein = version 1 · pointillés = phase 2", en: "solid line = version 1 · dashed = phase 2" },
};

const ARIA: Txt = {
  fr: "Schéma du projet ESSOR. Un textile de compression, vu de dos, porte en haut du dos, entre les omoplates, un boîtier amovible qui contient un MCU avec Bluetooth (ESP32-S3), un GPS, une IMU (accéléromètre et gyroscope), une mémoire et une batterie. En phase 2, deux électrodes cardio à l'avant de la poitrine seront reliées au boîtier. Pendant le match, les données sont enregistrées dans la mémoire du boîtier. Après le match, elles sont synchronisées en Bluetooth vers l'appli, envoyées vers le cloud Supabase, puis analysées sur le dashboard du staff.",
  en: "ESSOR project diagram. A compression shirt, seen from the back, holds a removable pod at the top of the back, between the shoulder blades. The pod contains an MCU with Bluetooth (ESP32-S3), a GPS, an IMU (accelerometer and gyroscope), memory and a battery. In phase 2, two heart-rate electrodes on the front of the chest will be wired to the pod. During the match, data is recorded to the pod's memory. After the match, it is synced over Bluetooth to the app, uploaded to the Supabase cloud, then analysed on the staff dashboard.",
};

// Coordonnées des deux mises en page : horizontale (ordinateur) et verticale (téléphone).
const H = {
  vb: "0 0 1020 392",
  shirt: "M352,58 Q394,68 436,58 L496,86 L480,136 L454,124 L454,330 L334,330 L334,124 L308,136 L292,86 Z",
  title: [394, 22], sub: [394, 40], back: [394, 352],
  box: { x: 376, y: 82 },
  zoom: ["M376,84 L276,64", "M376,106 L276,250"],
  card: { x: 6, y: 64, w: 270, h: 186, tx: 24, ty: 92, ix: 44, dx: 31, iy: 120, step: 24 },
  electrodes: [[372, 180], [416, 180]],
  cardioWires: ["M386,108 L372,174", "M402,108 L416,174"],
  cardioLabel: [394, 206, 221],
  rec: [141, 276, 292, "middle"],
  sync: [556, 128, 143, "middle"],
  send: [694, 188, "middle"],
  ana: [872, 166, 180, "middle"],
  links: [
    "M412,95 C494,95 524,200 583,200",
    "M617,200 L772,200",
    "M830,200 L916,200",
  ],
  phone: { x: 583, y: 168 },
  cloud: [800, 200],
  laptop: { x: 916, y: 176 },
  labels: { app: [600, 258, "middle"], cloud: [800, 258, "middle"], staff: [952, 258, "middle"] },
  legend: [510, 382],
};

const V = {
  vb: "0 0 360 966",
  shirt: "M138,58 Q180,68 222,58 L282,86 L266,136 L240,124 L240,300 L120,300 L120,124 L94,136 L78,86 Z",
  title: [180, 22], sub: [180, 40], back: [180, 320],
  box: { x: 162, y: 82 },
  zoom: ["M198,95 L350,95 L350,436 L340,436"],
  card: { x: 18, y: 352, w: 322, h: 168, tx: 34, ty: 378, ix: 56, dx: 42, iy: 404, step: 22 },
  electrodes: [[158, 180], [202, 180]],
  cardioWires: ["M172,108 L158,174", "M188,108 L202,174"],
  cardioLabel: [180, 206, 222],
  rec: [112, 542, 557, "start"],
  sync: [112, 590, 605, "start"],
  send: [112, 729, "start"],
  ana: [112, 832, 847, "start"],
  links: ["M90,520 L90,630", "M90,690 L90,769", "M90,801 L90,866"],
  phone: { x: 73, y: 630 },
  cloud: [90, 785],
  laptop: { x: 54, y: 866 },
  labels: { app: [124, 664, "start"], cloud: [130, 789, "start"], staff: [146, 894, "start"] },
  legend: [180, 950],
};

type Layout = typeof H;

function cloudPath(cx: number, cy: number) {
  return `M${cx - 28},${cy + 14} a12,12 0 0 1 2,-24 a16,16 0 0 1 30,-6 a12,12 0 0 1 24,14 a10,10 0 0 1 -2,16 Z`;
}

export default function EssorSchema() {
  const { t } = useLang();
  const [active, setActive] = useState("box");
  const [auto, setAuto] = useState(true);

  // Tant que le visiteur n'a rien touché, le schéma présente les éléments un par un.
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

  // Propriétés communes à tout élément cliquable du schéma.
  const hot = (id: string, label: Txt) => ({
    className: `essor-node${id === active ? " is-active" : ""}`,
    role: "button" as const,
    tabIndex: 0,
    "aria-label": t(label),
    "data-cursor": t({ fr: "détail", en: "detail" }),
    onClick: () => pick(id),
    onMouseEnter: () => pick(id),
    onFocus: () => pick(id),
    onKeyDown: (e: React.KeyboardEvent) => (e.key === "Enter" || e.key === " ") && pick(id),
  });

  const anchor = (a: string | number) => (a === "start" ? "start" : "middle");

  const diagram = (g: Layout, cls: string) => {
    const c = g.card;
    return (
      <svg viewBox={g.vb} className={`essor-svg ${cls}`} role="img" aria-label={t(ARIA)}>
        {/* ── Le vêtement ── */}
        <g {...hot("textile", PARTS[0].title)}>
          <path className="essor-shirt" d={g.shirt} />
          <text className="essor-title" x={g.title[0]} y={g.title[1]} textAnchor="middle">{t(L.title)}</text>
          <text className="essor-sub" x={g.sub[0]} y={g.sub[1]} textAnchor="middle">{t(L.sub)}</text>
        </g>
        <text className="essor-label essor-label--dim" x={g.back[0]} y={g.back[1]} textAnchor="middle">{t(L.back)}</text>

        {/* ── Électrodes cardio (phase 2, à l'avant) ── */}
        <g {...hot("cardio", PARTS[7].title)}>
          {g.cardioWires.map((d) => (
            <path key={d} className="essor-wire essor-wire--dash" d={d} />
          ))}
          {g.electrodes.map(([x, y]) => (
            <circle key={x} className="essor-electrode" cx={x} cy={y} r="6" />
          ))}
          <text className="essor-label" x={g.cardioLabel[0]} y={g.cardioLabel[1]} textAnchor="middle">{t(L.cardio1)}</text>
          <text className="essor-label" x={g.cardioLabel[0]} y={g.cardioLabel[2]} textAnchor="middle">{t(L.cardio2)}</text>
        </g>

        {/* ── Le boîtier et son encart zoomé ── */}
        {g.zoom.map((d) => (
          <path key={d} className="essor-wire essor-wire--zoom" d={d} />
        ))}
        <g {...hot("box", PARTS[1].title)}>
          <rect className="essor-box" x={g.box.x} y={g.box.y} width="36" height="26" rx="6" />
          <circle className="essor-box-led" cx={g.box.x + 18} cy={g.box.y + 13} r="3" />
        </g>
        <rect className="essor-card" x={c.x} y={c.y} width={c.w} height={c.h} rx="10" />
        <g {...hot("box", PARTS[1].title)}>
          <text className="essor-label essor-label--gold" x={c.tx} y={c.ty}>{t(L.box)}</text>
        </g>
        {BOX_ITEMS.map((it, i) => {
          const y = c.iy + i * c.step;
          return (
            <g key={it.id} {...hot(it.id, it.label)}>
              <rect className="essor-hit" x={c.x + 8} y={y - 15} width={c.w - 16} height={c.step - 2} />
              <circle className="essor-dot" cx={c.dx} cy={y - 4} r="3.5" />
              <text className="essor-label" x={c.ix} y={y}>{t(it.label)}</text>
            </g>
          );
        })}

        {/* ── Parcours des données ── */}
        {g.links.map((d) => (
          <path key={d} className="essor-wire essor-wire--flow" d={d} />
        ))}
        {g.links.map((d, i) => (
          <circle
            key={`f${i}`}
            className="essor-flow"
            r="3"
            fill="#e8b04b"
            style={{ offsetPath: `path('${d}')`, animationDelay: `${i * 0.9}s`, animationDuration: "3s" }}
          />
        ))}

        <text className="essor-label essor-label--dim" x={g.rec[0]} y={g.rec[1]} textAnchor={anchor(g.rec[3])}>{t(L.rec1)}</text>
        <text className="essor-label essor-label--dim" x={g.rec[0]} y={g.rec[2]} textAnchor={anchor(g.rec[3])}>{t(L.rec2)}</text>
        <text className="essor-label essor-label--dim" x={g.sync[0]} y={g.sync[1]} textAnchor={anchor(g.sync[3])}>{t(L.sync1)}</text>
        <text className="essor-label essor-label--dim" x={g.sync[0]} y={g.sync[2]} textAnchor={anchor(g.sync[3])}>{t(L.sync2)}</text>
        <text className="essor-label essor-label--dim" x={g.send[0]} y={g.send[1]} textAnchor={anchor(g.send[2])}>{t(L.send)}</text>
        <text className="essor-label essor-label--dim" x={g.ana[0]} y={g.ana[1]} textAnchor={anchor(g.ana[3])}>{t(L.ana1)}</text>
        <text className="essor-label essor-label--dim" x={g.ana[0]} y={g.ana[2]} textAnchor={anchor(g.ana[3])}>{t(L.ana2)}</text>

        {/* Appli */}
        <g {...hot("app", PARTS[8].title)}>
          <rect className="essor-device" x={g.phone.x} y={g.phone.y} width="34" height="60" rx="6" />
          <rect className="essor-bar essor-bar--1" x={g.phone.x + 7} y={g.phone.y + 34} width="5" height="16" />
          <rect className="essor-bar essor-bar--2" x={g.phone.x + 14} y={g.phone.y + 28} width="5" height="22" />
          <rect className="essor-bar essor-bar--3" x={g.phone.x + 21} y={g.phone.y + 38} width="5" height="12" />
          <text className="essor-label" x={g.labels.app[0]} y={g.labels.app[1]} textAnchor={anchor(g.labels.app[2])}>{t(L.app)}</text>
        </g>

        {/* Cloud */}
        <g {...hot("cloud", PARTS[9].title)}>
          <path className="essor-device" d={cloudPath(g.cloud[0], g.cloud[1])} />
          <text className="essor-label" x={g.labels.cloud[0]} y={g.labels.cloud[1]} textAnchor={anchor(g.labels.cloud[2])}>{t(L.cloud)}</text>
        </g>

        {/* Dashboard du staff */}
        <g {...hot("staff", PARTS[10].title)}>
          <rect className="essor-device" x={g.laptop.x} y={g.laptop.y} width="72" height="48" rx="4" />
          <line className="essor-device" x1={g.laptop.x - 10} y1={g.laptop.y + 54} x2={g.laptop.x + 82} y2={g.laptop.y + 54} />
          <polyline
            className="essor-chart"
            points={[[8, 36], [20, 26], [32, 32], [44, 14], [54, 22], [66, 8]]
              .map(([x, y]) => `${g.laptop.x + x},${g.laptop.y + y}`)
              .join(" ")}
          />
          <text className="essor-label" x={g.labels.staff[0]} y={g.labels.staff[1]} textAnchor={anchor(g.labels.staff[2])}>{t(L.staff)}</text>
        </g>

        {/* Légende */}
        <text className="essor-legend" x={g.legend[0]} y={g.legend[1]} textAnchor="middle">{t(L.legend)}</text>
      </svg>
    );
  };

  const part = PARTS.find((p) => p.id === active) ?? PARTS[0];

  return (
    <div className="essor">
      {diagram(H, "essor-svg--h")}
      {diagram(V as unknown as Layout, "essor-svg--v")}

      <div className="essor-info" aria-live="polite">
        <div className="essor-info-step mono">
          {String(PARTS.indexOf(part) + 1).padStart(2, "0")} / {String(PARTS.length).padStart(2, "0")}
          {part.later ? ` · ${t({ fr: "phase 2", en: "phase 2" })}` : ""}
        </div>
        <h4 key={part.id} className="serif-title">{t(part.title)}</h4>
        <p>{t(part.text)}</p>
        {part.tech && (
          <div className="stack">
            {part.tech.map((s) => (
              <span key={s.fr}>{t(s)}</span>
            ))}
          </div>
        )}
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
