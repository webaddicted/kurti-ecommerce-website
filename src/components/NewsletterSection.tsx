"use client";

import { useState, type FormEvent } from "react";
import { IconArrowRight, IconCheck } from "@/components/icons/ThemeIcons";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState<string | null>(null);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null);
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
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
        setMessage(payload.message ?? "Could not subscribe. Please try again.");
        return;
      }
      setStatus("success");
      setEmail("");
      setMessage("Thank you for subscribing! Check your inbox for exclusive offers.");
    } catch {
      setStatus("error");
      setMessage("Could not subscribe. Check your connection and try again.");
    }
  };

  return (
    <section className="newsletter-section" aria-labelledby="newsletter-section-heading">
      <div className="page-width newsletter-section__inner">
        <h2 id="newsletter-section-heading" className="newsletter-section__title">
          Subscribe to our emails
        </h2>
        <p className="newsletter-section__subtitle">
          Be the first to know about new collections and special offers.
        </p>

        {status === "success" ? (
          <p className="newsletter-section__success" role="status">
            <IconCheck size={16} />
            <span>{message}</span>
          </p>
        ) : (
          <form className="newsletter-section__form" onSubmit={onSubmit} noValidate>
            <label className="visually-hidden" htmlFor="newsletter-section-email">
              Email address
            </label>
            <div className="newsletter-section__input-wrap">
              <input
                id="newsletter-section-email"
                type="email"
                autoComplete="email"
                placeholder="Email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
              <button
                type="submit"
                className="newsletter-section__submit"
                aria-label="Subscribe"
                disabled={status === "submitting"}
              >
                <IconArrowRight size={18} />
              </button>
            </div>
            {message && status === "error" ? (
              <p className="newsletter-section__error" role="alert">
                {message}
              </p>
            ) : null}
          </form>
        )}
      </div>
    </section>
  );
}
