import { useId } from "react";

type StarRatingProps = {
  rating?: number;
  count?: number;
  showCount?: boolean;
  size?: "sm" | "md";
};

export function StarRating({
  rating,
  count,
  showCount = true,
  size = "sm",
}: StarRatingProps) {
  const gradIdPrefix = useId().replace(/:/g, "");
  const effectiveRating =
    typeof rating === "number" && !Number.isNaN(rating)
      ? Math.max(0, Math.min(5, rating))
      : count && count > 0
        ? 4.4
        : 0;

  if (effectiveRating <= 0 && (!count || count <= 0)) {
    return null;
  }

  const px = size === "md" ? 16 : 13;
  const formattedRating = effectiveRating.toFixed(1);
  const ariaLabel =
    count && count > 0
      ? `Rated ${formattedRating} out of 5 stars based on ${count} review${count === 1 ? "" : "s"}`
      : `Rated ${formattedRating} out of 5 stars`;

  return (
    <span
      className="inline-flex items-center gap-1.5 leading-none"
      role="img"
      aria-label={ariaLabel}
    >
      <span className="inline-flex items-center gap-[2px]" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((index) => {
          const fillRatio = Math.max(0, Math.min(1, effectiveRating - index));
          const isFull = fillRatio >= 0.85;
          const isHalf = fillRatio > 0.15 && fillRatio < 0.85;
          const gradId = `${gradIdPrefix}-star-${index}`;

          return (
            <svg
              key={index}
              width={px}
              height={px}
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ display: "block", flexShrink: 0 }}
            >
              {isHalf ? (
                <defs>
                  <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset={`${Math.round(fillRatio * 100)}%`} stopColor="#e0a800" />
                    <stop offset={`${Math.round(fillRatio * 100)}%`} stopColor="#e6dfd3" />
                  </linearGradient>
                </defs>
              ) : null}
              <path
                d="M10 1.6l2.47 5.01 5.53.8-4 3.9.94 5.51L10 14.22l-4.94 2.6.94-5.51-4-3.9 5.53-.8L10 1.6z"
                fill={
                  isFull
                    ? "#e0a800"
                    : isHalf
                      ? `url(#${gradId})`
                      : "transparent"
                }
                stroke={isFull || isHalf ? "#e0a800" : "#cfc6b8"}
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
            </svg>
          );
        })}
      </span>
      {showCount && typeof count === "number" && count > 0 ? (
        <span
          style={{
            fontSize: size === "md" ? "0.8125rem" : "0.75rem",
            color: "#666666",
            fontFamily: "var(--font-accent, Inter, sans-serif)",
            fontVariantNumeric: "tabular-nums",
            lineHeight: 1,
          }}
        >
          ({count})
        </span>
      ) : null}
    </span>
  );
}
