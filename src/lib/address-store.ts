"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

export type AddressLabel = "Home" | "Work" | "Other";

export type SavedAddress = {
  id: string;
  label: AddressLabel;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
};

export type AddressInput = Omit<SavedAddress, "id" | "isDefault"> & {
  isDefault?: boolean;
};

const ADDRESSES_STORAGE_KEY = "jina-saved-addresses";
const SELECTED_ADDRESS_KEY = "jina-selected-address-id";
const ADDRESS_EVENT = "jina-addresses-change";

const noopSubscribe = () => () => {};

function emitChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(ADDRESS_EVENT));
  }
}

function subscribeAddresses(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(ADDRESS_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(ADDRESS_EVENT, callback);
  };
}

function getAddressesSnapshot(): string {
  try {
    return window.localStorage.getItem(ADDRESSES_STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function getAddressesServerSnapshot(): string {
  return "[]";
}

function getSelectedIdSnapshot(): string | null {
  try {
    return window.localStorage.getItem(SELECTED_ADDRESS_KEY);
  } catch {
    return null;
  }
}

function getSelectedIdServerSnapshot(): string | null {
  return null;
}

function getHydratedSnapshot(): boolean {
  return true;
}

function getHydratedServerSnapshot(): boolean {
  return false;
}

function parseAddresses(raw: string): SavedAddress[] {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is SavedAddress =>
        Boolean(item) &&
        typeof item === "object" &&
        typeof (item as SavedAddress).id === "string" &&
        typeof (item as SavedAddress).fullName === "string" &&
        typeof (item as SavedAddress).addressLine1 === "string"
    );
  } catch {
    return [];
  }
}

export function readAddresses(): SavedAddress[] {
  if (typeof window === "undefined") return [];
  return parseAddresses(getAddressesSnapshot());
}

function writeAddresses(addresses: SavedAddress[]) {
  try {
    window.localStorage.setItem(ADDRESSES_STORAGE_KEY, JSON.stringify(addresses));
  } catch {
    // ignore quota errors
  }
}

export function setSelectedAddressId(id: string | null) {
  if (typeof window === "undefined") return;
  try {
    if (id) {
      window.localStorage.setItem(SELECTED_ADDRESS_KEY, id);
    } else {
      window.localStorage.removeItem(SELECTED_ADDRESS_KEY);
    }
  } catch {
    // ignore quota errors
  }
  emitChange();
}

export function formatAddressShort(address: SavedAddress): string {
  const parts = [
    address.addressLine1,
    address.addressLine2?.trim(),
    address.city,
    address.state,
    address.pincode,
  ].filter(Boolean);
  return parts.join(", ");
}

export function addSavedAddress(input: AddressInput): SavedAddress {
  const existing = readAddresses();
  const id = `addr-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const shouldBeDefault = Boolean(input.isDefault) || existing.length === 0;
  const nextAddress: SavedAddress = {
    id,
    label: input.label,
    fullName: input.fullName.trim(),
    phone: input.phone.trim(),
    addressLine1: input.addressLine1.trim(),
    addressLine2: input.addressLine2?.trim() || undefined,
    city: input.city.trim(),
    state: input.state.trim(),
    pincode: input.pincode.trim(),
    isDefault: shouldBeDefault,
  };
  const updated = shouldBeDefault
    ? [...existing.map((a) => ({ ...a, isDefault: false })), nextAddress]
    : [...existing, nextAddress];
  writeAddresses(updated);
  setSelectedAddressId(id);
  return nextAddress;
}

export function updateSavedAddress(id: string, input: AddressInput): SavedAddress | null {
  const existing = readAddresses();
  const target = existing.find((a) => a.id === id);
  if (!target) return null;

  const shouldBeDefault =
    Boolean(input.isDefault) || (target.isDefault && existing.length === 1);

  let updated: SavedAddress[] = existing.map((a) => {
    if (a.id !== id) {
      return shouldBeDefault ? { ...a, isDefault: false } : a;
    }
    return {
      ...a,
      label: input.label,
      fullName: input.fullName.trim(),
      phone: input.phone.trim(),
      addressLine1: input.addressLine1.trim(),
      addressLine2: input.addressLine2?.trim() || undefined,
      city: input.city.trim(),
      state: input.state.trim(),
      pincode: input.pincode.trim(),
      isDefault: shouldBeDefault ? true : target.isDefault,
    };
  });

  if (!updated.some((a) => a.isDefault) && updated.length > 0) {
    updated = updated.map((a, idx) => (idx === 0 ? { ...a, isDefault: true } : a));
  }

  writeAddresses(updated);
  emitChange();
  return updated.find((a) => a.id === id) ?? null;
}

export function deleteSavedAddress(id: string): void {
  const existing = readAddresses();
  const remaining = existing.filter((a) => a.id !== id);
  const hadDefault = remaining.some((a) => a.isDefault);
  const normalized =
    remaining.length > 0 && !hadDefault
      ? remaining.map((a, idx) => (idx === 0 ? { ...a, isDefault: true } : a))
      : remaining;
  writeAddresses(normalized);

  const selectedId = getSelectedIdSnapshot();
  if (selectedId === id) {
    const nextDefault = normalized.find((a) => a.isDefault) ?? normalized[0] ?? null;
    setSelectedAddressId(nextDefault?.id ?? null);
    return;
  }
  emitChange();
}

export function setDefaultSavedAddress(id: string): void {
  const existing = readAddresses();
  if (!existing.some((a) => a.id === id)) return;
  const updated = existing.map((a) => ({ ...a, isDefault: a.id === id }));
  writeAddresses(updated);
  emitChange();
}

export function useAddresses() {
  const hydrated = useSyncExternalStore(
    noopSubscribe,
    getHydratedSnapshot,
    getHydratedServerSnapshot
  );
  const rawAddresses = useSyncExternalStore(
    subscribeAddresses,
    getAddressesSnapshot,
    getAddressesServerSnapshot
  );
  const storedSelectedId = useSyncExternalStore(
    subscribeAddresses,
    getSelectedIdSnapshot,
    getSelectedIdServerSnapshot
  );

  const addresses = useMemo(() => parseAddresses(rawAddresses), [rawAddresses]);

  const selectedAddress = useMemo(() => {
    if (addresses.length === 0) return null;
    if (storedSelectedId) {
      const match = addresses.find((a) => a.id === storedSelectedId);
      if (match) return match;
    }
    return addresses.find((a) => a.isDefault) ?? addresses[0] ?? null;
  }, [addresses, storedSelectedId]);

  const add = useCallback((input: AddressInput) => addSavedAddress(input), []);
  const update = useCallback((id: string, input: AddressInput) => updateSavedAddress(id, input), []);
  const remove = useCallback((id: string) => deleteSavedAddress(id), []);
  const setDefault = useCallback((id: string) => setDefaultSavedAddress(id), []);
  const select = useCallback((id: string) => setSelectedAddressId(id), []);

  return {
    addresses,
    selectedAddress,
    selectedAddressId: selectedAddress?.id ?? null,
    hydrated,
    add,
    update,
    remove,
    setDefault,
    select,
  };
}

export const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Ladakh",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
] as const;
