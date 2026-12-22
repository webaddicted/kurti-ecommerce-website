"use client";

import { useState } from "react";
import { AddressForm } from "@/components/AddressForm";
import { useShop } from "@/components/ShopProvider";
import {
  formatAddressShort,
  useAddresses,
  type AddressInput,
  type SavedAddress,
} from "@/lib/address-store";
import styles from "@/components/AddressManager.module.css";

type AddressManagerProps = {
  mode?: "manage" | "picker";
  singleColumn?: boolean;
  onSelect?: (address: SavedAddress) => void;
  title?: string;
  startAddingIfEmpty?: boolean;
};

export function AddressManager({
  mode = "manage",
  singleColumn = false,
  onSelect,
  title,
  startAddingIfEmpty = false,
}: AddressManagerProps) {
  const { showToast } = useShop();
  const {
    addresses,
    selectedAddressId,
    hydrated,
    add,
    update,
    remove,
    setDefault,
    select,
  } = useAddresses();

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const editingAddress = editingId ? addresses.find((a) => a.id === editingId) ?? null : null;
  const shouldShowAddForm = showAddForm || (startAddingIfEmpty && hydrated && addresses.length === 0);

  const handleAdd = (input: AddressInput) => {
    const created = add(input);
    setShowAddForm(false);
    showToast("Address saved!");
    onSelect?.(created);
  };

  const handleUpdate = (input: AddressInput) => {
    if (!editingId) return;
    const updated = update(editingId, input);
    setEditingId(null);
    showToast("Address updated!");
    if (updated) onSelect?.(updated);
  };

  const handleDelete = (id: string) => {
    remove(id);
    if (editingId === id) setEditingId(null);
    showToast("Address removed.");
  };

  const handleSelect = (address: SavedAddress) => {
    select(address.id);
    onSelect?.(address);
  };

  if (!hydrated) {
    return <p className={styles.countText}>Loading saved addresses…</p>;
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.headerRow}>
        <div>
          {title ? <h2 className={styles.sectionTitle}>{title}</h2> : null}
          <p className={styles.countText}>
            {addresses.length === 0
              ? "No saved addresses yet"
              : `${addresses.length} saved address${addresses.length === 1 ? "" : "es"}`}
          </p>
        </div>

        {!shouldShowAddForm && !editingAddress ? (
          <button
            type="button"
            className={styles.addNewBtn}
            onClick={() => {
              setEditingId(null);
              setShowAddForm(true);
            }}
          >
            + Add New Address
          </button>
        ) : null}
      </div>

      {shouldShowAddForm ? (
        <AddressForm
          onSave={handleAdd}
          onCancel={addresses.length > 0 ? () => setShowAddForm(false) : undefined}
          submitLabel={mode === "picker" ? "Save & Use Address" : "Save Address"}
        />
      ) : null}

      {editingAddress ? (
        <AddressForm
          initial={editingAddress}
          onSave={handleUpdate}
          onCancel={() => setEditingId(null)}
          submitLabel="Update Address"
        />
      ) : null}

      {addresses.length === 0 && !shouldShowAddForm ? (
        <div className={styles.empty}>
          <p className={styles.emptyTitle}>Add your first delivery address</p>
          <p className={styles.emptyText}>
            Save multiple Home or Work addresses for faster checkout.
          </p>
          <button
            type="button"
            className={styles.btnPrimary}
            onClick={() => setShowAddForm(true)}
          >
            + Add Address
          </button>
        </div>
      ) : null}

      {addresses.length > 0 && !editingAddress && !shouldShowAddForm ? (
        <ul
          className={`${styles.list} ${singleColumn || mode === "picker" ? styles.listSingle : ""}`}
        >
          {addresses.map((address) => {
            const isSelected = selectedAddressId === address.id;
            return (
              <li
                key={address.id}
                className={`${styles.card} ${styles.cardSelectable} ${isSelected ? styles.cardSelected : ""}`}
                onClick={() => handleSelect(address)}
              >
                <div className={styles.cardTop}>
                  <div className={styles.radioRow}>
                    <input
                      type="radio"
                      name={mode === "picker" ? "checkout-address" : "saved-address"}
                      className={styles.radio}
                      checked={isSelected}
                      onChange={() => handleSelect(address)}
                      onClick={(event) => event.stopPropagation()}
                      aria-label={`Select address for ${address.fullName} (${address.label})`}
                    />
                    <p className={styles.name}>{address.fullName}</p>
                  </div>

                  <div className={styles.badges}>
                    <span className={styles.badgeLabel}>{address.label}</span>
                    {address.isDefault ? (
                      <span className={styles.badgeDefault}>Default</span>
                    ) : null}
                    {mode === "manage" && isSelected ? (
                      <span className={styles.badgeSelected}>Selected</span>
                    ) : null}
                  </div>
                </div>

                <p className={styles.addressText}>{formatAddressShort(address)}</p>
                <p className={styles.phone}>Phone: {address.phone}</p>

                <div
                  className={styles.actions}
                  onClick={(event) => event.stopPropagation()}
                >
                  {mode === "picker" && isSelected ? (
                    <span className={styles.badgeSelected}>Delivering here</span>
                  ) : null}
                  {!address.isDefault ? (
                    <button
                      type="button"
                      className={`${styles.actionBtn} ${styles.actionBtnMuted}`}
                      onClick={() => {
                        setDefault(address.id);
                        showToast("Default address updated.");
                      }}
                    >
                      Set default
                    </button>
                  ) : null}
                  <button
                    type="button"
                    className={styles.actionBtn}
                    onClick={() => {
                      setShowAddForm(false);
                      setEditingId(address.id);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className={`${styles.actionBtn} ${styles.actionBtnDanger}`}
                    onClick={() => handleDelete(address.id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
