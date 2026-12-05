"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Constellation from "@/components/illustrations/Constellation";

interface HeroProps {
  onOpenPanel: () => void;
}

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

export default function Hero({ onOpenPanel }: HeroProps) {
  const bgRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [parchmentOpening, setParchmentOpening] = useState(false);

  useEffect(() => {
    const bg = bgRef.current;
    if (!bg) return;
    const onScroll = () => {
      if (bg) bg.style.transform = `translateY(${window.scrollY * 0.18}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleParchmentClick() {
    if (parchmentOpening) return;
    setParchmentOpening(true);
    setTimeout(() => router.push("/contact"), 220);
  }

  return (
    <section className="hero">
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

      {/* ── Parchment — lien vers /contact ── */}
      <div
        className={`parchment-hotspot${parchmentOpening ? " opening" : ""}`}
        onClick={handleParchmentClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleParchmentClick();
          }
        }}
        role="button"
        tabIndex={0}
        aria-label="Aller à la page contact"
        data-cursor="contact"
      >
        <div className="parchment-halo" aria-hidden="true" />
        <Image
          src="/parchment.png"
          alt=""
          width={90}
          height={110}
          className="parchment-img"
          priority
        />
      </div>

      {/* ── Character — cliquable, avec idle animation ── */}
      <div
        className="character-hotspot"
        data-cursor="profil"
        onClick={onOpenPanel}
        role="button"
        aria-label="Ouvrir le profil"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && onOpenPanel()}
      >
        <Image
          src="/character.png"
          alt="personnage encapuchonné"
          width={200}
          height={220}
          className="character-img"
          priority
        />
      </div>

      {/* ── Title & subtitle ── */}
      <h1 className="serif-title">
        MOHIEDDINE
        <br />
        HAMOUDI
      </h1>
      <p>
        Élève ingénieur en Technologies de l&apos;Information pour la Santé.
        L&apos;histoire de trois projets que j&apos;ai construits, de zéro
        jusqu&apos;à la mise en ligne.
      </p>

      <div className="scroll-hint">
        <span>scroll</span>
        <span className="line" />
      </div>
    </section>
  );
}
