"use client";

import { useEffect, useRef } from "react";

const SKY_STOPS = [
  { p: 0,    c1: [243, 217, 201] as [number,number,number], c2: [217, 211, 232] as [number,number,number] },
  { p: 0.45, c1: [125, 108, 163] as [number,number,number], c2: [71,  60,  102] as [number,number,number] },
  { p: 1,    c1: [17,  16,  28]  as [number,number,number], c2: [29,  24,  48]  as [number,number,number] },
];

const STAR_COUNT = 30;

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function lerpColor(c1: [number, number, number], c2: [number, number, number], t: number) {
  return [
    Math.round(lerp(c1[0], c2[0], t)),
    Math.round(lerp(c1[1], c2[1], t)),
    Math.round(lerp(c1[2], c2[2], t)),
  ] as [number, number, number];
}

export default function AnimatedSky() {
  const skyRef = useRef<HTMLDivElement>(null);
  const starsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const skyEl = skyRef.current;
    const starsEl = starsRef.current;
    if (!skyEl || !starsEl) return;

    // Create stars
    const stars: HTMLDivElement[] = [];
    for (let i = 0; i < STAR_COUNT; i++) {
      const s = document.createElement("div");
      s.className = "star";
      s.style.left = Math.random() * 100 + "%";
      s.style.top = Math.random() * 100 + "%";
      starsEl.appendChild(s);
      stars.push(s);
    }

    function onScroll() {
      const max = document.body.scrollHeight - innerHeight;
      const t = Math.min(Math.max(window.scrollY / max, 0), 1);

      let seg = 0;
      for (let i = 0; i < SKY_STOPS.length - 1; i++) {
        if (t >= SKY_STOPS[i].p) seg = i;
      }
      const a = SKY_STOPS[seg];
      const b = SKY_STOPS[seg + 1];
      const localT = (t - a.p) / (b.p - a.p);
      const top = lerpColor(a.c1, b.c1, localT);
      const bot = lerpColor(a.c2, b.c2, localT);

      if (skyEl) {
        skyEl.style.background = `linear-gradient(180deg,rgb(${top[0]},${top[1]},${top[2]}),rgb(${bot[0]},${bot[1]},${bot[2]}))`;
      }

      stars.forEach((s) => {
        s.style.opacity = String(Math.min(t * 1.6, 0.9));
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      stars.forEach((s) => s.remove());
    };
  }, []);

  return (
    <>
      <div id="sky" ref={skyRef} />
      <div id="stars" ref={starsRef} />
    </>
  );
}
