"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";

export interface NavItem {
  id: string;
  short: string;
  label: string;
}

// Navigation du récit : barre de progression en haut, rail de points à droite,
// et flèches ← → du clavier pour passer d'une section à l'autre.
export default function SectionNav({ items, locked }: { items: NavItem[]; locked: boolean }) {
  const { t } = useLang();
  const [active, setActive] = useState(items[0]?.id);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [items]);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (locked) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const i = items.findIndex((it) => it.id === active);
      const next = items[Math.max(0, Math.min(items.length - 1, i + (e.key === "ArrowRight" ? 1 : -1)))];
      if (next && next.id !== active) {
        e.preventDefault();
        document.getElementById(next.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [items, active, locked]);

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <>
      <div className="read-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <nav className="section-rail" aria-label={t({ fr: "Chapitres", en: "Chapters" })}>
        {items.map((it) => (
          <button
            key={it.id}
            className={`rail-item${it.id === active ? " is-active" : ""}`}
            onClick={() => go(it.id)}
            aria-current={it.id === active ? "true" : undefined}
          >
            <span className="rail-label mono">
              <b>{it.short}</b> {it.label}
            </span>
            <span className="rail-dot" />
          </button>
        ))}
        <span className="rail-hint mono">← →</span>
      </nav>
    </>
  );
}
