"use client";

import { useState, type FormEvent } from "react";
import type { FooterConfig } from "@/lib/footer";

type FooterNewsletterProps = {
  config: FooterConfig["newsletter"];
};

export function FooterNewsletter({ config }: FooterNewsletterProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState<string | null>(null);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null);
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      setMessage("Enter a valid email address.");
      return;
    }
    setStatus("submitting");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });
      const payload = (await response.json()) as { success?: boolean; message?: string };
      if (!response.ok || !payload.success) {
        setStatus("error");
        setMessage(payload.message ?? "Could not sign up. Try again.");
        return;
      }
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Could not sign up. Check your connection.");
    }
  };

  if (status === "success") {
    return (
      <p className="footer-newsletter__success" role="status">
        {config.successMessage}
      </p>
    );
  }

  return (
    <form className="footer-newsletter" onSubmit={onSubmit} noValidate>
      <label className="visually-hidden" htmlFor="footer-newsletter-email">
        Email address
      </label>
      <div className="footer-newsletter__row">
        <input
          id="footer-newsletter-email"
          type="email"
          name="contact[email]"
          autoComplete="email"
          placeholder={config.placeholder || "Email address"}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="footer-newsletter__input"
          required
        />
        <button type="submit" className="footer-newsletter__button" disabled={status === "submitting"}>
          {status === "submitting" ? "…" : config.buttonLabel || "Sign up"}
        </button>
      </div>
      {message ? (
        <p className="footer-newsletter__error" role="alert">
          {message}
        </p>
      ) : null}
    </form>
  );
}
