"use client";

import { useLang } from "@/lib/i18n";

export default function Ending() {
  const { lang, t } = useLang();
  const open = t({ fr: "ouvrir", en: "open" });

  return (
    <section className="ending" id="suite">
      <div className="chapter-tag">{t({ fr: "chapitre 04 — la suite", en: "chapter 04 — what's next" })}</div>
      {lang === "fr" ? (
        <h2 className="serif-title">
          La suite
          <br />
          s&apos;écrit maintenant.
        </h2>
      ) : (
        <h2 className="serif-title">
          The next chapter
          <br />
          is being written now.
        </h2>
      )}
      <p>
        {t({
          fr: "ESSOR et mon mémoire avancent chaque semaine. Je cherche une alternance à partir de septembre 2027, en santé numérique ou en performance sportive : parlons-en.",
          en: "ESSOR and my thesis move forward every week. I'm looking for a work-study position starting September 2027, in digital health or sports performance: let's talk.",
        })}
      </p>
      <div className="ending-links">
        <a href="/contact" data-cursor={open}>
          mail
        </a>
        <a href="https://www.linkedin.com/in/mohieddine-hamoudi" target="_blank" rel="noreferrer" data-cursor={open}>
          linkedin
        </a>
        <a href="https://github.com/Mohieddine80/" target="_blank" rel="noreferrer" data-cursor={open}>
          github
        </a>
      </div>
    </section>
  );
}
