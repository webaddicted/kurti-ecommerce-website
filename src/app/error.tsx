"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error("Route error boundary caught:", error);
  }, [error]);

  return (
    <main
      style={{
        minHeight: "65vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "48px 20px",
        background: "#ffffff",
      }}
    >
      <div
        style={{
          maxWidth: 520,
          width: "100%",
          textAlign: "center",
          padding: "40px 28px",
          borderRadius: 16,
          background: "#faf7f2",
          border: "1px solid #ece3d4",
          boxShadow: "0 8px 24px rgba(132, 20, 19, 0.06)",
        }}
      >
        <p
          style={{
            margin: "0 0 8px",
            fontFamily: 'var(--font-accent), "Inter", sans-serif',
            fontSize: "0.78rem",
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#c9a227",
          }}
        >
          Unexpected Error
        </p>
        <h1
          style={{
            margin: "0 0 12px",
            fontFamily: 'var(--font-heading), "Playfair Display", Georgia, serif',
            fontSize: "2rem",
            fontWeight: 600,
            color: "#841413",
          }}
        >
          Something went wrong
        </h1>
        <p
          style={{
            margin: "0 0 24px",
            fontFamily: 'var(--font-body), "Noto Serif", Georgia, serif',
            fontSize: "0.95rem",
            lineHeight: 1.6,
            color: "#555555",
          }}
        >
          We ran into a temporary issue loading this page. Please try again or return to the
          homepage.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
          <button
            type="button"
            onClick={() => retry()}
            style={{
              padding: "12px 28px",
              borderRadius: 999,
              border: "none",
              background: "#841413",
              color: "#ffffff",
              fontFamily: 'var(--font-accent), "Inter", sans-serif',
              fontSize: "0.9rem",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Try again
          </button>
          <Link
            href="/"
            style={{
              padding: "12px 28px",
              borderRadius: 999,
              border: "1.5px solid #841413",
              color: "#841413",
              background: "#ffffff",
              fontFamily: 'var(--font-accent), "Inter", sans-serif',
              fontSize: "0.9rem",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Go home
          </Link>
        </div>
      </div>
    </main>
  );
}
