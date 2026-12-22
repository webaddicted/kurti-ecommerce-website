"use client";

import { useState, type FormEvent } from "react";
import {
  INDIAN_STATES,
  type AddressInput,
  type AddressLabel,
  type SavedAddress,
} from "@/lib/address-store";
import styles from "@/components/AddressManager.module.css";

type AddressFormProps = {
  initial?: SavedAddress | null;
  submitLabel?: string;
  onSave: (input: AddressInput) => void;
  onCancel?: () => void;
  title?: string;
};

const LABELS: AddressLabel[] = ["Home", "Work", "Other"];

export function AddressForm({
  initial,
  submitLabel,
  onSave,
  onCancel,
  title,
}: AddressFormProps) {
  const [label, setLabel] = useState<AddressLabel>(initial?.label ?? "Home");
  const [fullName, setFullName] = useState(initial?.fullName ?? "");
  const [phone, setPhone] = useState(initial?.phone ?? "");
  const [addressLine1, setAddressLine1] = useState(initial?.addressLine1 ?? "");
  const [addressLine2, setAddressLine2] = useState(initial?.addressLine2 ?? "");
  const [city, setCity] = useState(initial?.city ?? "");
  const [state, setState] = useState(initial?.state ?? "Gujarat");
  const [pincode, setPincode] = useState(initial?.pincode ?? "");
  const [isDefault, setIsDefault] = useState(initial?.isDefault ?? false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!fullName.trim()) {
      setError("Please enter the recipient's full name.");
      return;
    }
    if (!/^[0-9+\-\s()]{7,18}$/.test(phone.trim())) {
      setError("Please enter a valid phone number.");
      return;
    }
    if (!addressLine1.trim()) {
      setError("Please enter the flat, house no., or street address.");
      return;
    }
    if (!city.trim()) {
      setError("Please enter the city.");
      return;
    }
    if (!state.trim()) {
      setError("Please select a state.");
      return;
    }
    if (!/^[1-9][0-9]{5}$/.test(pincode.trim())) {
      setError("Please enter a valid 6-digit PIN code.");
      return;
    }
    setError(null);
    onSave({
      label,
      fullName: fullName.trim(),
      phone: phone.trim(),
      addressLine1: addressLine1.trim(),
      addressLine2: addressLine2.trim() || undefined,
      city: city.trim(),
      state: state.trim(),
      pincode: pincode.trim(),
      isDefault,
    });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <h3 className={styles.formTitle}>
        {title ?? (initial ? "Edit address" : "Add a new address")}
      </h3>

      <div className={styles.labelGroup} role="group" aria-label="Address label">
        {LABELS.map((option) => (
          <button
            key={option}
            type="button"
            className={`${styles.labelPill} ${label === option ? styles.labelPillActive : ""}`}
            aria-pressed={label === option}
            onClick={() => setLabel(option)}
          >
            {option}
          </button>
        ))}
      </div>

      <div className={styles.grid2}>
        <div className={styles.field}>
          <label htmlFor="addr-name">Full Name *</label>
          <input
            id="addr-name"
            type="text"
            placeholder="e.g., Priya Mehta"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            required
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="addr-phone">Phone Number *</label>
          <input
            id="addr-phone"
            type="tel"
            placeholder="+91 98765 43210"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            required
          />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="addr-line1">Flat, House no., Building, Street *</label>
        <input
          id="addr-line1"
          type="text"
          placeholder="e.g., 402, Shree Residency, Ring Road"
          value={addressLine1}
          onChange={(event) => setAddressLine1(event.target.value)}
          required
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="addr-line2">Area, Landmark (optional)</label>
        <input
          id="addr-line2"
          type="text"
          placeholder="e.g., Near Kapodra Circle"
          value={addressLine2}
          onChange={(event) => setAddressLine2(event.target.value)}
        />
      </div>

      <div className={styles.grid3}>
        <div className={styles.field}>
          <label htmlFor="addr-city">City *</label>
          <input
            id="addr-city"
            type="text"
            placeholder="Surat"
            value={city}
            onChange={(event) => setCity(event.target.value)}
            required
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="addr-state">State *</label>
          <select
            id="addr-state"
            value={state}
            onChange={(event) => setState(event.target.value)}
            required
          >
            {INDIAN_STATES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div className={styles.field}>
          <label htmlFor="addr-pin">PIN Code *</label>
          <input
            id="addr-pin"
            type="text"
            inputMode="numeric"
            maxLength={6}
            placeholder="395006"
            value={pincode}
            onChange={(event) => setPincode(event.target.value.replace(/\D/g, "").slice(0, 6))}
            required
          />
        </div>
      </div>

      <label className={styles.checkboxRow}>
        <input
          type="checkbox"
          checked={isDefault}
          onChange={(event) => setIsDefault(event.target.checked)}
        />
        <span>Set as default delivery address</span>
      </label>

      {error ? (
        <p className={styles.error} role="alert">
          {error}
        </p>
      ) : null}

      <div className={styles.formActions}>
        {onCancel ? (
          <button type="button" className={styles.btnSecondary} onClick={onCancel}>
            Cancel
          </button>
        ) : null}
        <button type="submit" className={styles.btnPrimary}>
          {submitLabel ?? (initial ? "Update Address" : "Save Address")}
        </button>
      </div>
    </form>
  );
}
