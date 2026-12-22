"use client";

import { useEffect, useState } from "react";
import { IconClose } from "@/components/icons/ThemeIcons";
import styles from "@/components/SizeChartModal.module.css";

type SizeChartModalProps = {
  open: boolean;
  onClose: () => void;
};

const SUIT_SIZES = [
  { size: "XS", bust: '34"', waist: '28"', hips: '36"', length: '44"' },
  { size: "S", bust: '36"', waist: '30"', hips: '38"', length: '45"' },
  { size: "M", bust: '38"', waist: '32"', hips: '40"', length: '46"' },
  { size: "L", bust: '40"', waist: '34"', hips: '42"', length: '47"' },
  { size: "XL", bust: '42"', waist: '36"', hips: '44"', length: '48"' },
  { size: "2XL", bust: '44"', waist: '38"', hips: '46"', length: '49"' },
  { size: "3XL", bust: '46"', waist: '40"', hips: '48"', length: '50"' },
];

const PENT_SIZES = [
  { size: "XS", waist: '26–28"', hip: '36"', length: '37"' },
  { size: "S", waist: '28–30"', hip: '38"', length: '38"' },
  { size: "M", waist: '30–32"', hip: '40"', length: '38.5"' },
  { size: "L", waist: '32–34"', hip: '42"', length: '39"' },
  { size: "XL", waist: '34–36"', hip: '44"', length: '39.5"' },
  { size: "2XL", waist: '36–38"', hip: '46"', length: '40"' },
  { size: "3XL", waist: '38–40"', hip: '48"', length: '40.5"' },
];

export function SizeChartModal({ open, onClose }: SizeChartModalProps) {
  const [view, setView] = useState<"all" | "suit" | "pent">("all");

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-labelledby="size-chart-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className={styles.dialog}>
        <div className={styles.header}>
          <div className={styles.titleGroup}>
            <svg
              aria-hidden
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              className={styles.titleIcon}
            >
              <path
                d="M3 7h18v10H3zM7 7v4M11 7v2.5M15 7v4M19 7v2.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <h2 id="size-chart-title" className={styles.title}>
              Size Chart (in inches)
            </h2>
          </div>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close size chart"
          >
            <IconClose size={14} />
          </button>
        </div>

        <div className={styles.body}>
          <div className={styles.tabs} role="tablist" aria-label="Size chart category">
            <button
              type="button"
              role="tab"
              aria-selected={view === "all"}
              className={`${styles.tab} ${view === "all" ? styles.tabActive : ""}`}
              onClick={() => setView("all")}
            >
              Both Charts
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === "suit"}
              className={`${styles.tab} ${view === "suit" ? styles.tabActive : ""}`}
              onClick={() => setView("suit")}
            >
              Standard Suit Size
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === "pent"}
              className={`${styles.tab} ${view === "pent" ? styles.tabActive : ""}`}
              onClick={() => setView("pent")}
            >
              Standard Pent Size
            </button>
          </div>

          {(view === "all" || view === "suit") && (
            <section className={styles.section}>
              <h3 className={styles.subtitle}>Standard Suit Size</h3>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Size</th>
                      <th>Bust</th>
                      <th>Waist</th>
                      <th>Hips</th>
                      <th>Length</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SUIT_SIZES.map((row) => (
                      <tr key={row.size}>
                        <td>{row.size}</td>
                        <td>{row.bust}</td>
                        <td>{row.waist}</td>
                        <td>{row.hips}</td>
                        <td>{row.length}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {(view === "all" || view === "pent") && (
            <section className={styles.section}>
              <h3 className={styles.subtitle}>Standard Pent Size</h3>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Size</th>
                      <th>Waist</th>
                      <th>Hip</th>
                      <th>Length</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PENT_SIZES.map((row) => (
                      <tr key={row.size}>
                        <td>{row.size}</td>
                        <td>{row.waist}</td>
                        <td>{row.hip}</td>
                        <td>{row.length}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          <p className={styles.note}>
            <strong>How to measure:</strong> All measurements are standard garment measurements in
            inches. If you are between sizes, we recommend selecting the next size up for a relaxed
            festive fit. Margin of ±0.5 inch may occur due to handcrafted tailoring.
          </p>
        </div>
      </div>
    </div>
  );
}
