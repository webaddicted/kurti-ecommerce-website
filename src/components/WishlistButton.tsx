"use client";

import { useEffect, useRef, useState } from "react";
import { useShop } from "@/components/ShopProvider";

type WishlistButtonProps = {
  handle: string;
  title?: string;
  size?: "sm" | "md";
};

export function WishlistButton({
  handle,
  title,
  size = "sm",
}: WishlistButtonProps) {
  const { isWishlisted, toggleWishlist, hydrated } = useShop();
  const [popping, setPopping] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const active = hydrated && isWishlisted(handle);
  const dim = size === "md" ? 40 : 34;
  const iconSize = size === "md" ? 19 : 16;
  const labelName = title ? ` ${title}` : " item";

  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? `Remove${labelName} from wishlist` : `Add${labelName} to wishlist`}
      data-wishlisted={active ? "true" : "false"}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggleWishlist(handle);
        setPopping(false);
        if (timerRef.current !== null) {
          window.clearTimeout(timerRef.current);
        }
        window.requestAnimationFrame(() => {
          setPopping(true);
          timerRef.current = window.setTimeout(() => setPopping(false), 380);
        });
      }}
      style={{
        width: `${dim}px`,
        height: `${dim}px`,
        borderRadius: "9999px",
        border: active
          ? "1px solid rgba(132, 20, 19, 0.25)"
          : "1px solid rgba(31, 31, 31, 0.1)",
        backgroundColor: active
          ? "rgba(255, 250, 240, 0.96)"
          : "rgba(255, 255, 255, 0.9)",
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
        color: active ? "#841413" : "#2c2420",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        padding: 0,
        boxShadow: "0 2px 10px rgba(0, 0, 0, 0.1)",
        transition:
          "transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease",
        transform: popping ? "scale(1.22)" : "scale(1)",
      }}
    >
      <svg
        aria-hidden="true"
        width={iconSize}
        height={iconSize}
        viewBox="0 0 24 24"
        fill={active ? "#841413" : "none"}
        stroke={active ? "#841413" : "currentColor"}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          display: "block",
          transition: "fill 0.18s ease, stroke 0.18s ease, transform 0.25s ease",
          transform: popping ? "scale(1.1)" : "scale(1)",
        }}
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    </button>
  );
}
