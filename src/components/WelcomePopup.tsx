"use client";

import { useCallback, useEffect, useState } from "react";
import { IconClose, IconSparkles } from "@/components/icons/ThemeIcons";
import { useShop } from "@/components/ShopProvider";

const STORAGE_KEY = "jina-welcome-dismissed";
const PROMO_CODE = "FIRSTORDER25";

export function WelcomePopup() {
  const { showToast } = useShop();
  const [open, setOpen] = useState(false);

  const dismiss = useCallback(() => {
    setOpen(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, []);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = window.localStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      dismissed = true;
    }
    if (dismissed) {
      return;
    }
    const timer = window.setTimeout(() => setOpen(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        dismiss();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [dismiss, open]);

  const handleCopyAndShop = useCallback(async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PROMO_CODE);
      } else {
        const input = document.createElement("input");
        input.value = PROMO_CODE;
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
    } catch {
      // Still show confirmation toast and dismiss
    }
    showToast(`Code ${PROMO_CODE} copied!`);
    dismiss();
  }, [dismiss, showToast]);

  if (!open) {
    return null;
  }

  return (
    <div
      className="welcome-popup"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-popup-title"
    >
      <button
        type="button"
        className="welcome-popup__backdrop"
        aria-label="Close welcome offer"
        onClick={dismiss}
      />
      <div className="welcome-popup__card">
        <button
          type="button"
          className="welcome-popup__close"
          aria-label="Close welcome popup"
          onClick={dismiss}
        >
          <IconClose size={16} />
        </button>

        <div className="welcome-popup__accent" aria-hidden />
        <div className="welcome-popup__icon" aria-hidden>
          <IconSparkles size={22} />
        </div>
        <p className="welcome-popup__eyebrow">Exclusive Welcome Gift</p>
        <h2 id="welcome-popup-title" className="welcome-popup__title">
          Welcome to Jina Fashion Hub!
        </h2>
        <p className="welcome-popup__subtitle">
          Get <strong>25% off</strong> on your first order
        </p>

        <div className="welcome-popup__code-box" aria-label={`Promo code ${PROMO_CODE}`}>
          <span className="welcome-popup__code-label">Use Code</span>
          <span className="welcome-popup__code">{PROMO_CODE}</span>
        </div>

        <button
          type="button"
          className="welcome-popup__cta"
          onClick={handleCopyAndShop}
        >
          Copy &amp; Shop
        </button>

        <button type="button" className="welcome-popup__skip" onClick={dismiss}>
          No thanks, continue browsing
        </button>
      </div>
    </div>
  );
}
