"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useShop } from "@/components/ShopProvider";
import { StarRating } from "@/components/StarRating";
import { WishlistButton } from "@/components/WishlistButton";
import type { Product } from "@/lib/catalog";
import { formatInrFromMinor } from "@/lib/money";
import styles from "./ReelsCarousel.module.css";

const SIZES = ["S", "M", "L", "XL"] as const;

export function ReelsCarousel({ products }: { products: Product[] }) {
  const items = products.slice(0, 8);
  const { addItem } = useShop();

  const [isMobile, setIsMobile] = useState(false);
  const [pageIndex, setPageIndex] = useState(0);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>("M");
  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef<number>(0);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 749px)");
    const update = () => {
      setIsMobile(mq.matches);
      setPageIndex(0);
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const perView = isMobile ? 2 : 4;
  const maxPage = Math.max(0, Math.ceil(items.length / perView) - 1);
  const safePage = Math.min(pageIndex, maxPage);
  const pageCount = maxPage + 1;

  const goPrevPage = useCallback(() => {
    setPageIndex((p) => (p <= 0 ? maxPage : p - 1));
  }, [maxPage]);

  const goNextPage = useCallback(() => {
    setPageIndex((p) => (p >= maxPage ? 0 : p + 1));
  }, [maxPage]);

  const closeModal = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const prevLook = useCallback(() => {
    setActiveIndex((cur) =>
      cur === null ? null : (cur - 1 + items.length) % items.length,
    );
    setSelectedSize("M");
  }, [items.length]);

  const nextLook = useCallback(() => {
    setActiveIndex((cur) =>
      cur === null ? null : (cur + 1) % items.length,
    );
    setSelectedSize("M");
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) {
      return undefined;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeModal();
      } else if (event.key === "ArrowLeft") {
        prevLook();
      } else if (event.key === "ArrowRight") {
        nextLook();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, closeModal, prevLook, nextLook]);

  if (items.length === 0) {
    return null;
  }

  const activeProduct = activeIndex !== null ? items[activeIndex] : null;
  const activeHasDiscount =
    activeProduct?.compareAtPriceMinor != null &&
    activeProduct?.salePriceMinor != null &&
    activeProduct.compareAtPriceMinor > activeProduct.salePriceMinor;
  const activeDiscountPct = activeHasDiscount
    ? Math.round(
        ((activeProduct!.compareAtPriceMinor! - activeProduct!.salePriceMinor!) /
          activeProduct!.compareAtPriceMinor!) *
          100,
      )
    : 0;

  return (
    <section className={styles.section} aria-labelledby="shop-reels-heading">
      <div className={styles.inner}>
        <div className={styles.header}>
          <h2 id="shop-reels-heading" className={styles.heading}>
            <span className={styles.ornament} aria-hidden="true">•••</span>
            <span>Watch &amp; Shop</span>
            <span className={styles.ornament} aria-hidden="true">•••</span>
          </h2>
          <p className={styles.subtitle}>
            Tap any look to preview styles and add your size in one click
          </p>
        </div>

        <div className={styles.carouselWrap}>
          <div
            className={styles.viewport}
            onTouchStart={(event) => {
              touchStartX.current = event.touches[0]?.clientX ?? null;
              touchDeltaX.current = 0;
            }}
            onTouchMove={(event) => {
              if (touchStartX.current === null) return;
              touchDeltaX.current =
                (event.touches[0]?.clientX ?? touchStartX.current) -
                touchStartX.current;
            }}
            onTouchEnd={() => {
              const delta = touchDeltaX.current;
              touchStartX.current = null;
              touchDeltaX.current = 0;
              if (Math.abs(delta) >= 40 && pageCount > 1) {
                if (delta < 0) goNextPage();
                else goPrevPage();
              }
            }}
          >
            <div
              className={styles.track}
              style={{ transform: `translateX(-${safePage * 100}%)` }}
            >
              {items.map((product, index) => {
                const sale = formatInrFromMinor(product.salePriceMinor);
                const compare = formatInrFromMinor(product.compareAtPriceMinor);
                const hasDiscount =
                  product.compareAtPriceMinor != null &&
                  product.salePriceMinor != null &&
                  product.compareAtPriceMinor > product.salePriceMinor;
                const imgSrc = product.image ?? "/assets/categories/3.png";

                return (
                  <div key={product.handle} className={styles.slideSlot}>
                    <button
                      type="button"
                      className={styles.card}
                      aria-label={`Open lookbook for ${product.title}`}
                      onClick={() => {
                        setSelectedSize("M");
                        setActiveIndex(index);
                      }}
                    >
                      <Image
                        src={imgSrc}
                        alt={product.title}
                        width={360}
                        height={640}
                        sizes="(max-width: 749px) 48vw, 24vw"
                        loading="eager"
                        className={styles.cardImage}
                        style={{ animationDelay: `${-(index * 1.8)}s` }}
                      />
                      <span className={styles.cardTopBadge} aria-hidden="true">
                        <span className={styles.playDot} />
                        Reel
                      </span>
                      <span className={styles.playOverlay} aria-hidden="true">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11.14-6.86a1 1 0 0 0 0-1.72L9.5 4.28A1 1 0 0 0 8 5.14z" />
                        </svg>
                      </span>
                      <div className={styles.scrim} aria-hidden="true" />
                      <div className={styles.cardFooter}>
                        <span className={styles.miniThumbWrap}>
                          <Image
                            src={imgSrc}
                            alt=""
                            width={44}
                            height={58}
                            className={styles.miniThumb}
                          />
                        </span>
                        <span className={styles.cardMeta}>
                          <span className={styles.cardTitle}>{product.title}</span>
                          <span className={styles.cardPrices}>
                            <span className={styles.cardSale}>{sale}</span>
                            {hasDiscount && compare ? (
                              <span className={styles.cardCompare}>{compare}</span>
                            ) : null}
                          </span>
                        </span>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {pageCount > 1 ? (
            <>
              <button
                type="button"
                className={`${styles.navArrow} ${styles.navPrev}`}
                aria-label="Previous looks"
                onClick={goPrevPage}
              >
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12.5 4.5L7 10l5.5 5.5" />
                </svg>
              </button>
              <button
                type="button"
                className={`${styles.navArrow} ${styles.navNext}`}
                aria-label="Next looks"
                onClick={goNextPage}
              >
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7.5 4.5L13 10l-5.5 5.5" />
                </svg>
              </button>
            </>
          ) : null}
        </div>

        {pageCount > 1 ? (
          <div
            className={styles.dots}
            role="tablist"
            aria-label="Reels pages"
          >
            {Array.from({ length: pageCount }).map((_, dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                role="tab"
                aria-selected={dotIdx === safePage}
                aria-label={`Show looks page ${dotIdx + 1}`}
                className={`${styles.dot} ${dotIdx === safePage ? styles.dotActive : ""}`}
                onClick={() => setPageIndex(dotIdx)}
              />
            ))}
          </div>
        ) : null}
      </div>

      {activeProduct && activeIndex !== null ? (
        <div
          className={styles.backdrop}
          role="dialog"
          aria-modal="true"
          aria-label={`Lookbook preview: ${activeProduct.title}`}
          onClick={closeModal}
        >
          <div
            className={styles.modal}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className={styles.modalClose}
              aria-label="Close lookbook"
              onClick={closeModal}
            >
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M3 3l10 10M13 3L3 13" />
              </svg>
            </button>

            <div className={styles.modalMedia}>
              <Image
                key={activeProduct.handle}
                src={activeProduct.image ?? "/assets/categories/3.png"}
                alt={activeProduct.title}
                width={540}
                height={720}
                className={styles.modalImage}
              />
              <span className={styles.modalLookPill}>
                Look {activeIndex + 1} / {items.length}
              </span>
              {items.length > 1 ? (
                <>
                  <button
                    type="button"
                    className={`${styles.modalArrow} ${styles.modalPrev}`}
                    aria-label="Previous look"
                    onClick={prevLook}
                  >
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12.5 4.5L7 10l5.5 5.5" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className={`${styles.modalArrow} ${styles.modalNext}`}
                    aria-label="Next look"
                    onClick={nextLook}
                  >
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7.5 4.5L13 10l-5.5 5.5" />
                    </svg>
                  </button>
                </>
              ) : null}
            </div>

            <div className={styles.modalBody}>
              <p className={styles.modalEyebrow}>
                Jina Fashion Hub · Trending Look
              </p>
              <h3 className={styles.modalTitle}>{activeProduct.title}</h3>

              {activeProduct.reviewCount > 0 ? (
                <StarRating
                  rating={4.4}
                  count={activeProduct.reviewCount}
                  size="md"
                />
              ) : null}

              <div className={styles.modalPriceRow}>
                <span className={styles.modalSale}>
                  {formatInrFromMinor(activeProduct.salePriceMinor)}
                </span>
                {activeHasDiscount ? (
                  <span className={styles.modalCompare}>
                    {formatInrFromMinor(activeProduct.compareAtPriceMinor)}
                  </span>
                ) : null}
                {activeDiscountPct >= 1 ? (
                  <span className={styles.modalDiscount}>
                    {activeDiscountPct}% OFF
                  </span>
                ) : null}
              </div>

              <div>
                <p className={styles.sizeLabel}>Select Size: {selectedSize}</p>
                <div className={styles.sizeRow} role="radiogroup" aria-label="Select size">
                  {SIZES.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      role="radio"
                      aria-checked={selectedSize === sz}
                      className={`${styles.sizeBtn} ${selectedSize === sz ? styles.sizeBtnActive : ""}`}
                      onClick={() => setSelectedSize(sz)}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.modalActions}>
                <div className={styles.modalPrimaryRow}>
                  <button
                    type="button"
                    className={styles.addBtn}
                    onClick={() => {
                      addItem(
                        {
                          id: activeProduct.id,
                          handle: activeProduct.handle,
                          title: activeProduct.title,
                          image: activeProduct.image ?? "/assets/categories/3.png",
                          salePriceMinor: activeProduct.salePriceMinor,
                          compareAtPriceMinor: activeProduct.compareAtPriceMinor,
                        },
                        1,
                        { variant: selectedSize, openCart: true },
                      );
                      closeModal();
                    }}
                  >
                    Add to cart — Size {selectedSize}
                  </button>
                  <WishlistButton
                    handle={activeProduct.handle}
                    title={activeProduct.title}
                    size="md"
                  />
                </div>
                <Link
                  href={`/products/${activeProduct.handle}`}
                  className={styles.viewLink}
                  onClick={closeModal}
                >
                  View product
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
