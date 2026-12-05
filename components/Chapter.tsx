"use client";

import { useEffect, useRef } from "react";

interface ChapterProps {
  tag: string;
  title: string;
  body: string;
  stack: string[];
  ctaLabel: string;
  reverse?: boolean;
  illustration: React.ReactNode;
  onCta: () => void;
}

export default function Chapter({
  tag,
  title,
  body,
  stack,
  ctaLabel,
  reverse = false,
  illustration,
  onCta,
}: ChapterProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) el.classList.add("in-view");
        });
      },
      { threshold: 0.25 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="chapter" data-tag={tag} ref={sectionRef}>
      <div className={`chapter-inner${reverse ? " reverse" : ""}`}>
        <div className="chapter-text">
          <div className="chapter-tag">{tag}</div>
          <h2 className="serif-title">{title}</h2>
          <p>{body}</p>
          <div className="stack">
            {stack.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <button className="chapter-cta" data-cursor={ctaLabel} onClick={onCta}>
            voir le chapitre
          </button>
        </div>
        <div className="illus">{illustration}</div>
      </div>
    </section>
  );
}
