"use client";

import { useEffect, useRef } from "react";
import Constellation from "@/components/illustrations/Constellation";
import { useLang } from "@/lib/i18n";
import NextButton from "@/components/NextButton";

function BirdSvg({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0,10 C5,2 15,0 20,5 C25,0 35,2 40,10"
        stroke="#f3d9c9"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Hero() {
  const { t } = useLang();
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bg = bgRef.current;
    if (!bg) return;
    const onScroll = () => {
      if (bg) bg.style.transform = `translateY(${window.scrollY * 0.18}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="hero" id="top">
      {/* ── Parallax background layer ── */}
      <div className="hero-bg" ref={bgRef}>
        {/* Clouds — behind overlay for atmospheric depth */}
        <div className="hero-cloud hero-cloud--1" aria-hidden="true" />
        <div className="hero-cloud hero-cloud--2" aria-hidden="true" />

        {/* Far hills */}
        <svg
          className="hills"
          viewBox="0 0 1440 300"
          preserveAspectRatio="none"
          style={{ bottom: 0 }}
          aria-hidden="true"
        >
          <path
            d="M0,180 C300,100 500,220 760,150 C1000,90 1200,200 1440,140 L1440,300 L0,300 Z"
            fill="#7d6ca3"
            opacity="0.55"
          />
        </svg>

        {/* Near hills */}
        <svg
          className="hills"
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          style={{ bottom: "-10px" }}
          aria-hidden="true"
        >
          <path
            d="M0,140 C260,200 480,90 760,150 C1040,210 1200,120 1440,170 L1440,220 L0,220 Z"
            fill="#4a3d6b"
          />
        </svg>
      </div>

      {/* ── Constellations — outside hero-bg, above the overlay ── */}
      <Constellation variant="left" />
      <Constellation variant="center" />
      <Constellation variant="right" />

      {/* ── Birds — outside hero-bg, above the overlay ── */}
      <div className="bird-wrapper bird-wrapper--1" aria-hidden="true">
        <BirdSvg className="bird bird--lg" />
      </div>
      <div className="bird-wrapper bird-wrapper--2" aria-hidden="true">
        <BirdSvg className="bird bird--md" />
      </div>
      <div className="bird-wrapper bird-wrapper--3" aria-hidden="true">
        <BirdSvg className="bird bird--sm" />
      </div>

      {/* ── Title & subtitle ── */}
      <h1 className="serif-title">
        MOHIEDDINE
        <br />
        HAMOUDI
      </h1>
      <p>
        {t({
          fr: "Élève ingénieur en Technologies de l'Information pour la Santé. Deux projets en cours, et l'histoire de trois autres que j'ai construits de zéro jusqu'à la mise en ligne.",
          en: "Health Information Technology engineering student. Two projects in progress, and the story of three more I built from scratch to launch.",
        })}
      </p>

      <NextButton
        targetId="en-cours"
        kicker={t({ fr: "commencer", en: "start" })}
        label={t({ fr: "mes projets en cours", en: "what I'm working on" })}
        className="hero-start"
      />
    </section>
  );
}
