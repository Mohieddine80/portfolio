"use client";

import { useEffect, useRef } from "react";
import { useLang } from "@/lib/i18n";
import NextButton from "@/components/NextButton";

interface ChapterProps {
  id: string;
  next?: { id: string; label: string };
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
  id,
  next,
  tag,
  title,
  body,
  stack,
  ctaLabel,
  reverse = false,
  illustration,
  onCta,
}: ChapterProps) {
  const { t } = useLang();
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
    <section className="chapter" id={id} data-tag={tag} ref={sectionRef}>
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
            {t({ fr: "voir le chapitre", en: "view chapter" })}
          </button>
        </div>
        <div className="illus">{illustration}</div>
      </div>
      {next && <NextButton targetId={next.id} label={next.label} />}
    </section>
  );
}
