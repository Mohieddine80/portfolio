"use client";

import { useState } from "react";
import Link from "next/link";
import AnimatedSky from "@/components/AnimatedSky";
import CustomCursor from "@/components/CustomCursor";

type Status = "idle" | "sending" | "success" | "error";

export default function Contact() {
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

      <main className="contact-page">
        <Link href="/" className="contact-back mono">
          ← retour
        </Link>

        <div className="contact-card">
          <div className="chapter-tag">contact</div>
          <h1 className="serif-title contact-title">Écris-moi</h1>
          <p className="contact-sub">
            Une idée, une opportunité, une question — je réponds à tout.
          </p>

          {status === "success" ? (
            <div className="contact-success">
              <p>Message envoyé. À bientôt !</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label className="mono" htmlFor="name">
                  nom
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  autoComplete="name"
                  placeholder="Ton prénom"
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
                  placeholder="ton@email.com"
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
                  placeholder="Dis-moi tout."
                />
              </div>

              {status === "error" && (
                <p className="contact-error mono">
                  Envoi échoué — réessaie ou contacte-moi directement.
                </p>
              )}

              <button
                type="submit"
                className="contact-submit mono"
                disabled={status === "sending"}
                data-cursor="envoyer"
              >
                {status === "sending" ? "envoi…" : "envoyer →"}
              </button>
            </form>
          )}
          <hr className="contact-divider" />
          <p className="contact-fallback">
            Si le formulaire ne fonctionne pas, écris-moi directement :{" "}
            <span className="contact-fallback-mail">mohieddine.hamoudi@gmail.com</span>
          </p>
        </div>
      </main>
    </>
  );
}
