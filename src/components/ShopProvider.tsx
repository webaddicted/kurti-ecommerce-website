"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { CartDrawer } from "@/components/CartDrawer";
import { IconCheck } from "@/components/icons/ThemeIcons";
import { SearchModal } from "@/components/SearchModal";
import {
  cartLineCount,
  cartSubtotalMinor,
  makeCartLineKey,
  readCartFromStorage,
  readWishlistFromStorage,
  writeCartToStorage,
  writeWishlistToStorage,
  type CartLine,
  type SearchProduct,
} from "@/lib/cart-types";

export type AddItemInput = {
  id?: string;
  handle: string;
  title: string;
  image?: string;
  salePriceMinor: number | null;
  compareAtPriceMinor?: number | null;
};

export type ShopContextValue = {
  cartLines: CartLine[];
  cartCount: number;
  subtotalMinor: number;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  searchIndex: SearchProduct[];
  searchReady: boolean;
  ensureSearchIndex: () => void;
  addItem: (
    product: AddItemInput,
    qty?: number,
    options?: { variant?: string; openCart?: boolean },
  ) => void;
  updateQty: (keyOrHandle: string, qty: number) => void;
  removeItem: (keyOrHandle: string) => void;
  clearCart: () => void;
  wishlist: string[];
  wishlistCount: number;
  toggleWishlist: (handle: string) => void;
  isWishlisted: (handle: string) => boolean;
  toast: string | null;
  showToast: (message: string) => void;
  hydrated: boolean;
};

const ShopContext = createContext<ShopContextValue | null>(null);

export function useShop(): ShopContextValue {
  const value = useContext(ShopContext);
  if (!value) {
    throw new Error("useShop must be used within ShopProvider");
  }
  return value;
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cartLines, setCartLines] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchIndex, setSearchIndex] = useState<SearchProduct[]>([]);
  const [searchReady, setSearchReady] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const searchRequestedRef = useRef(false);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setCartLines(readCartFromStorage());
      setWishlist(readWishlistFromStorage());
      setHydrated(true);
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }
    writeCartToStorage(cartLines);
  }, [cartLines, hydrated]);

  useEffect(() => {
    if (!hydrated) {
      return;
    }
    writeWishlistToStorage(wishlist);
  }, [wishlist, hydrated]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 2800);
  }, []);

  const ensureSearchIndex = useCallback(() => {
    if (searchRequestedRef.current) {
      return;
    }
    searchRequestedRef.current = true;
    fetch("/api/search?v=2", { cache: "no-store" })
      .then((response) => response.json())
      .then((data: { items?: SearchProduct[]; products?: SearchProduct[] }) => {
        setSearchIndex(data.items ?? data.products ?? []);
        setSearchReady(true);
      })
      .catch(() => {
        searchRequestedRef.current = false;
        setSearchReady(true);
      });
  }, []);

  const addItem = useCallback(
    (
      product: AddItemInput,
      qty = 1,
      options?: { variant?: string; openCart?: boolean },
    ) => {
      const safeQty = Math.max(1, qty);
      const variant = options?.variant?.trim() || undefined;
      const key = makeCartLineKey(product.handle, variant);
      const image = product.image || "/assets/categories/3.png";
      const salePriceMinor = product.salePriceMinor ?? 0;
      const compareAtPriceMinor = product.compareAtPriceMinor ?? null;

      setCartLines((prev) => {
        const existing = prev.find((line) => line.key === key);
        if (existing) {
          return prev.map((line) =>
            line.key === key ? { ...line, qty: line.qty + safeQty } : line,
          );
        }
        return [
          ...prev,
          {
            key,
            handle: product.handle,
            title: product.title,
            image,
            salePriceMinor,
            compareAtPriceMinor,
            variant,
            qty: safeQty,
          },
        ];
      });

      if (options?.openCart === false) {
        showToast("Added to your bag");
      } else {
        setCartOpen(true);
      }
    },
    [showToast],
  );

  const updateQty = useCallback((keyOrHandle: string, qty: number) => {
    setCartLines((prev) => {
      const hasExactKey = prev.some((line) => line.key === keyOrHandle);
      const match = (line: CartLine) =>
        hasExactKey ? line.key === keyOrHandle : line.handle === keyOrHandle;
      if (qty < 1) {
        return prev.filter((line) => !match(line));
      }
      return prev.map((line) => (match(line) ? { ...line, qty } : line));
    });
  }, []);

  const removeItem = useCallback((keyOrHandle: string) => {
    setCartLines((prev) => {
      const hasExactKey = prev.some((line) => line.key === keyOrHandle);
      return prev.filter((line) =>
        hasExactKey ? line.key !== keyOrHandle : line.handle !== keyOrHandle,
      );
    });
  }, []);

  const clearCart = useCallback(() => setCartLines([]), []);

  const toggleWishlist = useCallback(
    (handle: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(handle);
        if (exists) {
          showToast("Removed from wishlist");
          return prev.filter((item) => item !== handle);
        }
        showToast("Saved to wishlist");
        return [...prev, handle];
      });
    },
    [showToast],
  );

  const isWishlisted = useCallback(
    (handle: string) => wishlist.includes(handle),
    [wishlist],
  );

  const value = useMemo<ShopContextValue>(
    () => ({
      cartLines,
      cartCount: cartLineCount(cartLines),
      subtotalMinor: cartSubtotalMinor(cartLines),
      searchOpen,
      setSearchOpen,
      cartOpen,
      setCartOpen,
      searchIndex,
      searchReady,
      ensureSearchIndex,
      addItem,
      updateQty,
      removeItem,
      clearCart,
      wishlist,
      wishlistCount: wishlist.length,
      toggleWishlist,
      isWishlisted,
      toast,
      showToast,
      hydrated,
    }),
    [
      addItem,
      cartLines,
      cartOpen,
      clearCart,
      ensureSearchIndex,
      hydrated,
      isWishlisted,
      removeItem,
      searchIndex,
      searchOpen,
      searchReady,
      showToast,
      toast,
      toggleWishlist,
      updateQty,
      wishlist,
    ],
  );

  return (
    <ShopContext.Provider value={value}>
      {children}
      <SearchModal />
      <CartDrawer />
      {toast ? (
        <div className="toast-container" role="status" aria-live="polite">
          <div className="toast-pill">
            <span className="toast-pill__icon" aria-hidden>
              <IconCheck size={14} />
            </span>
            <span>{toast}</span>
          </div>
        </div>
      ) : null}
    </ShopContext.Provider>
  );
}
