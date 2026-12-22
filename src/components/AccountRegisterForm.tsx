"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

const ACCOUNT_STORAGE_KEY = "jina-demo-account";

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function AccountRegisterForm() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<{ type: "error" | "success"; text: string } | null>(null);
  const [created, setCreated] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!firstName.trim() || !lastName.trim()) {
      setMessage({ type: "error", text: "Please enter your first and last name." });
      return;
    }
    if (!email.trim() || !isValidEmail(email)) {
      setMessage({ type: "error", text: "Please enter a valid email address." });
      return;
    }
    if (password.length < 6) {
      setMessage({ type: "error", text: "Password must be at least 6 characters long." });
      return;
    }
    const account = {
      email: email.trim(),
      name: `${firstName.trim()} ${lastName.trim()}`,
      signedInAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(account));
    } catch {
      // ignore quota
    }
    setCreated(true);
    setPassword("");
    setMessage({
      type: "success",
      text: `Welcome, ${firstName.trim()}! Your local demo account is ready and signed in.`,
    });
  };

  if (created) {
    return (
      <div
        style={{
          padding: 20,
          borderRadius: 12,
          background: "#ffffff",
          border: "1px solid #e6dccd",
          textAlign: "center",
        }}
        role="status"
      >
        <p
          style={{
            margin: "0 0 18px",
            fontFamily: 'var(--font-accent), "Inter", sans-serif',
            fontSize: "0.9rem",
            color: "#215b24",
            fontWeight: 500,
          }}
        >
          {message?.text}
        </p>
        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
          <Link
            href="/account/login"
            style={{
              padding: "11px 24px",
              borderRadius: 999,
              background: "#841413",
              color: "#ffffff",
              fontFamily: 'var(--font-accent), "Inter", sans-serif',
              fontSize: "0.88rem",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Go to my account
          </Link>
          <Link
            href="/collections/shop-all"
            style={{
              padding: "11px 24px",
              borderRadius: 999,
              border: "1.5px solid #841413",
              color: "#841413",
              fontFamily: 'var(--font-accent), "Inter", sans-serif',
              fontSize: "0.88rem",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Shop now
          </Link>
        </div>
      </div>
    );
  }

  const inputStyle = {
    height: 44,
    padding: "0 14px",
    borderRadius: 8,
    border: "1px solid #d4ccc0",
    background: "#ffffff",
    fontFamily: 'var(--font-accent), "Inter", sans-serif',
    fontSize: "0.92rem",
  };

  const labelStyle = {
    fontFamily: 'var(--font-accent), "Inter", sans-serif',
    fontSize: "0.82rem",
    fontWeight: 600,
    color: "#333333",
  };

  return (
    <form className="account-form" onSubmit={onSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div className="account-form__row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div className="account-form__field" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <label htmlFor="register-first-name" style={labelStyle}>
            First name
          </label>
          <input
            id="register-first-name"
            name="first_name"
            autoComplete="given-name"
            value={firstName}
            onChange={(event) => setFirstName(event.target.value)}
            required
            style={inputStyle}
          />
        </div>
        <div className="account-form__field" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <label htmlFor="register-last-name" style={labelStyle}>
            Last name
          </label>
          <input
            id="register-last-name"
            name="last_name"
            autoComplete="family-name"
            value={lastName}
            onChange={(event) => setLastName(event.target.value)}
            required
            style={inputStyle}
          />
        </div>
      </div>
      <div className="account-form__field" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <label htmlFor="register-email" style={labelStyle}>
          Email
        </label>
        <input
          id="register-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          style={inputStyle}
        />
      </div>
      <div className="account-form__field" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <label htmlFor="register-password" style={labelStyle}>
          Password
        </label>
        <input
          id="register-password"
          name="password"
          type="password"
          autoComplete="new-password"
          placeholder="Minimum 6 characters"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
          style={inputStyle}
        />
      </div>
      {message ? (
        <p
          role="status"
          style={{
            margin: 0,
            padding: "9px 12px",
            borderRadius: 8,
            background: message.type === "error" ? "#fdf2f2" : "#eef7ee",
            color: message.type === "error" ? "#b42318" : "#215b24",
            fontFamily: 'var(--font-accent), "Inter", sans-serif',
            fontSize: "0.82rem",
          }}
        >
          {message.text}
        </p>
      ) : null}
      <button
        type="submit"
        className="button button-primary account-form__submit"
        style={{
          height: 46,
          borderRadius: 999,
          border: "none",
          background: "#841413",
          color: "#ffffff",
          fontFamily: 'var(--font-accent), "Inter", sans-serif',
          fontSize: "0.92rem",
          fontWeight: 600,
          cursor: "pointer",
          marginTop: 4,
        }}
      >
        Create account
      </button>
      <p
        className="account-form__switch"
        style={{
          margin: "4px 0 0",
          textAlign: "center",
          fontFamily: 'var(--font-accent), "Inter", sans-serif',
          fontSize: "0.85rem",
          color: "#555555",
        }}
      >
        Already have an account?{" "}
        <Link href="/account/login" style={{ color: "#841413", fontWeight: 600 }}>
          Sign in
        </Link>
      </p>
    </form>
  );
}
