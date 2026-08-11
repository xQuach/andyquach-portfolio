"use client";

import { useState } from "react";

/**
 * No backend: composes a pre-filled email. Swap the submit handler for a
 * Formspree (or equivalent) POST when an endpoint exists.
 */
export default function ContactForm() {
  const [status, setStatus] = useState("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (data.get("company_website")) return; // honeypot

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const url = String(data.get("url") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setStatus("Please add your name, email, and a message.");
      return;
    }

    const body = `From: ${name} (${email})${url ? `\nLink: ${url}` : ""}\n\n${message}`;
    window.location.href =
      `mailto:andy@andyquach.com?subject=${encodeURIComponent(`Website enquiry from ${name}`)}` +
      `&body=${encodeURIComponent(body)}`;
    setStatus("Opening your email client.");
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <input className="hp" type="text" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="field">
        <label htmlFor="f-name">Name</label>
        <input id="f-name" name="name" type="text" required />
      </div>
      <div className="field">
        <label htmlFor="f-email">Email</label>
        <input id="f-email" name="email" type="email" required />
      </div>
      <div className="field">
        <label htmlFor="f-url">Website or deck (optional)</label>
        <input id="f-url" name="url" type="url" placeholder="https://" />
      </div>
      <div className="field">
        <label htmlFor="f-message">Message</label>
        <textarea id="f-message" name="message" rows={5} required />
      </div>

      <div className="form-actions">
        <button type="submit" className="pill pill-solid">
          Send message
        </button>
        <p className="form-status" role="status">
          {status}
        </p>
      </div>
    </form>
  );
}
