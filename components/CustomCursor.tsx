"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor({ modalOpen }: { modalOpen?: boolean }) {
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (modalOpen) return;
    dotRef.current?.classList.remove("active");
    const lbl = labelRef.current;
    if (lbl) { lbl.classList.remove("show"); lbl.textContent = ""; }
  }, [modalOpen]);

  useEffect(() => {
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!dot || !label) return;

    let mx = innerWidth / 2;
    let my = innerHeight / 2;
    let cx = mx;
    let cy = my;
    let rafId: number;

    const onMouseMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    window.addEventListener("mousemove", onMouseMove);

    function raf() {
      cx += (mx - cx) * 0.18;
      cy += (my - cy) * 0.18;
      dot!.style.left = cx + "px";
      dot!.style.top = cy + "px";
      label!.style.left = cx + "px";
      label!.style.top = cy + "px";
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Attach hover effects to all [data-cursor] elements (and future ones via delegation)
    const handleMouseEnter = (e: Event) => {
      const el = e.currentTarget as HTMLElement;
      const txt = el.dataset.cursor || "";
      dot!.classList.add("active");
      label!.textContent = txt;
      label!.classList.add("show");
    };
    const handleMouseLeave = () => {
      dot!.classList.remove("active");
      label!.classList.remove("show");
    };

    // Use event delegation on document
    const delegatedEnter = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("[data-cursor]") as HTMLElement | null;
      if (target) handleMouseEnter({ currentTarget: target } as unknown as Event);
    };
    const delegatedLeave = (e: MouseEvent) => {
      const from = e.relatedTarget as HTMLElement | null;
      const target = (e.target as HTMLElement).closest("[data-cursor]") as HTMLElement | null;
      if (target && (!from || !target.contains(from))) handleMouseLeave();
    };

    document.addEventListener("mouseover", delegatedEnter);
    document.addEventListener("mouseout", delegatedLeave);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", delegatedEnter);
      document.removeEventListener("mouseout", delegatedLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div className="cursor-dot" ref={dotRef} />
      <div className="cursor-label mono" ref={labelRef} />
    </>
  );
}
