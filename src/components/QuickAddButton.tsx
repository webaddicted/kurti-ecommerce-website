"use client";

import { useEffect, useRef, useState } from "react";
import { IconAddToCart } from "@/components/icons/ThemeIcons";
import { useShop } from "@/components/ShopProvider";
import type { Product } from "@/lib/catalog";

type QuickAddButtonProps = {
  product: Product;
  variant?: string;
};

export function QuickAddButton({ product, variant }: QuickAddButtonProps) {
  const { addItem } = useShop();
  const [added, setAdded] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <button
      type="button"
      className="quick-add-btn"
      aria-label={`Add ${product.title} to cart`}
      title={`Add ${product.title} to cart`}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        addItem(
          {
            id: product.id,
            handle: product.handle,
            title: product.title,
            image: product.image ?? "/assets/categories/3.png",
            salePriceMinor: product.salePriceMinor,
            compareAtPriceMinor: product.compareAtPriceMinor,
          },
          1,
          { variant, openCart: true },
        );
        setAdded(true);
        if (timerRef.current !== null) {
          window.clearTimeout(timerRef.current);
        }
        timerRef.current = window.setTimeout(() => setAdded(false), 900);
      }}
      style={{
        width: "36px",
        height: "36px",
        borderRadius: "9999px",
        border: added
          ? "1px solid #841413"
          : "1px solid rgba(31, 31, 31, 0.1)",
        backgroundColor: added ? "#841413" : "rgba(255, 255, 255, 0.94)",
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
        color: added ? "#ffffff" : "#841413",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        padding: 0,
        boxShadow: "0 4px 14px rgba(0, 0, 0, 0.14)",
        transition:
          "transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease",
        transform: added ? "scale(1.08)" : "scale(1)",
      }}
    >
      {added ? (
        <svg
          aria-hidden="true"
          width={16}
          height={16}
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4.5 10.5l3.5 3.5 7.5-8" />
        </svg>
      ) : (
        <IconAddToCart size={18} />
      )}
    </button>
  );
}
