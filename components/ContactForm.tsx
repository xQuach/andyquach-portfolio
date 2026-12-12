"use client";

import { useState } from "react";

/**
 * Posts to Formspree. The endpoint is not a secret: it ships in the client
 * bundle by design, so it lives here rather than in an env var, and
 * NEXT_PUBLIC_FORMSPREE_ENDPOINT can still override it per environment.
 *
 * No email address appears anywhere on the site. Every comparable operator
 * site routes contact through a form or a booking link instead, and a
 * plain-text address on a public page only ever gets harvested.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ?? "https://formspree.io/f/xeajgagn";

type Status = { kind: "idle" | "sending" | "sent" | "error"; message?: string };

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (data.get("company_website")) return; // honeypot

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const url = String(data.get("url") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setStatus({ kind: "error", message: "Please add your name, email, and a message." });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });

      if (res.ok) {
        form.reset();
        setStatus({ kind: "sent", message: "Thanks, that's with me. I'll come back to you." });
        return;
      }

      const detail = await res.json().catch(() => null);
      setStatus({
        kind: "error",
        message:
          detail?.errors?.[0]?.message ??
          "That didn't send. Try again, or reach me on LinkedIn.",
      });
    } catch {
      setStatus({
        kind: "error",
        message: "That didn't send. Try again, or reach me on LinkedIn.",
      });
    }
  }

  const sending = status.kind === "sending";

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <input className="hp" type="text" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="field-row">
        <div className="field">
          <label htmlFor="f-name">Name</label>
          <input id="f-name" name="name" type="text" required disabled={sending} />
        </div>
        <div className="field">
          <label htmlFor="f-email">Email</label>
          <input id="f-email" name="email" type="email" required disabled={sending} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="f-url">Website or deck (optional)</label>
        <input id="f-url" name="url" type="url" placeholder="https://" disabled={sending} />
      </div>
      <div className="field">
        <label htmlFor="f-message">Message</label>
        <textarea id="f-message" name="message" rows={5} required disabled={sending} />
      </div>

      <div className="form-actions">
        <button type="submit" className="pill pill-solid" disabled={sending}>
          {sending ? "Sending…" : "Send message"}
        </button>
        <p className={`form-status${status.kind === "error" ? " is-error" : ""}`} role="status" aria-live="polite">
          {status.message}
        </p>
      </div>
    </form>
  );
}
