"use client";

import { useEffect, useState } from "react";
import AnimatedSky from "@/components/AnimatedSky";
import CustomCursor from "@/components/CustomCursor";
import Hero from "@/components/Hero";
import Chapter from "@/components/Chapter";
import ProfilPanel from "@/components/ProfilPanel";
import ProjectModal from "@/components/ProjectModal";
import type { ChapterModalData } from "@/components/ProjectModal";
import Ending from "@/components/Ending";
import ConstellationIllus from "@/components/illustrations/ConstellationIllus";
import CombatIllus from "@/components/illustrations/CombatIllus";
import FlowIllus from "@/components/illustrations/FlowIllus";

const CHAPTERS: (ChapterModalData & {
  body: string;
  ctaLabel: string;
  reverse: boolean;
  illustration: React.ReactNode;
})[] = [
  {
    tag: "chapitre 01 — le mentorat",
    title: "AAEML80",
    body: "Une plateforme de mentoring web et mobile, construite seul pendant un stage de trois mois. Huit tables, des rôles, un chat en temps réel, un système de matching — et une application mobile pour rester connecté partout.",
    stack: ["next.js", "supabase", "expo", "resend"],
    ctaLabel: "voir",
    reverse: false,
    illustration: <ConstellationIllus />,
    media: [
      { type: "image", src: "/screenshots/aaeml80-web.png", alt: "Interface web" },
      { type: "image", src: "/screenshots/aaeml80-mobile.png", alt: "Application mobile" },
    ],
    liveUrl: "https://aaeml80.com",
    repoUrl: undefined,
  },
  {
    tag: "chapitre 02 — l'ambition",
    title: "Un projet de trop grande envergure",
    body: "Un projet d'action en équipe internationale sous Unreal Engine 5 : univers samouraï teinté de fantastique, dans l'esprit visuel de mangas comme Demon Slayer. Le système de combos était complexe et nerveux à jouer — le jeu entier n'a jamais vu le bout, mais le moteur de combat, lui, fonctionnait.",
    stack: ["unreal engine 5", "blueprints", "game design"],
    ctaLabel: "voir",
    reverse: true,
    illustration: <CombatIllus />,
    media: [
      { type: "video", src: "/videos/ue5-gameplay.mp4", alt: "Gameplay" },
    ],
    liveUrl: undefined,
    repoUrl: undefined,
  },
  {
    tag: "chapitre 03 — le flux",
    title: "Async CSV",
    body: "Une architecture micro-services pour traiter des fichiers de plus de 100 000 lignes : un service Python, une API C#, une base MongoDB, et une progression suivie en direct par WebSocket.",
    stack: ["python", "c# / .net", "mongodb", "docker"],
    ctaLabel: "explorer",
    reverse: false,
    illustration: <FlowIllus />,
    media: [
      { type: "image", src: "/screenshots/csv-archi.png", alt: "Schéma d'architecture" },
      { type: "video", src: "/videos/csv-demo.mp4", alt: "Traitement en direct" },
    ],
    liveUrl: undefined,
    repoUrl: "https://github.com/Mohieddine80/projet-async-csv",
  },
];

export default function Home() {
  const [panelOpen, setPanelOpen] = useState(false);
  const [activeChapter, setActiveChapter] = useState<ChapterModalData | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPanelOpen(false);
        setActiveChapter(null);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <AnimatedSky />
      <CustomCursor modalOpen={activeChapter !== null} />

      <button
        className="profile-btn mono"
        data-cursor="profil"
        onClick={() => setPanelOpen(true)}
      >
        profil
      </button>

      <ProfilPanel isOpen={panelOpen} onClose={() => setPanelOpen(false)} />

      <ProjectModal
        chapter={activeChapter}
        isOpen={activeChapter !== null}
        onClose={() => setActiveChapter(null)}
      />

      <main>
        <Hero onOpenPanel={() => setPanelOpen(true)} />

        {CHAPTERS.map((ch) => (
          <Chapter
            key={ch.tag}
            tag={ch.tag}
            title={ch.title}
            body={ch.body}
            stack={ch.stack}
            ctaLabel={ch.ctaLabel}
            reverse={ch.reverse}
            illustration={ch.illustration}
            onCta={() => setActiveChapter({
              tag: ch.tag,
              title: ch.title,
              stack: ch.stack,
              media: ch.media,
              liveUrl: ch.liveUrl,
              repoUrl: ch.repoUrl,
            })}
          />
        ))}

        <Ending />
      </main>
    </>
  );
}
