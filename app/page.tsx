"use client";

import { useEffect, useMemo, useState } from "react";
import AnimatedSky from "@/components/AnimatedSky";
import CustomCursor from "@/components/CustomCursor";
import Hero from "@/components/Hero";
import Chapter from "@/components/Chapter";
import ProfilPanel from "@/components/ProfilPanel";
import ProjectModal from "@/components/ProjectModal";
import type { ChapterModalData } from "@/components/ProjectModal";
import Ending from "@/components/Ending";
import ContactScroll from "@/components/ContactScroll";
import OngoingProjects from "@/components/OngoingProjects";
import SectionNav, { type NavItem } from "@/components/SectionNav";
import LangSwitch from "@/components/LangSwitch";
import { useLang } from "@/lib/i18n";
import ConstellationIllus from "@/components/illustrations/ConstellationIllus";
import CombatIllus from "@/components/illustrations/CombatIllus";
import FlowIllus from "@/components/illustrations/FlowIllus";

type Txt = { fr: string; en: string };

const CHAPTERS: {
  id: string;
  tag: Txt;
  title: Txt;
  body: Txt;
  stack: string[];
  ctaLabel: Txt;
  reverse: boolean;
  illustration: React.ReactNode;
  media: { type: "image" | "video"; src: string; alt: Txt }[];
  liveUrl?: string;
  repoUrl?: string;
}[] = [
  {
    id: "aaeml80",
    tag: { fr: "chapitre 01 — l'entraide", en: "chapter 01 — helping each other" },
    title: { fr: "AAEML80", en: "AAEML80" },
    body: {
      fr: "Une plateforme de mentoring web et mobile, construite seul pendant un stage de trois mois. Huit tables, des rôles, un chat en temps réel, un système de matching — et une application mobile pour rester connecté partout.",
      en: "A web and mobile mentoring platform, built on my own during a three-month internship. Eight tables, user roles, real-time chat, a matching system — and a mobile app to stay connected anywhere.",
    },
    stack: ["next.js", "supabase", "expo", "resend"],
    ctaLabel: { fr: "voir", en: "view" },
    reverse: false,
    illustration: <ConstellationIllus />,
    media: [
      { type: "image", src: "/screenshots/aaeml80-web.png", alt: { fr: "Interface web", en: "Web interface" } },
      { type: "image", src: "/screenshots/aaeml80-mobile.png", alt: { fr: "Application mobile", en: "Mobile app" } },
    ],
    liveUrl: "https://aaeml80.com",
  },
  {
    id: "ue5",
    tag: { fr: "chapitre 02 — l'ambition", en: "chapter 02 — ambition" },
    title: { fr: "Un projet de trop grande envergure", en: "A project too big for its own good" },
    body: {
      fr: "Un projet d'action en équipe internationale sous Unreal Engine 5 : univers samouraï teinté de fantastique, dans l'esprit visuel de mangas comme Demon Slayer. Le système de combos était complexe et nerveux à jouer — le jeu entier n'a jamais vu le bout, mais le moteur de combat, lui, fonctionnait.",
      en: "An action game made with an international team in Unreal Engine 5: a samurai world with a touch of fantasy, visually inspired by manga like Demon Slayer. The combo system was complex and fast-paced — the full game was never finished, but the combat engine worked.",
    },
    stack: ["unreal engine 5", "blueprints", "game design"],
    ctaLabel: { fr: "voir", en: "view" },
    reverse: true,
    illustration: <CombatIllus />,
    media: [{ type: "video", src: "/videos/ue5-gameplay.mp4", alt: { fr: "Gameplay", en: "Gameplay" } }],
  },
  {
    id: "csv",
    tag: { fr: "chapitre 03 — le flux", en: "chapter 03 — the flow" },
    title: { fr: "Async CSV", en: "Async CSV" },
    body: {
      fr: "Une architecture micro-services pour traiter des fichiers de plus de 100 000 lignes : un service Python, une API C#, une base MongoDB, et une progression suivie en direct par WebSocket.",
      en: "A microservices architecture to process files of more than 100,000 lines: a Python service, a C# API, a MongoDB database, and live progress tracking over WebSocket.",
    },
    stack: ["python", "c# / .net", "mongodb", "docker"],
    ctaLabel: { fr: "explorer", en: "explore" },
    reverse: false,
    illustration: <FlowIllus />,
    media: [
      { type: "image", src: "/screenshots/csv-archi.png", alt: { fr: "Schéma d'architecture", en: "Architecture diagram" } },
      { type: "video", src: "/videos/csv-demo.mp4", alt: { fr: "Traitement en direct", en: "Live processing" } },
    ],
    repoUrl: "https://github.com/Mohieddine80/projet-async-csv",
  },
];

