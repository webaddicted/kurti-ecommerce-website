export type CartLine = {
  key: string; // variant ? `${handle}::${variant}` : handle
  handle: string;
  title: string;
  image?: string;
  salePriceMinor: number | null;
  compareAtPriceMinor?: number | null;
  variant?: string;
  qty: number;
};

export type SearchProduct = {
  id: string;
  handle: string;
  title: string;
  image?: string;
  salePriceMinor: number | null;
  compareAtPriceMinor?: number | null;
  reviewCount?: number;
  tags?: string[];
};

export const CART_STORAGE_KEY = "jina-fashion-hub-cart";
export const WISHLIST_STORAGE_KEY = "jina-fashion-hub-wishlist";

export function makeCartLineKey(handle: string, variant?: string): string {
  const cleanVariant = typeof variant === "string" ? variant.trim() : "";
  return cleanVariant ? `${handle}::${cleanVariant}` : handle;
}

type LegacyCartLine = Partial<CartLine> & {
  quantity?: number;
};

function normalizeCartLine(raw: unknown): CartLine | null {
  if (!raw || typeof raw !== "object") {
    return null;
  }
  const item = raw as LegacyCartLine;
  const handle = typeof item.handle === "string" ? item.handle.trim() : "";
  const title = typeof item.title === "string" ? item.title : "";
  if (!handle || !title) {
    return null;
  }
  const variant =
    typeof item.variant === "string" && item.variant.trim()
      ? item.variant.trim()
      : undefined;
  const rawQty =
    typeof item.qty === "number"
      ? item.qty
      : typeof item.quantity === "number"
        ? item.quantity
        : 1;
  const qty = Number.isFinite(rawQty) && rawQty > 0 ? Math.floor(rawQty) : 1;
  const salePriceMinor =
    typeof item.salePriceMinor === "number" && Number.isFinite(item.salePriceMinor)
      ? item.salePriceMinor
      : null;
  const compareAtPriceMinor =
    typeof item.compareAtPriceMinor === "number" && Number.isFinite(item.compareAtPriceMinor)
      ? item.compareAtPriceMinor
      : undefined;
  const key =
    typeof item.key === "string" && item.key.trim()
      ? item.key.trim()
      : makeCartLineKey(handle, variant);

  return {
    key,
    handle,
    title,
    image: typeof item.image === "string" && item.image ? item.image : undefined,
    salePriceMinor,
    compareAtPriceMinor,
    variant,
    qty,
  };
}

export function readCartFromStorage(): CartLine[] {
  if (typeof window === "undefined") {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed
      .map(normalizeCartLine)
      .filter((line): line is CartLine => line !== null);
  } catch {
    return [];
  }
}

export function writeCartToStorage(lines: CartLine[]): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(lines));
  } catch {
    // Ignore storage quota or private browsing errors.
  }
}

export function readWishlistFromStorage(): string[] {
  if (typeof window === "undefined") {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) {
      return [];
    }
    const seen = new Set<string>();
    const handles: string[] = [];
    for (const entry of parsed) {
      if (typeof entry === "string" && entry.trim() && !seen.has(entry.trim())) {
        seen.add(entry.trim());
        handles.push(entry.trim());
      }
    }
    return handles;
  } catch {
    return [];
  }
}

export function writeWishlistToStorage(handles: string[]): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(handles));
  } catch {
    // Ignore storage quota or private browsing errors.
  }
}

export function cartLineCount(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.qty, 0);
}

export function cartSubtotalMinor(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + (line.salePriceMinor ?? 0) * line.qty, 0);
}
