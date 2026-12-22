"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import type { Product } from "@/lib/catalog";
import styles from "@/components/CollectionBrowser.module.css";

type CollectionBrowserProps = {
  title: string;
  description?: string | null;
  products: Product[];
};

type SortOption =
  | "relevant"
  | "best-selling"
  | "alpha-asc"
  | "alpha-desc"
  | "price-asc"
  | "price-desc";

const PAGE_SIZE = 24;

export function CollectionBrowser({
  title,
  description,
  products,
}: CollectionBrowserProps) {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [availability, setAvailability] = useState<"all" | "in-stock">("all");
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortOption>("relevant");
  const [density, setDensity] = useState<"default" | "compact">("default");
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (availability === "in-stock") count += 1;
    if (minPrice.trim() !== "") count += 1;
    if (maxPrice.trim() !== "") count += 1;
    return count;
  }, [availability, minPrice, maxPrice]);

  const filteredAndSorted = useMemo(() => {
    const minMinor = minPrice.trim() !== "" ? Number(minPrice) * 100 : null;
    const maxMinor = maxPrice.trim() !== "" ? Number(maxPrice) * 100 : null;

    const filtered = products.filter((product) => {
      const price = product.salePriceMinor ?? 0;
      if (availability === "in-stock" && price <= 0) {
        return false;
      }
      if (minMinor !== null && !Number.isNaN(minMinor) && price < minMinor) {
        return false;
      }
      if (maxMinor !== null && !Number.isNaN(maxMinor) && price > maxMinor) {
        return false;
      }
      return true;
    });

    const sorted = [...filtered];
    switch (sortBy) {
      case "best-selling":
        sorted.sort((a, b) => (b.reviewCount ?? 0) - (a.reviewCount ?? 0));
        break;
      case "alpha-asc":
        sorted.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "alpha-desc":
        sorted.sort((a, b) => b.title.localeCompare(a.title));
        break;
      case "price-asc":
        sorted.sort((a, b) => (a.salePriceMinor ?? 0) - (b.salePriceMinor ?? 0));
        break;
      case "price-desc":
        sorted.sort((a, b) => (b.salePriceMinor ?? 0) - (a.salePriceMinor ?? 0));
        break;
      case "relevant":
      default:
        break;
    }
    return sorted;
  }, [products, availability, minPrice, maxPrice, sortBy]);

  const shownProducts = filteredAndSorted.slice(0, visibleCount);
  const hasMore = visibleCount < filteredAndSorted.length;
  const progressPct =
    filteredAndSorted.length > 0
      ? Math.min(100, Math.round((shownProducts.length / filteredAndSorted.length) * 100))
      : 0;

  const resetFilters = () => {
    setAvailability("all");
    setMinPrice("");
    setMaxPrice("");
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <main className={styles.page}>
      <div className="page-width">
        {/* Breadcrumbs */}
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden>/</span>
          <Link href="/collections/shop-all">Collections</Link>
          <span aria-hidden>/</span>
          <span className={styles.crumbCurrent} aria-current="page">
            {title}
          </span>
        </nav>

        {/* Header */}
        <header className={styles.header}>
          <h1 className={styles.title}>{title}</h1>
          {description ? <p className={styles.description}>{description}</p> : null}
          <p className={styles.itemCount} aria-live="polite">
            {filteredAndSorted.length} {filteredAndSorted.length === 1 ? "item" : "items"}
          </p>
        </header>

        {/* Interactive Controls Bar */}
        <div className={styles.toolbar}>
          <div className={styles.leftControls}>
            <button
              type="button"
              className={`${styles.filterToggleBtn} ${filtersOpen || activeFilterCount > 0 ? styles.filterToggleBtnActive : ""}`}
              aria-expanded={filtersOpen}
              onClick={() => setFiltersOpen((prev) => !prev)}
            >
              <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 6h16M7 12h10M10 18h4"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
              </svg>
              Filters
              {activeFilterCount > 0 ? (
                <span className={styles.activeBadge}>{activeFilterCount}</span>
              ) : null}
            </button>
            {activeFilterCount > 0 ? (
              <button type="button" className={styles.clearInlineBtn} onClick={resetFilters}>
                Clear all
              </button>
            ) : null}
          </div>

          <div className={styles.rightControls}>
            <label className={styles.sortWrap}>
              <span>Sort:</span>
              <select
                className={styles.sortSelect}
                value={sortBy}
                onChange={(event) => {
                  setSortBy(event.target.value as SortOption);
                  setVisibleCount(PAGE_SIZE);
                }}
              >
                <option value="relevant">Most relevant</option>
                <option value="best-selling">Best selling</option>
                <option value="alpha-asc">Alphabetically, A–Z</option>
                <option value="alpha-desc">Alphabetically, Z–A</option>
                <option value="price-asc">Price, low to high</option>
                <option value="price-desc">Price, high to low</option>
              </select>
            </label>

            <div className={styles.densityToggle} role="group" aria-label="Grid density">
              <button
                type="button"
                aria-pressed={density === "default"}
                className={`${styles.densityBtn} ${density === "default" ? styles.densityBtnActive : ""}`}
                onClick={() => setDensity("default")}
              >
                Default
              </button>
              <button
                type="button"
                aria-pressed={density === "compact"}
                className={`${styles.densityBtn} ${density === "compact" ? styles.densityBtnActive : ""}`}
                onClick={() => setDensity("compact")}
              >
                Zoom out
              </button>
            </div>
          </div>
        </div>

        {/* Expandable Filter Panel */}
        {filtersOpen ? (
          <div className={styles.filterPanel}>
            <div className={styles.filterGroup}>
              <span className={styles.filterLabel}>Availability</span>
              <div className={styles.chipRow}>
                <button
                  type="button"
                  className={`${styles.chip} ${availability === "all" ? styles.chipActive : ""}`}
                  onClick={() => {
                    setAvailability("all");
                    setVisibleCount(PAGE_SIZE);
                  }}
                >
                  All
                </button>
                <button
                  type="button"
                  className={`${styles.chip} ${availability === "in-stock" ? styles.chipActive : ""}`}
                  onClick={() => {
                    setAvailability("in-stock");
                    setVisibleCount(PAGE_SIZE);
                  }}
                >
                  In Stock
                </button>
              </div>
            </div>

            <div className={styles.filterGroup}>
              <span className={styles.filterLabel}>Price range (INR)</span>
              <div className={styles.priceInputs}>
                <div className={styles.priceInputWrap}>
                  <span className={styles.currencyPrefix}>₹</span>
                  <input
                    type="number"
                    min="0"
                    inputMode="numeric"
                    aria-label="Minimum price in rupees"
                    placeholder="Min"
                    className={styles.priceInput}
                    value={minPrice}
                    onChange={(event) => {
                      setMinPrice(event.target.value);
                      setVisibleCount(PAGE_SIZE);
                    }}
                  />
                </div>
                <span aria-hidden>–</span>
                <div className={styles.priceInputWrap}>
                  <span className={styles.currencyPrefix}>₹</span>
                  <input
                    type="number"
                    min="0"
                    inputMode="numeric"
                    aria-label="Maximum price in rupees"
                    placeholder="Max"
                    className={styles.priceInput}
                    value={maxPrice}
                    onChange={(event) => {
                      setMaxPrice(event.target.value);
                      setVisibleCount(PAGE_SIZE);
                    }}
                  />
                </div>
              </div>
            </div>

            <button type="button" className={styles.resetBtn} onClick={resetFilters}>
              Reset filters
            </button>
          </div>
        ) : null}

        {/* Product Grid */}
        {shownProducts.length === 0 ? (
          <div className={styles.emptyState}>
            <h2 className={styles.emptyTitle}>No products match your filters</h2>
            <p className={styles.emptyText}>
              Try widening your price range or clearing filters to explore the full collection.
            </p>
            <button type="button" className={styles.loadMoreBtn} onClick={resetFilters}>
              Clear filters
            </button>
          </div>
        ) : (
          <div className={density === "compact" ? styles.gridCompact : styles.gridDefault}>
            {shownProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                priority={index < 8}
                compact={density === "compact"}
              />
            ))}
          </div>
        )}

        {/* Load More Pagination */}
        {filteredAndSorted.length > 0 ? (
          <div className={styles.pagination}>
            <p className={styles.progressText}>
              Showing {shownProducts.length} of {filteredAndSorted.length} items
            </p>
            <div className={styles.progressBar} aria-hidden>
              <div className={styles.progressFill} style={{ width: `${progressPct}%` }} />
            </div>
            {hasMore ? (
              <button
                type="button"
                className={styles.loadMoreBtn}
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              >
                Load more
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    </main>
  );
}
