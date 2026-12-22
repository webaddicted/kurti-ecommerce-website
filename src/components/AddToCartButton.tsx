"use client";

import { useShop } from "@/components/ShopProvider";
import type { Product } from "@/lib/catalog";

export type AddToCartButtonProps = {
  product: Product;
  variant?: string;
  qty?: number;
  openCart?: boolean;
  label?: string;
  className?: string;
};

export function AddToCartButton({
  product,
  variant,
  qty = 1,
  openCart = true,
  label = "Add to cart",
  className = "button button-primary",
}: AddToCartButtonProps) {
  const { addItem } = useShop();

  return (
    <button
      type="button"
      className={className}
      onClick={() =>
        addItem(
          {
            id: product.id,
            handle: product.handle,
            title: product.title,
            image: product.image ?? product.imageUrl ?? "/assets/categories/3.png",
            salePriceMinor: product.salePriceMinor,
            compareAtPriceMinor: product.compareAtPriceMinor,
          },
          qty,
          { variant, openCart }
        )
      }
    >
      {label}
    </button>
  );
}