export default function Home() {
  const { lang, t } = useLang();
  const [panelOpen, setPanelOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPanelOpen(false);
        setActiveId(null);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // La fenêtre du projet ouvert suit la langue choisie.
  const activeChapter = useMemo<ChapterModalData | null>(() => {
    const active = CHAPTERS.find((ch) => ch.id === activeId);
    if (!active) return null;
    return {
      tag: active.tag[lang],
      title: active.title[lang],
      stack: active.stack,
      media: active.media.map((m) => ({ ...m, alt: m.alt[lang] })),
      liveUrl: active.liveUrl,
      repoUrl: active.repoUrl,
    };
  }, [activeId, lang]);

  // Le mot-clé d'un chapitre : « chapitre 01 — l'entraide » → « l'entraide »
  const word = (tag: Txt) => t(tag).split("— ")[1] ?? t(tag);

  const navItems = useMemo<NavItem[]>(
    () => [
      { id: "top", short: "↑", label: t({ fr: "accueil", en: "home" }) },
      { id: "en-cours", short: "●", label: t({ fr: "en cours", en: "in progress" }) },
      ...CHAPTERS.map((ch, i) => ({ id: ch.id, short: String(i + 1).padStart(2, "0"), label: word(ch.tag) })),
      { id: "suite", short: "04", label: t({ fr: "la suite", en: "what's next" }) },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lang]
  );

  return (
    <>
      <AnimatedSky />
      <CustomCursor modalOpen={activeChapter !== null} />

      <LangSwitch />
      <button
        className="profile-btn mono"
        data-cursor={t({ fr: "profil", en: "profile" })}
        onClick={() => setPanelOpen(true)}
      >
        {t({ fr: "profil", en: "profile" })}
      </button>

      <ProfilPanel isOpen={panelOpen} onClose={() => setPanelOpen(false)} />

      <ContactScroll />

      <SectionNav items={navItems} locked={panelOpen || activeChapter !== null} />

      <ProjectModal
        chapter={activeChapter}
        isOpen={activeChapter !== null}
        onClose={() => setActiveId(null)}
      />

      <main>
        <Hero />

        <OngoingProjects
          nextId={CHAPTERS[0].id}
          nextLabel={`01 · ${word(CHAPTERS[0].tag)}`}
        />

        {CHAPTERS.map((ch, i) => (
          <Chapter
            key={ch.id}
            id={ch.id}
            next={
              i < CHAPTERS.length - 1
                ? { id: CHAPTERS[i + 1].id, label: `${String(i + 2).padStart(2, "0")} · ${word(CHAPTERS[i + 1].tag)}` }
                : { id: "suite", label: `04 · ${t({ fr: "la suite", en: "what's next" })}` }
            }
            tag={t(ch.tag)}
            title={t(ch.title)}
            body={t(ch.body)}
            stack={ch.stack}
            ctaLabel={t(ch.ctaLabel)}
            reverse={ch.reverse}
            illustration={ch.illustration}
            onCta={() => setActiveId(ch.id)}
          />
        ))}

        <Ending />
      </main>
    </>
  );
}
