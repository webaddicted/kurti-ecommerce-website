"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { useShop } from "@/components/ShopProvider";
import type { Product } from "@/lib/catalog";
import { formatInrFromMinor } from "@/lib/money";
import styles from "@/components/WishlistPageClient.module.css";

type WishlistPageClientProps = {
  allProducts: Product[];
};

export function WishlistPageClient({ allProducts }: WishlistPageClientProps) {
  const { wishlist, toggleWishlist, addItem, hydrated, showToast } = useShop();

  const savedProducts = useMemo(() => {
    const map = new Map(allProducts.map((p) => [p.handle, p]));
    return wishlist
      .map((handle) => map.get(handle))
      .filter((p): p is Product => Boolean(p));
  }, [allProducts, wishlist]);

  if (!hydrated) {
    return (
      <main className={styles.page}>
        <div className="page-width">
          <p className={styles.loading}>Loading your wishlist…</p>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <div className="page-width">
        <header className={styles.header}>
          <h1 className={styles.title}>Your Wishlist</h1>
          <p className={styles.count}>
            {savedProducts.length} saved {savedProducts.length === 1 ? "item" : "items"}
          </p>
        </header>

        {savedProducts.length === 0 ? (
          <div className={styles.empty}>
            <svg
              aria-hidden
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              className={styles.emptyIcon}
            >
              <path
                d="M12 20.5s-7.5-4.7-9.5-9.2C1.1 8 3 4.5 6.8 4.5c2 0 3.7 1 5.2 2.9 1.5-1.9 3.2-2.9 5.2-2.9 3.8 0 5.7 3.5 4.3 6.8-2 4.5-9.5 9.2-9.5 9.2z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
            <h2 className={styles.emptyTitle}>Your wishlist is empty</h2>
            <p className={styles.emptyText}>
              Tap the heart icon on any lehenga, anarkali, or saree to save your favourites for later.
            </p>
            <Link href="/collections/shop-all" className={styles.ctaBtn}>
              Explore collection
            </Link>
          </div>
        ) : (
          <div className={styles.grid}>
            {savedProducts.map((product) => {
              const imageSrc = product.image ?? product.imageUrl ?? "/assets/categories/3.png";
              const hasDiscount =
                (product.compareAtPriceMinor ?? 0) > (product.salePriceMinor ?? 0) &&
                (product.salePriceMinor ?? 0) > 0;
              return (
                <article key={product.id} className={styles.card}>
                  <Link href={`/products/${product.handle}`} className={styles.imgLink}>
                    <Image
                      src={imageSrc}
                      alt={product.title}
                      width={450}
                      height={600}
                      className={styles.img}
                    />
                  </Link>
                  <div className={styles.body}>
                    <Link href={`/products/${product.handle}`} className={styles.itemTitle}>
                      {product.title}
                    </Link>
                    <div className={styles.priceRow}>
                      <span className={styles.salePrice}>
                        {formatInrFromMinor(product.salePriceMinor)}
                      </span>
                      {hasDiscount ? (
                        <span className={styles.comparePrice}>
                          {formatInrFromMinor(product.compareAtPriceMinor)}
                        </span>
                      ) : null}
                    </div>
                    <div className={styles.actions}>
                      <button
                        type="button"
                        className={styles.moveBtn}
                        onClick={() => {
                          addItem(
                            {
                              id: product.id,
                              handle: product.handle,
                              title: product.title,
                              image: imageSrc,
                              salePriceMinor: product.salePriceMinor,
                              compareAtPriceMinor: product.compareAtPriceMinor,
                            },
                            1,
                            { variant: "M", openCart: true }
                          );
                          toggleWishlist(product.handle);
                          showToast("Moved to your cart");
                        }}
                      >
                        Move to cart
                      </button>
                      <button
                        type="button"
                        className={styles.removeBtn}
                        onClick={() => toggleWishlist(product.handle)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
