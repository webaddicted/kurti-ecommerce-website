import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { ScrollReveal } from "@/components/ScrollReveal";
import type { Product } from "@/lib/catalog";
import styles from "./ProductGrid.module.css";

type ProductGridProps = {
  title: string;
  products: Product[];
  priorityFirstRow?: boolean;
  viewAllHref?: string;
  viewAllLabel?: string;
};

function parseTitleOrnaments(raw: string): {
  left: string;
  text: string;
  right: string;
} {
  const match = raw.match(/^\s*([•·*✦]+)\s*(.+?)\s*([•·*✦]+)\s*$/);
  if (match) {
    return { left: match[1], text: match[2], right: match[3] };
  }
  return { left: "", text: raw, right: "" };
}

export function ProductGrid({
  title,
  products,
  priorityFirstRow = false,
  viewAllHref,
  viewAllLabel = "View All",
}: ProductGridProps) {
  if (products.length === 0) {
    return null;
  }

  const parsed = parseTitleOrnaments(title);

  return (
    <ScrollReveal>
      <section className={styles.section}>
        <div className={styles.inner}>
          <div className={styles.header}>
            <h2 className={styles.heading}>
              {parsed.left ? (
                <span className={styles.ornament} aria-hidden="true">
                  {parsed.left}
                </span>
              ) : null}
              <span>{parsed.text}</span>
              {parsed.right ? (
                <span className={styles.ornament} aria-hidden="true">
                  {parsed.right}
                </span>
              ) : null}
            </h2>
          </div>

          <div className={styles.grid}>
            {products.map((product, index) => (
              <ProductCard
                key={product.handle}
                product={product}
                priority={priorityFirstRow ? true : index < 8}
              />
            ))}
          </div>

          {viewAllHref ? (
            <div className={styles.ctaWrap}>
              <Link href={viewAllHref} className={styles.viewAllBtn}>
                <span>{viewAllLabel}</span>
                <span className={styles.viewAllArrow} aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
          ) : null}
        </div>
      </section>
    </ScrollReveal>
  );
}
