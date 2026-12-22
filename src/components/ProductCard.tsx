import Image from "next/image";
import Link from "next/link";
import { QuickAddButton } from "@/components/QuickAddButton";
import { StarRating } from "@/components/StarRating";
import { WishlistButton } from "@/components/WishlistButton";
import type { Product } from "@/lib/catalog";
import { formatInrFromMinor } from "@/lib/money";
import styles from "./ProductCard.module.css";

type ProductCardProps = {
  product: Product;
  priority?: boolean;
  compact?: boolean;
};

export function ProductCard({
  product,
  priority = false,
  compact = false,
}: ProductCardProps) {
  const href = `/products/${product.handle}`;
  const sale = formatInrFromMinor(product.salePriceMinor);
  const compare = formatInrFromMinor(product.compareAtPriceMinor);
  const hasDiscount =
    product.compareAtPriceMinor != null &&
    product.salePriceMinor != null &&
    product.compareAtPriceMinor > product.salePriceMinor;
  const discountPercent = hasDiscount
    ? Math.round(
        ((product.compareAtPriceMinor! - product.salePriceMinor!) /
          product.compareAtPriceMinor!) *
          100,
      )
    : 0;

  return (
    <article className={`${styles.card} ${compact ? styles.cardCompact : ""}`}>
      <div className={styles.media}>
        <Link href={href} className={styles.mediaLink} aria-label={product.title}>
          <Image
            src={product.image ?? "/assets/categories/3.png"}
            alt={product.title}
            width={450}
            height={600}
            sizes={
              compact
                ? "(max-width: 749px) 33vw, 18vw"
                : "(max-width: 749px) 50vw, 25vw"
            }
            priority={priority}
            loading={priority ? undefined : "lazy"}
            className={styles.image}
          />
        </Link>

        {hasDiscount ? (
          <span
            className={`${styles.saleBadge} ${compact ? styles.saleBadgeCompact : ""}`}
          >
            Sale
          </span>
        ) : null}

        {!compact ? (
          <>
            <div className={styles.topLeft}>
              <WishlistButton
                handle={product.handle}
                title={product.title}
                size="sm"
              />
            </div>
            <div className={styles.bottomRight}>
              <QuickAddButton product={product} />
            </div>
          </>
        ) : null}
      </div>

      <div
        className={`${styles.details} ${compact ? styles.detailsCompact : ""}`}
      >
        <p className={`${styles.title} ${compact ? styles.titleCompact : ""}`}>
          <Link href={href} tabIndex={-1} className={styles.titleLink}>
            {product.title}
          </Link>
        </p>

        {!compact ? (
          <>
            {product.reviewCount > 0 ? (
              <div className={styles.ratingRow}>
                <StarRating rating={4.4} count={product.reviewCount} size="sm" />
              </div>
            ) : null}

            <div className={styles.priceRow}>
              <span className={styles.salePrice}>{sale}</span>
              {hasDiscount && compare ? (
                <span className={styles.comparePrice}>{compare}</span>
              ) : null}
              {discountPercent >= 1 ? (
                <span className={styles.discountPill}>
                  {discountPercent}% OFF
                </span>
              ) : null}
            </div>
          </>
        ) : null}
      </div>
    </article>
  );
}
