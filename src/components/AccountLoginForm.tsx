"use client";

import Link from "next/link";
import { useState, useSyncExternalStore, type FormEvent } from "react";
import { formatAddressShort, useAddresses } from "@/lib/address-store";

type DemoAccount = {
  email: string;
  name?: string;
  signedInAt: string;
};

const ACCOUNT_STORAGE_KEY = "jina-demo-account";
const ACCOUNT_EVENT = "jina-demo-account-change";

function subscribeAccount(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(ACCOUNT_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(ACCOUNT_EVENT, callback);
  };
}

function getAccountSnapshot(): string | null {
  try {
    return window.localStorage.getItem(ACCOUNT_STORAGE_KEY);
  } catch {
    return null;
  }
}

function getServerSnapshot(): string | null {
  return null;
}

function getHydratedSnapshot(): boolean {
  return true;
}

function getHydratedServerSnapshot(): boolean {
  return false;
}

const noopSubscribe = () => () => {};

function parseAccount(raw: string | null): DemoAccount | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as DemoAccount;
    if (parsed && typeof parsed.email === "string") {
      return parsed;
    }
  } catch {
    // ignore invalid storage
  }
  return null;
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function AccountLoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<{ type: "error" | "success"; text: string } | null>(null);
  const { addresses, selectedAddress } = useAddresses();
  const checkedStorage = useSyncExternalStore(
    noopSubscribe,
    getHydratedSnapshot,
    getHydratedServerSnapshot
  );
  const rawAccount = useSyncExternalStore(
    subscribeAccount,
    getAccountSnapshot,
    getServerSnapshot
  );
  const account = parseAccount(rawAccount);

  const handleSignOut = () => {
    try {
      window.localStorage.removeItem(ACCOUNT_STORAGE_KEY);
      window.dispatchEvent(new Event(ACCOUNT_EVENT));
    } catch {
      // ignore
    }
    setMessage({ type: "success", text: "You have been signed out." });
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !isValidEmail(trimmedEmail)) {
      setMessage({ type: "error", text: "Please enter a valid email address." });
      return;
    }
    if (password.length < 6) {
      setMessage({ type: "error", text: "Password must be at least 6 characters long." });
      return;
    }
    const nextAccount: DemoAccount = {
      email: trimmedEmail,
      name: trimmedEmail.split("@")[0],
      signedInAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(nextAccount));
      window.dispatchEvent(new Event(ACCOUNT_EVENT));
    } catch {
      // ignore quota
    }
    setPassword("");
    setMessage({ type: "success", text: "Signed in locally (demo account)." });
  };

  if (!checkedStorage) {
    return (
      <p style={{ textAlign: "center", fontFamily: 'var(--font-accent), "Inter", sans-serif', fontSize: "0.88rem", color: "#666666" }}>
        Loading account…
      </p>
    );
  }

  if (account) {
    return (
      <div
        style={{
          padding: 20,
          borderRadius: 12,
          background: "#ffffff",
          border: "1px solid #e6dccd",
          textAlign: "center",
        }}
      >
        <p
          style={{
            margin: "0 0 4px",
            fontFamily: 'var(--font-accent), "Inter", sans-serif',
            fontSize: "0.78rem",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            color: "#c9a227",
            fontWeight: 700,
          }}
        >
          Signed In
        </p>
        <h2
          style={{
            margin: "0 0 6px",
            fontFamily: 'var(--font-heading), "Playfair Display", Georgia, serif',
            fontSize: "1.4rem",
            color: "#841413",
          }}
        >
          Welcome back{account.name ? `, ${account.name}` : ""}!
        </h2>
        <p
          style={{
            margin: "0 0 20px",
            fontFamily: 'var(--font-accent), "Inter", sans-serif',
            fontSize: "0.88rem",
            color: "#555555",
          }}
        >
          {account.email}
        </p>
        <div
          style={{
            margin: "0 0 18px",
            padding: "12px 14px",
            borderRadius: 10,
            background: "#faf7f2",
            border: "1px solid #e6dccd",
            textAlign: "left",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 4 }}>
            <strong style={{ fontFamily: 'var(--font-accent), "Inter", sans-serif', fontSize: "0.8rem", color: "#841413" }}>
              Saved Addresses ({addresses.length})
            </strong>
            <Link
              href="/account/addresses"
              style={{
                fontFamily: 'var(--font-accent), "Inter", sans-serif',
                fontSize: "0.78rem",
                fontWeight: 600,
                color: "#841413",
              }}
            >
              {addresses.length > 0 ? "Manage / Change" : "+ Add Address"}
            </Link>
          </div>
          {selectedAddress ? (
            <p
              style={{
                margin: 0,
                fontFamily: 'var(--font-accent), "Inter", sans-serif',
                fontSize: "0.78rem",
                lineHeight: 1.45,
                color: "#4a4a4a",
              }}
            >
              <strong>{selectedAddress.label}</strong> — {selectedAddress.fullName},{" "}
              {formatAddressShort(selectedAddress)}
            </p>
          ) : (
            <p
              style={{
                margin: 0,
                fontFamily: 'var(--font-accent), "Inter", sans-serif',
                fontSize: "0.78rem",
                color: "#666666",
              }}
            >
              Add Home or Work addresses for quick selection during checkout.
            </p>
          )}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center", marginBottom: 16 }}>
          <Link
            href="/account/addresses"
            style={{
              padding: "10px 20px",
              borderRadius: 999,
              border: "1.5px solid #841413",
              background: "#faf7f2",
              color: "#841413",
              fontFamily: 'var(--font-accent), "Inter", sans-serif',
              fontSize: "0.85rem",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Addresses ({addresses.length})
          </Link>
          <Link
            href="/wishlist"
            style={{
              padding: "10px 20px",
              borderRadius: 999,
              border: "1.5px solid #841413",
              color: "#841413",
              fontFamily: 'var(--font-accent), "Inter", sans-serif',
              fontSize: "0.85rem",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            My Wishlist
          </Link>
          <Link
            href="/cart"
            style={{
              padding: "10px 20px",
              borderRadius: 999,
              background: "#000000",
              color: "#ffffff",
              fontFamily: 'var(--font-accent), "Inter", sans-serif',
              fontSize: "0.85rem",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            View Cart
          </Link>
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          style={{
            padding: "9px 22px",
            borderRadius: 999,
            border: "1px solid #d4ccc0",
            background: "#faf7f2",
            color: "#333333",
            fontFamily: 'var(--font-accent), "Inter", sans-serif',
            fontSize: "0.84rem",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Sign out
        </button>
      </div>
    );
  }

  return (
    <form className="account-form" onSubmit={onSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div className="account-form__field" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <label htmlFor="login-email" style={{ fontFamily: 'var(--font-accent), "Inter", sans-serif', fontSize: "0.82rem", fontWeight: 600, color: "#333333" }}>
          Email
        </label>
        <input
          id="login-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          style={{
            height: 44,
            padding: "0 14px",
            borderRadius: 8,
            border: "1px solid #d4ccc0",
            background: "#ffffff",
            fontFamily: 'var(--font-accent), "Inter", sans-serif',
            fontSize: "0.92rem",
          }}
        />
      </div>
      <div className="account-form__field" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <label htmlFor="login-password" style={{ fontFamily: 'var(--font-accent), "Inter", sans-serif', fontSize: "0.82rem", fontWeight: 600, color: "#333333" }}>
          Password
        </label>
        <input
          id="login-password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="Minimum 6 characters"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
          style={{
            height: 44,
            padding: "0 14px",
            borderRadius: 8,
            border: "1px solid #d4ccc0",
            background: "#ffffff",
            fontFamily: 'var(--font-accent), "Inter", sans-serif',
            fontSize: "0.92rem",
          }}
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
        Sign in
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
        New here?{" "}
        <Link href="/account/register" style={{ color: "#841413", fontWeight: 600 }}>
          Create account
        </Link>
      </p>
    </form>
  );
}
