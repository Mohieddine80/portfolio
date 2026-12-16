"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLang } from "@/lib/i18n";

export interface ChapterMedia {
  type: "image" | "video";
  src: string;
  alt: string;
}

export interface ChapterModalData {
  tag: string;
  title: string;
  stack: string[];
  media: ChapterMedia[];
  liveUrl?: string;
  repoUrl?: string;
}

interface ProjectModalProps {
  chapter: ChapterModalData | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectModal({ chapter, isOpen, onClose }: ProjectModalProps) {
  const { t } = useLang();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [chapter]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const media = chapter?.media ?? [];
  const hasMany = media.length > 1;
  const current = media[activeIndex];

  return (
    <>
      <div
        className={`modal-overlay${isOpen ? " open" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <div className={`modal-wrap${isOpen ? " open" : ""}`} role="dialog" aria-modal="true" aria-label={chapter?.title}>
        {chapter && (
          <div className="modal">
            <button className="modal-close mono" onClick={onClose} data-cursor={t({ fr: "fermer", en: "close" })}>
              {t({ fr: "fermer ✕", en: "close ✕" })}
            </button>

            <div className="chapter-tag">{chapter.tag}</div>
            <h2 className="serif-title modal-title">{chapter.title}</h2>

            {media.length === 0 ? (
              <div className="modal-placeholder mono">{t({ fr: "captures bientôt disponibles", en: "screenshots coming soon" })}</div>
            ) : (
              <div className="modal-gallery-wrap">
                <div className="modal-gallery-single">
                  {current.type === "video" ? (
                    <video
                      key={current.src}
                      src={current.src}
                      controls
                      playsInline
                      preload="metadata"
                      className="modal-video"
                      aria-label={current.alt}
                    />
                  ) : (
                    <div className="modal-img-wrap">
                      <Image
                        src={current.src}
                        alt={current.alt}
                        fill
                        style={{ objectFit: "contain" }}
                        sizes="(max-width: 768px) 92vw, 720px"
                      />
                    </div>
                  )}

                  {hasMany && (
                    <>
                      <button
                        className="gallery-arrow gallery-arrow--left mono"
                        onClick={() => setActiveIndex((i) => i - 1)}
                        disabled={activeIndex === 0}
                        aria-label={t({ fr: "Média précédent", en: "Previous media" })}
                        data-cursor="‹"
                      >
                        ‹
                      </button>
                      <button
                        className="gallery-arrow gallery-arrow--right mono"
                        onClick={() => setActiveIndex((i) => i + 1)}
                        disabled={activeIndex === media.length - 1}
                        aria-label={t({ fr: "Média suivant", en: "Next media" })}
                        data-cursor="›"
                      >
                        ›
                      </button>
                    </>
                  )}
                </div>

                {hasMany && (
                  <div className="gallery-dots" aria-hidden="true">
                    {media.map((_, i) => (
                      <button
                        key={i}
                        className={`gallery-dot${i === activeIndex ? " gallery-dot--active" : ""}`}
                        onClick={() => setActiveIndex(i)}
                        aria-label={`${t({ fr: "Média", en: "Media" })} ${i + 1}`}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="stack modal-stack">
              {chapter.stack.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>

            {(chapter.liveUrl || chapter.repoUrl) && (
              <div className="modal-footer">
                {chapter.liveUrl && (
                  <a
                    href={chapter.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modal-link mono"
                    data-cursor={t({ fr: "ouvrir", en: "open" })}
                  >
                    {t({ fr: "voir en ligne ↗", en: "view live ↗" })}
                  </a>
                )}
                {chapter.repoUrl && (
                  <a
                    href={chapter.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modal-link modal-link--outline mono"
                    data-cursor={t({ fr: "ouvrir", en: "open" })}
                  >
                    {t({ fr: "voir le code ↗", en: "view code ↗" })}
                  </a>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
