"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type MouseEvent,
} from "react";
import { IconClose, IconMinus, IconPlus } from "@/components/icons/ThemeIcons";
import { ProductCard } from "@/components/ProductCard";
import { useShop } from "@/components/ShopProvider";
import { SizeChartModal } from "@/components/SizeChartModal";
import { StarRating } from "@/components/StarRating";
import { WishlistButton } from "@/components/WishlistButton";
import type { Product } from "@/lib/catalog";
import { formatInrFromMinor } from "@/lib/money";
import styles from "@/components/ProductDetailClient.module.css";

type ProductDetailClientProps = {
  product: Product;
  relatedProducts: Product[];
  collectionCrumb: { label: string; href: string };
};

type ReviewEntry = {
  id: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  verified: boolean;
};

const SIZES = ["XS", "S", "M", "L", "XL", "2XL", "3XL"] as const;

const GALLERY_VIEWS = [
  { id: "full", label: "Full Look", objectPosition: "50% 15%", scale: 1 },
  { id: "detail", label: "Detail Zoom", objectPosition: "50% 38%", scale: 1.48 },
  { id: "hem", label: "Lower Flared View", objectPosition: "50% 82%", scale: 1.38 },
] as const;

const DEFAULT_REVIEWS: ReviewEntry[] = [
  {
    id: "seed-1",
    author: "Priya Mehta",
    rating: 5,
    title: "Gorgeous festive look & rich fabric",
    body: "Ordered size M for a family wedding and the fit was spot on. The detailing catches the light beautifully without feeling heavy.",
    date: "2026-10-18",
    verified: true,
  },
  {
    id: "seed-2",
    author: "Neha Sharma",
    rating: 5,
    title: "Quick delivery and neat finishing",
    body: "Reached Ahmedabad in 3 days. Stitching and dupatta finish are genuinely impressive for this price range.",
    date: "2026-09-29",
    verified: true,
  },
  {
    id: "seed-3",
    author: "Kavita Patel",
    rating: 4,
    title: "True to colour shown in photos",
    body: "Shade matches the pictures closely. I sized up slightly for extra comfort and it drapes wonderfully.",
    date: "2026-09-07",
    verified: true,
  },
  {
    id: "seed-4",
    author: "Ananya Verma",
    rating: 4,
    title: "Received so many compliments",
    body: "Wore this for a festive evening dinner. Breathable lining and flattering silhouette throughout the night.",
    date: "2026-08-21",
    verified: true,
  },
];

function deriveSpecs(product: Product) {
  const text = `${product.title} ${product.productType ?? ""} ${(product.tags ?? []).join(" ")}`.toLowerCase();

  let category = "Ethnic Ensemble";
  let includes = "Top, Bottom & Matching Dupatta";
  if (/lehenga|lahenga/.test(text)) {
    category = "Lehenga Choli Set";
    includes = "Flared Lehenga, Blouse Piece & Dupatta";
  } else if (/saree/.test(text)) {
    category = "Saree";
    includes = "5.5m Saree with 0.8m Unstitched Blouse Piece";
  } else if (/anarkali/.test(text)) {
    category = "Anarkali Suit Set";
    includes = "Anarkali Kurta, Bottom & Dupatta";
  } else if (/sharara/.test(text)) {
    category = "Sharara Suit Set";
    includes = "Kurta, Flared Sharara & Dupatta";
  } else if (/gown/.test(text)) {
    category = "Gown & Dupatta Set";
    includes = "Full-Length Gown & Matching Dupatta";
  } else if (/co-ord|cord|kurti/.test(text)) {
    category = "Kurti & Suit Set";
    includes = "Kurta & Matching Bottom";
  }

  const workParts: string[] = [];
  if (/mirror/.test(text)) workParts.push("Mirror Work");
  if (/sequin/.test(text)) workParts.push("Sequins Work");
  if (/embroid|kadhai/.test(text)) workParts.push("Embroidery");
  if (/zari/.test(text)) workParts.push("Zari Work");
  if (/print|bandhani|gamathi|position/.test(text)) workParts.push("Traditional Print");
  if (/georgette/.test(text)) workParts.push("Faux Georgette");
  if (/silk/.test(text)) workParts.push("Silk Blend");
  if (/cotton|rayon/.test(text)) workParts.push("Cotton / Rayon Blend");
  if (/organza/.test(text)) workParts.push("Organza");
  if (/net/.test(text)) workParts.push("Soft Net");
  if (/chinon/.test(text)) workParts.push("Chinon");

  const fabricWork =
    workParts.length > 0 ? workParts.join(", ") : "Premium Festive Blend with Fine Finishing";

  let occasion = "Festive, Party & Family Celebrations";
  if (/navratri|gamathi|garba/.test(text)) {
    occasion = "Navratri, Garba & Cultural Festivals";
  } else if (/wedding|bridal|haldi|mehendi/.test(text)) {
    occasion = "Weddings, Sangeet & Festive Occasions";
  } else if (/casual|office|daily/.test(text)) {
    occasion = "Casual, Festive Daywear & Gatherings";
  }

  return [
    { label: "Category", value: category },
    { label: "Fabric / Work", value: fabricWork },
    { label: "Occasion", value: occasion },
    { label: "Package Includes", value: includes },
    { label: "Sizes Available", value: "XS, S, M, L, XL, 2XL, 3XL" },
    { label: "Care Instructions", value: "Dry Clean Recommended (First Wash); Gentle Cold Care" },
  ];
}

