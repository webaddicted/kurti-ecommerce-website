"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { IconChevronLeft, IconChevronRight } from "@/components/icons/ThemeIcons";

const DEFAULT_ANNOUNCEMENTS = [
  "🎉 Get extra 10% discount on prepaid order",
  "Free Shipping All Over India",
];

type AnnouncementBarProps = {
  announcements?: string[];
  fallback?: string;
};

export function AnnouncementBar({ announcements, fallback }: AnnouncementBarProps) {
  const slides = useMemo(() => {
    const cleaned = (announcements ?? []).map((item) => item.trim()).filter(Boolean);
    if (cleaned.length > 0) {
      return cleaned;
    }
    if (fallback?.trim()) {
      return [fallback.trim(), "Free Shipping All Over India"];
    }
    return DEFAULT_ANNOUNCEMENTS;
  }, [announcements, fallback]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const safeIndex = slides.length > 0 ? activeIndex % slides.length : 0;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (slides.length <= 1 || paused) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  return (
    <div
      className="announcement-bar"
      role="region"
      aria-label="Store announcements"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="announcement-bar__inner">
        {slides.length > 1 ? (
          <button
            type="button"
            className="announcement-bar__arrow"
            aria-label="Previous announcement"
            onClick={goPrev}
          >
            <IconChevronLeft size={14} />
          </button>
        ) : (
          <span className="announcement-bar__spacer" aria-hidden />
        )}

        <p key={`${safeIndex}-${slides[safeIndex]}`} className="announcement-bar__text">
          <span>{slides[safeIndex]}</span>
        </p>

        {slides.length > 1 ? (
          <button
            type="button"
            className="announcement-bar__arrow"
            aria-label="Next announcement"
            onClick={goNext}
          >
            <IconChevronRight size={14} />
          </button>
        ) : (
          <span className="announcement-bar__spacer" aria-hidden />
        )}
      </div>
    </div>
  );
}
