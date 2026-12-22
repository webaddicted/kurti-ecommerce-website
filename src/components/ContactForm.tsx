"use client";

import { useState, type FormEvent } from "react";
import type { ContactPageConfig } from "@/lib/contact";

type ContactFormProps = {
  config: ContactPageConfig;
};

type FormValues = {
  name: string;
  email: string;
  phone: string;
  body: string;
};

const emptyValues: FormValues = {
  name: "",
  email: "",
  phone: "",
  body: "",
};

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

const inputStyle = {
  width: "100%",
  padding: "12px 14px",
  borderRadius: 8,
  border: "1px solid #d4ccc0",
  background: "#ffffff",
  color: "#1f1f1f",
  fontFamily: 'var(--font-accent), "Inter", sans-serif',
  fontSize: "0.94rem",
};

const errorStyle = {
  margin: "4px 0 0",
  fontFamily: 'var(--font-accent), "Inter", sans-serif',
  fontSize: "0.78rem",
  color: "#b42318",
};

export function ContactForm({ config }: ContactFormProps) {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) {
        return prev;
      }
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormValues, string>> = {};
    if (config.fields.name.required && !values.name.trim()) {
      next.name = "Name is required.";
    }
    if (config.fields.email.required && !values.email.trim()) {
      next.email = "Email is required.";
    } else if (values.email.trim() && !isValidEmail(values.email)) {
      next.email = "Enter a valid email address.";
    }
    if (values.phone.trim() && !/^[0-9+\-\s()]{7,20}$/.test(values.phone.trim())) {
      next.phone = "Enter a valid phone number.";
    }
    if (config.fields.body.required && !values.body.trim()) {
      next.body = "Please add a comment.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    if (!validate()) {
      return;
    }
    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          body: values.body.trim(),
        }),
      });
      const payload = (await response.json()) as { success?: boolean; message?: string };
      if (!response.ok || !payload.success) {
        setStatus("error");
        setErrorMessage(payload.message ?? "Something went wrong. Please try again.");
        return;
      }
      setStatus("success");
      setValues(emptyValues);
    } catch {
      setStatus("error");
      setErrorMessage("Could not send your message. Check your connection and try again.");
    }
  };

  if (status === "success") {
    return (
      <div
        className="contact-form contact-form--success"
        role="status"
        aria-live="polite"
        style={{
          padding: 28,
          borderRadius: 14,
          background: "#eef7ee",
          border: "1px solid #bddbbc",
          textAlign: "center",
        }}
      >
        <p
          style={{
            margin: "0 0 18px",
            fontFamily: 'var(--font-body), "Noto Serif", Georgia, serif',
            fontSize: "1rem",
            color: "#215b24",
          }}
        >
          {config.successMessage}
        </p>
        <button
          type="button"
          className="button button-primary contact-form__submit"
          onClick={() => setStatus("idle")}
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
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      className="contact-form"
      onSubmit={onSubmit}
      noValidate
      style={{ display: "flex", flexDirection: "column", gap: 14 }}
    >
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <Field
          id="contact-name"
          type="text"
          autoComplete="name"
          field="name"
          config={config.fields.name}
          value={values.name}
          error={errors.name}
          onChange={updateField}
        />
        <Field
          id="contact-email"
          type="email"
          autoComplete="email"
          field="email"
          config={config.fields.email}
          value={values.email}
          error={errors.email}
          onChange={updateField}
          required
        />
      </div>

      <Field
        id="contact-phone"
        type="tel"
        autoComplete="tel"
        field="phone"
        config={config.fields.phone}
        value={values.phone}
        error={errors.phone}
        onChange={updateField}
      />

      <div className="contact-form__field">
        <label className="visually-hidden" htmlFor="contact-body">
          {config.fields.body.label}
        </label>
        <textarea
          id="contact-body"
          name="body"
          className="contact-form__input contact-form__textarea"
          placeholder={config.fields.body.placeholder}
          rows={7}
          value={values.body}
          required={config.fields.body.required}
          onChange={(event) => updateField("body", event.target.value)}
          aria-invalid={Boolean(errors.body)}
          aria-describedby={errors.body ? "contact-body-error" : undefined}
          style={{ ...inputStyle, resize: "vertical" }}
        />
        {errors.body ? (
          <p id="contact-body-error" className="contact-form__error" role="alert" style={errorStyle}>
            {errors.body}
          </p>
        ) : null}
      </div>

      {errorMessage ? (
        <p
          className="contact-form__error contact-form__banner"
          role="alert"
          style={{
            margin: 0,
            padding: "10px 14px",
            borderRadius: 8,
            background: "#fdf2f2",
            color: "#b42318",
            fontFamily: 'var(--font-accent), "Inter", sans-serif',
            fontSize: "0.84rem",
          }}
        >
          {errorMessage}
        </p>
      ) : null}

      <button
        type="submit"
        className="button button-primary contact-form__submit"
        disabled={status === "submitting"}
        style={{
          alignSelf: "flex-start",
          padding: "13px 34px",
          borderRadius: 999,
          border: "none",
          background: "#841413",
          color: "#ffffff",
          fontFamily: 'var(--font-accent), "Inter", sans-serif',
          fontSize: "0.92rem",
          fontWeight: 600,
          cursor: status === "submitting" ? "wait" : "pointer",
          marginTop: 4,
        }}
      >
        {status === "submitting" ? "Sending…" : config.submitLabel}
      </button>
    </form>
  );
}

type FieldProps = {
  id: string;
  type: string;
  autoComplete: string;
  field: keyof FormValues;
  config: ContactPageConfig["fields"]["name"];
  value: string;
  error?: string;
  required?: boolean;
  onChange: (field: keyof FormValues, value: string) => void;
};

function Field({
  id,
  type,
  autoComplete,
  field,
  config,
  value,
  error,
  required,
  onChange,
}: FieldProps) {
  return (
    <div className="contact-form__field">
      <label className="visually-hidden" htmlFor={id}>
        {config.label}
        {config.required ? " (required)" : ""}
      </label>
      <input
        id={id}
        name={field}
        type={type}
        className="contact-form__input"
        placeholder={config.placeholder}
        autoComplete={autoComplete}
        value={value}
        required={required ?? config.required}
        onChange={(event) => onChange(field, event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        style={inputStyle}
      />
      {error ? (
        <p id={`${id}-error`} className="contact-form__error" role="alert" style={errorStyle}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
