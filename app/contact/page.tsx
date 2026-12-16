"use client";

import { useState } from "react";
import Link from "next/link";
import AnimatedSky from "@/components/AnimatedSky";
import CustomCursor from "@/components/CustomCursor";
import LangSwitch from "@/components/LangSwitch";
import { useLang } from "@/lib/i18n";

type Status = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const { t } = useLang();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message }),
    });

    setStatus(res.ok ? "success" : "error");
  }

  return (
    <>
      <AnimatedSky />
      <CustomCursor />
      <LangSwitch alone />

      <main className="contact-page">
        <Link href="/" className="contact-back mono">
          {t({ fr: "← retour", en: "← back" })}
        </Link>

        <div className="contact-card">
          <div className="chapter-tag">contact</div>
          <h1 className="serif-title contact-title">{t({ fr: "Écris-moi", en: "Get in touch" })}</h1>
          <p className="contact-sub">
            {t({ fr: "Une idée, une opportunité, une question — je réponds à tout.", en: "An idea, an opportunity, a question — I answer everything." })}
          </p>

          {status === "success" ? (
            <div className="contact-success">
              <p>{t({ fr: "Message envoyé. À bientôt !", en: "Message sent. Talk soon!" })}</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label className="mono" htmlFor="name">
                  {t({ fr: "nom", en: "name" })}
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  autoComplete="name"
                  placeholder={t({ fr: "Ton prénom", en: "Your first name" })}
                />
              </div>

              <div className="field">
                <label className="mono" htmlFor="email">
                  email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  placeholder={t({ fr: "ton@email.com", en: "you@email.com" })}
                />
              </div>

              <div className="field">
                <label className="mono" htmlFor="message">
                  message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  placeholder={t({ fr: "Dis-moi tout.", en: "Tell me everything." })}
                />
              </div>

              {status === "error" && (
                <p className="contact-error mono">
                  {t({ fr: "Envoi échoué — réessaie ou contacte-moi directement.", en: "Sending failed — try again or email me directly." })}
                </p>
              )}

              <button
                type="submit"
                className="contact-submit mono"
                disabled={status === "sending"}
                data-cursor={t({ fr: "envoyer", en: "send" })}
              >
                {status === "sending" ? t({ fr: "envoi…", en: "sending…" }) : t({ fr: "envoyer →", en: "send →" })}
              </button>
            </form>
          )}
          <hr className="contact-divider" />
          <p className="contact-fallback">
            {t({ fr: "Si le formulaire ne fonctionne pas, écris-moi directement :", en: "If the form is not working, email me directly:" })}{" "}
            <span className="contact-fallback-mail">mohieddine.hamoudi@gmail.com</span>
          </p>
        </div>
      </main>
    </>
  );
}
