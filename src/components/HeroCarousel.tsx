"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./HeroCarousel.module.css";

type Slide = { link: string; image: string; alt?: string };

type HeroCarouselProps = {
  slides: Slide[];
  variant?: "primary" | "secondary";
};

const AUTO_INTERVAL_MS = 5500;

export function HeroCarousel({
  slides,
  variant = "primary",
}: HeroCarouselProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [timerResetKey, setTimerResetKey] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef<number>(0);

  const count = slides.length;
  const safeIndex = count > 0 ? index % count : 0;

  const goTo = useCallback(
    (nextIndex: number) => {
      if (count <= 0) return;
      const wrapped = ((nextIndex % count) + count) % count;
      setIndex(wrapped);
      setTimerResetKey((k) => k + 1);
    },
    [count],
  );

  const goNext = useCallback(() => goTo(safeIndex + 1), [goTo, safeIndex]);
  const goPrev = useCallback(() => goTo(safeIndex - 1), [goTo, safeIndex]);

  useEffect(() => {
    if (count <= 1 || paused) {
      return undefined;
    }
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
      setTimerResetKey((k) => k + 1);
    }, AUTO_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [count, paused, timerResetKey]);

  if (count === 0) {
    return null;
  }

  const labelPrefix =
    variant === "secondary" ? "Featured editorial banner" : "Promotions";

  return (
    <section
      className={`${styles.carousel} ${variant === "secondary" ? styles.secondary : styles.primary}`}
      aria-label={labelPrefix}
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0]?.clientX ?? null;
        touchDeltaX.current = 0;
        setPaused(true);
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
        setPaused(false);
        if (Math.abs(delta) >= 42 && count > 1) {
          if (delta < 0) {
            goNext();
          } else {
            goPrev();
          }
        }
      }}
    >
      <div className={styles.track}>
        {slides.map((slide, slideIdx) => {
          const isActive = slideIdx === safeIndex;
          const slideLabel =
            slide.alt?.trim() ||
            `View collection from slide ${slideIdx + 1} of ${count}`;

          return (
            <Link
              key={`${slide.image}-${slideIdx}`}
              href={slide.link}
              className={`${styles.slide} ${isActive ? styles.slideActive : ""}`}
              aria-label={slideLabel}
              aria-hidden={!isActive}
              tabIndex={isActive ? 0 : -1}
              id={`${variant}-hero-slide-${slideIdx}`}
              role="tabpanel"
            >
              <Image
                src={slide.image}
                alt=""
                fill
                sizes="100vw"
                aria-hidden="true"
                className={styles.slideAmbient}
                loading="eager"
              />
              <Image
                src={slide.image}
                alt={slide.alt ?? ""}
                fill
                sizes="100vw"
                priority={variant === "primary" && slideIdx === 0}
                loading="eager"
                className={styles.slideImage}
              />
            </Link>
          );
        })}
        <div className={styles.slideScrim} aria-hidden="true" />
      </div>

      {count > 1 ? (
        <div className={styles.controlsBar}>
          <button
            type="button"
            className={`${styles.arrow} ${styles.arrowPrev}`}
            aria-label="Previous slide"
            onClick={(event) => {
              event.preventDefault();
              goPrev();
            }}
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

          <div
            className={styles.dots}
            role="tablist"
            aria-label="Slide navigation"
          >
            {slides.map((_, dotIndex) => {
              const isActive = dotIndex === safeIndex;
              return (
                <button
                  key={dotIndex}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`${variant}-hero-slide-${dotIndex}`}
                  aria-label={`Go to slide ${dotIndex + 1}`}
                  className={`${styles.dot} ${isActive ? styles.dotActive : ""}`}
                  onClick={() => goTo(dotIndex)}
                >
                  {isActive ? (
                    <span
                      key={`${timerResetKey}-${dotIndex}`}
                      className={`${styles.progressFill} ${paused ? styles.progressPaused : ""}`}
                      aria-hidden="true"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className={`${styles.arrow} ${styles.arrowNext}`}
            aria-label="Next slide"
            onClick={(event) => {
              event.preventDefault();
              goNext();
            }}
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
        </div>
      ) : null}
    </section>
  );
}
