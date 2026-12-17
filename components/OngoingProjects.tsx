"use client";

import { useEffect, useRef } from "react";
import { useLang } from "@/lib/i18n";
import PhaseTrack, { type PhaseStep } from "@/components/PhaseTrack";
import EssorSchema from "@/components/illustrations/EssorSchema";
import GaitViewer from "@/components/illustrations/GaitViewer";
import NextButton from "@/components/NextButton";

const ESSOR_STEPS: PhaseStep[] = [
  { label: { fr: "idée", en: "idea" }, state: "done" },
  { label: { fr: "conception", en: "design" }, state: "done" },
  { label: { fr: "prototypage", en: "prototyping" }, state: "now" },
  { label: { fr: "tests terrain", en: "field tests" }, state: "next" },
  { label: { fr: "appli & staff", en: "app & staff" }, state: "next" },
];

const MEMOIRE_STEPS: PhaseStep[] = [
  { label: { fr: "acquisitions sur tapis", en: "treadmill recordings" }, state: "done" },
  {
    label: {
      fr: "bibliographie et comparaison avec d'autres études (sujets sains et fatigués)",
      en: "literature review and comparison with other studies (healthy and fatigued subjects)",
    },
    state: "now",
  },
  { label: { fr: "traitement des données", en: "data processing" }, state: "next" },
  { label: { fr: "rédaction", en: "writing" }, state: "next" },
];

// Fait apparaître un bloc quand il entre à l'écran.
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && el.classList.add("in-view")),
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

export default function OngoingProjects({ nextId, nextLabel }: { nextId: string; nextLabel: string }) {
  const { t } = useLang();
  const essorRef = useReveal<HTMLElement>();
  const memoRef = useReveal<HTMLElement>();

  return (
    <section className="ongoing" id="en-cours">
      <header className="ongoing-head">
        <div className="chapter-tag">{t({ fr: "en ce moment", en: "right now" })}</div>
        <h2 className="serif-title">{t({ fr: "Mes projets en cours", en: "What I'm working on" })}</h2>
        <p>
          {t({
            fr: "Deux projets qui avancent chaque semaine, entre la santé et la performance sportive.",
            en: "Two projects moving forward every week, between health and sports performance.",
          })}
        </p>
      </header>

      <article className="ongoing-project ongoing-project--stack" ref={essorRef}>
        <div className="ongoing-text">
          <div className="chapter-tag">{t({ fr: "projet perso — ESSOR", en: "personal project — ESSOR" })}</div>
          <h3 className="serif-title">ESSOR</h3>
          <p>
            {t({
              fr: "Un équipement connecté pour les footballeurs, et les sportifs en général. Un boîtier amovible, glissé en haut du dos d'un maillot de compression, enregistre l'effort de chaque joueur pendant le match. Après le match, les données passent par une appli et le cloud jusqu'au tableau de bord des préparateurs physiques. Essor, comme l'élan qui fait progresser.",
              en: "Connected gear for footballers, and athletes in general. A removable pod, held at the top of the back of a compression shirt, records each player's effort during the match. Afterwards, the data travels through an app and the cloud to the fitness coaches' dashboard. Essor is French for a rise, the drive that makes you progress.",
            })}
          </p>
          <PhaseTrack steps={ESSOR_STEPS} />
          <p className="ongoing-note mono">
            {t({
              fr: "premiers composants commandés · survole ou touche le schéma",
              en: "first components ordered · hover or tap the diagram",
            })}
          </p>
        </div>
        <EssorSchema />
      </article>

      <article className="ongoing-project ongoing-project--reverse" ref={memoRef}>
        <div className="ongoing-text">
          <div className="chapter-tag">{t({ fr: "mémoire — biomécanique", en: "thesis — biomechanics" })}</div>
          <h3 className="serif-title">
            {t({
              fr: "Marche, transition marche-course et course",
              en: "Walking, walk-to-run transition and running",
            })}
          </h3>
          <p>
            {t({
              fr: "Un travail de groupe sur la façon dont le corps passe de la marche à la course, et inversement. Sur tapis de course, on enregistre l'activité électrique de huit muscles des jambes (l'EMG), les paramètres de la foulée et la pression sous les pieds, pour les comparer ensuite aux études menées sur des sujets sains et fatigués.",
              en: "A group project on how the body switches from walking to running, and back. On a treadmill, we record the electrical activity of eight leg muscles (EMG), stride parameters and the pressure under the feet, then compare them with studies on healthy and fatigued subjects.",
            })}
          </p>
          <PhaseTrack steps={MEMOIRE_STEPS} />
          <div className="stack">
            <span>emg</span>
            <span>{t({ fr: "biomécanique", en: "biomechanics" })}</span>
            <span>{t({ fr: "foulée", en: "stride" })}</span>
          </div>
        </div>
        <GaitViewer />
      </article>

      <NextButton targetId={nextId} label={nextLabel} />
    </section>
  );
}