function getReviewStorageKey(handle: string): string {
  return `jina-reviews::${handle}`;
}

const REVIEWS_EVENT = "jina-reviews-change";

function subscribeReviews(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(REVIEWS_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(REVIEWS_EVENT, callback);
  };
}

function getEmptyReviewsSnapshot(): string | null {
  return null;
}

function parseLocalReviews(raw: string | null): ReviewEntry[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as ReviewEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function ProductDetailClient({
  product,
  relatedProducts,
  collectionCrumb,
}: ProductDetailClientProps) {
  const router = useRouter();
  const { addItem, showToast } = useShop();

  const mainImageSrc = product.image ?? product.imageUrl ?? "/assets/categories/3.png";
  const [activeView, setActiveView] = useState<(typeof GALLERY_VIEWS)[number]["id"]>("full");
  const [zoomOrigin, setZoomOrigin] = useState<{ x: number; y: number } | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const [selectedSize, setSelectedSize] = useState<string>("M");
  const [qty, setQty] = useState<number>(1);
  const [sizeChartOpen, setSizeChartOpen] = useState(false);

  const [openAccordion, setOpenAccordion] = useState<"details" | "shipping" | null>("details");
  const [showStickyBar, setShowStickyBar] = useState(false);
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const reviewsRef = useRef<HTMLElement | null>(null);

  // Reviews state
  const reviewKey = getReviewStorageKey(product.handle);
  const getReviewsSnapshot = useCallback(() => {
    try {
      return window.localStorage.getItem(reviewKey);
    } catch {
      return null;
    }
  }, [reviewKey]);
  const rawLocalReviews = useSyncExternalStore(
    subscribeReviews,
    getReviewsSnapshot,
    getEmptyReviewsSnapshot
  );
  const localReviews = useMemo(() => parseLocalReviews(rawLocalReviews), [rawLocalReviews]);
  const [sortBy, setSortBy] = useState<"newest" | "highest" | "lowest">("newest");
  const [reviewFormOpen, setReviewFormOpen] = useState(false);
  const [reviewAuthor, setReviewAuthor] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewBody, setReviewBody] = useState("");
  const [reviewError, setReviewError] = useState<string | null>(null);

  useEffect(() => {
    const target = ctaRef.current;
    if (!target || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setShowStickyBar(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0.1 }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen]);

  const saleMinor = product.salePriceMinor ?? 0;
  const compareMinor = product.compareAtPriceMinor ?? 0;
  const hasDiscount = compareMinor > saleMinor && saleMinor > 0;
  const discountPct = hasDiscount
    ? Math.round(((compareMinor - saleMinor) / compareMinor) * 100)
    : 0;
  const emiPerMonth = Math.max(99, Math.round(saleMinor / 100 / 12));

  const currentView = GALLERY_VIEWS.find((v) => v.id === activeView) ?? GALLERY_VIEWS[0];
  const specs = useMemo(() => deriveSpecs(product), [product]);

  const allReviews = useMemo(() => {
    const merged = [...localReviews, ...DEFAULT_REVIEWS];
    if (sortBy === "highest") return [...merged].sort((a, b) => b.rating - a.rating);
    if (sortBy === "lowest") return [...merged].sort((a, b) => a.rating - b.rating);
    return [...merged].sort((a, b) => b.date.localeCompare(a.date));
  }, [localReviews, sortBy]);

  const averageRating = useMemo(() => {
    if (allReviews.length === 0) return 4.6;
    const sum = allReviews.reduce((acc, r) => acc + r.rating, 0);
    return Number((sum / allReviews.length).toFixed(1));
  }, [allReviews]);

  const displayReviewCount = Math.max(product.reviewCount, 0) + localReviews.length || allReviews.length;

  const breakdown = useMemo(() => {
    return [5, 4, 3, 2, 1].map((stars) => {
      const count = allReviews.filter((r) => r.rating === stars).length;
      const pct = allReviews.length > 0 ? Math.round((count / allReviews.length) * 100) : 0;
      return { stars, count, pct };
    });
  }, [allReviews]);

  const handleGalleryMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  const handleAddToCart = (openCart = true) => {
    addItem(
      {
        id: product.id,
        handle: product.handle,
        title: product.title,
        image: mainImageSrc,
        salePriceMinor: product.salePriceMinor,
        compareAtPriceMinor: product.compareAtPriceMinor,
      },
      qty,
      { variant: selectedSize, openCart }
    );
  };

  const handleBuyNow = () => {
    handleAddToCart(false);
    router.push("/cart");
  };

  const copyPromo = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      showToast(`Coupon ${code} copied!`);
    } catch {
      showToast(`Use code ${code} at checkout`);
    }
  };

  const scrollToReviews = () => {
    reviewsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmitReview = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!reviewAuthor.trim() || !reviewTitle.trim() || !reviewBody.trim()) {
      setReviewError("Please fill in your name, title, and review.");
      return;
    }
    const nextEntry: ReviewEntry = {
      id: `local-${Date.now()}`,
      author: reviewAuthor.trim(),
      rating: reviewRating,
      title: reviewTitle.trim(),
      body: reviewBody.trim(),
      date: new Date().toISOString().slice(0, 10),
      verified: false,
    };
    const updated = [nextEntry, ...localReviews];
    try {
      window.localStorage.setItem(reviewKey, JSON.stringify(updated));
      window.dispatchEvent(new Event(REVIEWS_EVENT));
    } catch {
      // ignore storage quota errors
    }
    setReviewAuthor("");
    setReviewRating(5);
    setReviewTitle("");
    setReviewBody("");
    setReviewError(null);
    setReviewFormOpen(false);
    showToast("Thank you! Your review has been posted.");
  };

  return (
    <main className={styles.page}>
      <div className="page-width">
        {/* Breadcrumbs */}
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden>/</span>
          <Link href={collectionCrumb.href}>{collectionCrumb.label}</Link>
          <span aria-hidden>/</span>
          <span className={styles.crumbCurrent} aria-current="page">
            {product.title}
          </span>
        </nav>

        {/* Main 2-column PDP grid */}
        <div className={styles.grid}>
          {/* Gallery */}
          <div className={styles.gallery}>
            <div
              className={styles.mainFrame}
              onMouseMove={handleGalleryMove}
              onMouseLeave={() => setZoomOrigin(null)}
              onClick={() => setLightboxOpen(true)}
              role="button"
              tabIndex={0}
              aria-label="Open product image zoom viewer"
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setLightboxOpen(true);
                }
              }}
            >
              {hasDiscount ? <span className={styles.saleBadge}>Sale</span> : null}
              <Image
                src={mainImageSrc}
                alt={product.title}
                width={900}
                height={1200}
                priority
                className={styles.mainImage}
                style={{
                  objectPosition: currentView.objectPosition,
                  transformOrigin: zoomOrigin ? `${zoomOrigin.x}% ${zoomOrigin.y}%` : "50% 50%",
                  transform: zoomOrigin
                    ? `scale(${Math.max(1.85, currentView.scale)})`
                    : `scale(${currentView.scale})`,
                }}
              />
              <span className={styles.zoomHint}>
                <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                  <path d="m20 20-3.5-3.5M11 8v6M8 11h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                Click to zoom
              </span>
            </div>

            <div className={styles.thumbStrip} role="tablist" aria-label="Image views">
              {GALLERY_VIEWS.map((view) => (
                <button
                  key={view.id}
                  type="button"
                  role="tab"
                  aria-selected={activeView === view.id}
                  className={`${styles.thumbBtn} ${activeView === view.id ? styles.thumbBtnActive : ""}`}
                  onClick={() => setActiveView(view.id)}
                >
                  <div className={styles.thumbImgWrap}>
                    <Image
                      src={mainImageSrc}
                      alt={`${product.title} - ${view.label}`}
                      width={240}
                      height={320}
                      className={styles.thumbImg}
                      style={{
                        objectPosition: view.objectPosition,
                        transform: `scale(${view.scale})`,
                      }}
                    />
                  </div>
                  <span className={styles.thumbLabel}>{view.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className={styles.info}>
            <p className={styles.brandKicker}>Jina Fashion Hub</p>
            <h1 className={styles.title}>{product.title}</h1>

            <button type="button" className={styles.ratingTrigger} onClick={scrollToReviews}>
              <StarRating rating={averageRating} count={displayReviewCount} showCount={false} size="md" />
              <span className={styles.ratingText}>
                {averageRating} ({displayReviewCount} review{displayReviewCount === 1 ? "" : "s"})
              </span>
            </button>

            <div className={styles.priceBlock}>
              <div className={styles.priceRow}>
                <span className={styles.salePrice}>{formatInrFromMinor(product.salePriceMinor)}</span>
                {hasDiscount ? (
                  <>
                    <span className={styles.comparePrice}>
                      {formatInrFromMinor(product.compareAtPriceMinor)}
                    </span>
                    <span className={styles.discountPill}>{discountPct}% OFF</span>
                  </>
                ) : null}
              </div>
              <p className={styles.taxNote}>Inclusive of all taxes · Free shipping across India</p>
            </div>

            {/* Size Selector */}
            <div className={styles.sizeSection}>
              <div className={styles.sizeHeader}>
                <span className={styles.sizeLabel}>
                  Size: <strong>{selectedSize}</strong>
                </span>
                <button
                  type="button"
                  className={styles.sizeChartBtn}
                  onClick={() => setSizeChartOpen(true)}
                >
                  <svg aria-hidden width="15" height="15" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M3 7h18v10H3zM7 7v4M11 7v2.5M15 7v4M19 7v2.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                  Size Chart
                </button>
              </div>
              <div className={styles.sizePills} role="radiogroup" aria-label="Select size">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    type="button"
                    role="radio"
                    aria-checked={selectedSize === size}
                    className={`${styles.sizePill} ${selectedSize === size ? styles.sizePillActive : ""}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & Wishlist */}
            <div className={styles.qtyWishlistRow}>
              <div className={styles.qtyStepper} aria-label="Quantity selector">
                <button
                  type="button"
                  className={styles.qtyBtn}
                  aria-label="Decrease quantity"
                  disabled={qty <= 1}
                  onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                >
                  <IconMinus size={14} />
                </button>
                <span className={styles.qtyValue} aria-live="polite">
                  {qty}
                </span>
                <button
                  type="button"
                  className={styles.qtyBtn}
                  aria-label="Increase quantity"
                  onClick={() => setQty((prev) => Math.min(20, prev + 1))}
                >
                  <IconPlus size={14} />
                </button>
              </div>

              <div className={styles.wishlistWrap}>
                <WishlistButton handle={product.handle} title={product.title} size="md" />
                <span>Save to wishlist</span>
              </div>
            </div>

            {/* Main CTAs */}
            <div ref={ctaRef} className={styles.ctaGroup}>
              <button
                type="button"
                className={styles.atcBtn}
                onClick={() => handleAddToCart(true)}
              >
                Add to cart
              </button>
              <button
                type="button"
                className={styles.buyNowBtn}
                onClick={handleBuyNow}
              >
                Buy it now
              </button>
            </div>

            {/* 2x2 Trust Badges */}
            <div className={styles.trustGrid}>
              <div className={styles.trustCard}>
                <span className={styles.trustIcon}>
                  <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M3 6h11v10H3zM14 9h4l3 3v4h-7V9z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                    <circle cx="7" cy="18" r="2" stroke="currentColor" strokeWidth="1.7" />
                    <circle cx="17.5" cy="18" r="2" stroke="currentColor" strokeWidth="1.7" />
                  </svg>
                </span>
                <div>
                  <p className={styles.trustTitle}>Free Shipping</p>
                  <p className={styles.trustSub}>All over India</p>
                </div>
              </div>
              <div className={styles.trustCard}>
                <span className={styles.trustIcon}>
                  <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5M20 4v4.5h-4.5M20 12a8 8 0 0 1-13.7 5.6L4 15.5M4 20v-4.5h4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <div>
                  <p className={styles.trustTitle}>Easy Returns</p>
                  <p className={styles.trustSub}>7-day exchange</p>
                </div>
              </div>
              <div className={styles.trustCard}>
                <span className={styles.trustIcon}>
                  <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <rect x="4" y="10" width="16" height="10" rx="2" stroke="currentColor" strokeWidth="1.7" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  </svg>
                </span>
                <div>
                  <p className={styles.trustTitle}>Secure Checkout</p>
                  <p className={styles.trustSub}>100% safe & encrypted</p>
                </div>
              </div>
              <div className={styles.trustCard}>
                <span className={styles.trustIcon}>
                  <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                    <path d="m9 12 2 2 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <div>
                  <p className={styles.trustTitle}>Satisfaction Guaranteed</p>
                  <p className={styles.trustSub}>Quality checked dispatch</p>
                </div>
              </div>
            </div>

            {/* Offers & EMI Card */}
            <div className={styles.offersCard}>
              <div className={styles.emiRow}>
                <span>
                  EMI from <span className={styles.emiStrong}>₹{emiPerMonth.toLocaleString("en-IN")}/month</span>
                </span>
                <span className={styles.taxNote}>No-cost options available</span>
              </div>
              <p className={styles.offersTitle}>Available Offers (tap to copy)</p>
              <div className={styles.promoList}>
                <button
                  type="button"
                  className={styles.promoChip}
                  onClick={() => copyPromo("FIRSTORDER25")}
                >
                  <span className={styles.promoCode}>FIRSTORDER25</span>
                  <span>25% off first order</span>
                </button>
                <button
                  type="button"
                  className={styles.promoChip}
                  onClick={() => copyPromo("PREPAID10")}
                >
                  <span className={styles.promoCode}>PREPAID10</span>
                  <span>Extra 10% off prepaid</span>
                </button>
              </div>
            </div>

            {/* Accordions */}
            <div className={styles.accordions}>
              <div className={styles.accordionItem}>
                <button
                  type="button"
                  className={styles.accordionTrigger}
                  aria-expanded={openAccordion === "details"}
                  onClick={() => setOpenAccordion((prev) => (prev === "details" ? null : "details"))}
                >
                  <span>Product Details</span>
                  <svg
                    aria-hidden
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    className={`${styles.accordionChevron} ${openAccordion === "details" ? styles.accordionChevronOpen : ""}`}
                  >
                    <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <div
                  className={`${styles.accordionPanel} ${openAccordion === "details" ? styles.accordionPanelOpen : ""}`}
                >
                  <div className={styles.accordionInner}>
                    <div className={styles.accordionBody}>
                      <table className={styles.specTable}>
                        <tbody>
                          {specs.map((row) => (
                            <tr key={row.label}>
                              <th>{row.label}</th>
                              <td>{row.value}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.accordionItem}>
                <button
                  type="button"
                  className={styles.accordionTrigger}
                  aria-expanded={openAccordion === "shipping"}
                  onClick={() => setOpenAccordion((prev) => (prev === "shipping" ? null : "shipping"))}
                >
                  <span>Shipping Information</span>
                  <svg
                    aria-hidden
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    className={`${styles.accordionChevron} ${openAccordion === "shipping" ? styles.accordionChevronOpen : ""}`}
                  >
                    <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <div
                  className={`${styles.accordionPanel} ${openAccordion === "shipping" ? styles.accordionPanelOpen : ""}`}
                >
                  <div className={styles.accordionInner}>
                    <div className={styles.accordionBody}>
                      <ul className={styles.shippingList}>
                        <li>Orders are quality-checked and dispatched within <strong>24–48 business hours</strong>.</li>
                        <li><strong>Free pan-India shipping</strong> with tracking updates via SMS &amp; email.</li>
                        <li>Estimated delivery: <strong>3–6 working days</strong> across metro and tier-2/3 cities.</li>
                        <li><strong>7-day easy returns &amp; size exchange</strong> for unworn items with original tags intact.</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Reviews */}
        <section ref={reviewsRef} id="reviews" className={styles.reviewsSection}>
          <h2 className={styles.sectionHeading}>Customer Reviews</h2>

          <div className={styles.reviewSummary}>
            <div className={styles.summaryScore}>
              <span className={styles.avgNumber}>{averageRating}</span>
              <StarRating rating={averageRating} showCount={false} size="md" />
              <p className={styles.summaryMeta}>
                Based on {displayReviewCount} review{displayReviewCount === 1 ? "" : "s"}
              </p>
            </div>

            <div className={styles.bars}>
              {breakdown.map((row) => (
                <div key={row.stars} className={styles.barRow}>
                  <span>{row.stars} ★</span>
                  <div className={styles.barTrack}>
                    <div className={styles.barFill} style={{ width: `${row.pct}%` }} />
                  </div>
                  <span>{row.pct}%</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              className={styles.writeReviewBtn}
              onClick={() => setReviewFormOpen((prev) => !prev)}
            >
              {reviewFormOpen ? "Cancel" : "Write a Review"}
            </button>
          </div>

          {reviewFormOpen ? (
            <form className={styles.reviewForm} onSubmit={handleSubmitReview} noValidate>
              <h3 className={styles.reviewFormTitle}>Share your experience</h3>
              <div className={styles.formField}>
                <label>Your Rating</label>
                <div className={styles.starPicker} role="radiogroup" aria-label="Rating out of 5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      role="radio"
                      aria-checked={reviewRating === star}
                      aria-label={`${star} star${star === 1 ? "" : "s"}`}
                      className={`${styles.starPickBtn} ${star <= reviewRating ? styles.starPickBtnActive : ""}`}
                      onClick={() => setReviewRating(star)}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>
              <div className={styles.reviewFormRow}>
                <div className={styles.formField}>
                  <label htmlFor="review-author">Your Name</label>
                  <input
                    id="review-author"
                    type="text"
                    className={styles.formInput}
                    placeholder="e.g., Meera Joshi"
                    value={reviewAuthor}
                    onChange={(event) => setReviewAuthor(event.target.value)}
                  />
                </div>
                <div className={styles.formField}>
                  <label htmlFor="review-title">Review Title</label>
                  <input
                    id="review-title"
                    type="text"
                    className={styles.formInput}
                    placeholder="e.g., Lovely embroidery & fit"
                    value={reviewTitle}
                    onChange={(event) => setReviewTitle(event.target.value)}
                  />
                </div>
              </div>
              <div className={styles.formField}>
                <label htmlFor="review-body">Your Review</label>
                <textarea
                  id="review-body"
                  rows={4}
                  className={styles.formTextarea}
                  placeholder="Tell other shoppers about the fabric, fit, and finish..."
                  value={reviewBody}
                  onChange={(event) => setReviewBody(event.target.value)}
                />
              </div>
              {reviewError ? <p className={styles.formMsg} role="alert">{reviewError}</p> : null}
              <div className={styles.reviewFormActions}>
                <button type="submit" className={styles.buyNowBtn}>
                  Submit Review
                </button>
                <button
                  type="button"
                  className={styles.sizePill}
                  onClick={() => setReviewFormOpen(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : null}

          <div className={styles.reviewToolbar}>
            <span>Showing {allReviews.length} customer reviews</span>
            <label>
              <span className="visually-hidden">Sort reviews</span>
              <select
                className={styles.sortSelect}
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value as "newest" | "highest" | "lowest")}
              >
                <option value="newest">Sort by: Most recent</option>
                <option value="highest">Sort by: Highest rating</option>
                <option value="lowest">Sort by: Lowest rating</option>
              </select>
            </label>
          </div>

          <div className={styles.reviewList}>
            {allReviews.map((review) => (
              <article key={review.id} className={styles.reviewCard}>
                <div className={styles.reviewHead}>
                  <div>
                    <span className={styles.reviewerName}>{review.author}</span>
                    {review.verified ? <span className={styles.verifiedTag}>Verified Buyer</span> : null}
                  </div>
                  <span className={styles.reviewDate}>{review.date}</span>
                </div>
                <StarRating rating={review.rating} showCount={false} size="sm" />
                <h3 className={styles.reviewTitle}>{review.title}</h3>
                <p className={styles.reviewBody}>{review.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 ? (
          <section className={styles.relatedSection}>
            <h2 className={styles.sectionHeading}>You may also like</h2>
            <div className={styles.relatedGrid}>
              {relatedProducts.map((related) => (
                <ProductCard key={related.id} product={related} />
              ))}
            </div>
          </section>
        ) : null}
      </div>

      {/* Size Chart Modal */}
      <SizeChartModal open={sizeChartOpen} onClose={() => setSizeChartOpen(false)} />

      {/* Image Lightbox */}
      {lightboxOpen ? (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Expanded product image"
          onClick={(event) => {
            if (event.target === event.currentTarget) setLightboxOpen(false);
          }}
        >
          <button
            type="button"
            className={styles.lightboxClose}
            aria-label="Close image viewer"
            onClick={() => setLightboxOpen(false)}
          >
            <IconClose size={18} />
          </button>
          <Image
            src={mainImageSrc}
            alt={product.title}
            width={1000}
            height={1333}
            className={styles.lightboxImage}
          />
        </div>
      ) : null}

      {/* Floating Sticky Bottom Add-to-Cart Bar */}
      <div
        className={`${styles.stickyBar} ${showStickyBar ? styles.stickyBarVisible : ""}`}
        aria-hidden={!showStickyBar}
      >
        <div className={styles.stickyInner}>
          <div className={styles.stickyProduct}>
            <Image
              src={mainImageSrc}
              alt=""
              width={46}
              height={60}
              className={styles.stickyThumb}
            />
            <div className={styles.stickyMeta}>
              <p className={styles.stickyTitle}>{product.title}</p>
              <p className={styles.stickySub}>
                {formatInrFromMinor(product.salePriceMinor)}{" "}
                <span className={styles.stickySize}>· Size {selectedSize}</span>
              </p>
            </div>
          </div>
          <button
            type="button"
            className={styles.stickyBtn}
            tabIndex={showStickyBar ? 0 : -1}
            onClick={() => handleAddToCart(true)}
          >
            Add to cart
          </button>
        </div>
      </div>
    </main>
  );
}
