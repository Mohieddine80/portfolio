"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useLang } from "@/lib/i18n";

// Parchemin « contact » : toujours visible en bas à droite, même en scrollant.
export default function ContactScroll() {
  const { t } = useLang();
  const router = useRouter();
  const [opening, setOpening] = useState(false);

  function handleClick() {
    if (opening) return;
    setOpening(true);
    setTimeout(() => router.push("/contact"), 220);
  }

  return (
    <div
      className={`parchment-hotspot${opening ? " opening" : ""}`}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={t({ fr: "Aller à la page contact", en: "Go to the contact page" })}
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
  );
}
