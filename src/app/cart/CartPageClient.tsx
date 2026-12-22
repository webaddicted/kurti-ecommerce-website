"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { AddressManager } from "@/components/AddressManager";
import { IconClose, IconMinus, IconPlus } from "@/components/icons/ThemeIcons";
import { ProductCard } from "@/components/ProductCard";
import { useShop } from "@/components/ShopProvider";
import { formatAddressShort, useAddresses, type SavedAddress } from "@/lib/address-store";
import type { Product } from "@/lib/catalog";
import { formatInrFromMinor } from "@/lib/money";
import styles from "@/app/cart/CartPageClient.module.css";

type CartPageClientProps = {
  recommendedProducts: Product[];
  initialOpenCheckout?: boolean;
};

const VALID_COUPONS: Record<string, { pct: number; label: string }> = {
  FIRSTORDER25: { pct: 25, label: "25% off your first order" },
  PREPAID10: { pct: 10, label: "10% off prepaid order" },
};

export function CartPageClient({
  recommendedProducts,
  initialOpenCheckout = false,
}: CartPageClientProps) {
  const {
    cartLines,
    cartCount,
    subtotalMinor,
    updateQty,
    removeItem,
    clearCart,
    hydrated,
    showToast,
  } = useShop();

  const { addresses, selectedAddress } = useAddresses();

  const [discountOpen, setDiscountOpen] = useState(false);
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);

  // Pre-checkout address modal (on /cart before clicking Check out)
  const [addressModalOpen, setAddressModalOpen] = useState(false);

  // Checkout screen modal (also allows changing / adding multiple addresses)
  const [checkoutOpen, setCheckoutOpen] = useState(initialOpenCheckout);
  const [changingCheckoutAddr, setChangingCheckoutAddr] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [orderConfirmation, setOrderConfirmation] = useState<{
    orderId: string;
    totalMinor: number;
    address: SavedAddress;
  } | null>(null);

  useEffect(() => {
    if (!checkoutOpen && !addressModalOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setAddressModalOpen(false);
        setCheckoutOpen(false);
        setChangingCheckoutAddr(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [checkoutOpen, addressModalOpen]);

  const couponInfo = appliedCoupon ? VALID_COUPONS[appliedCoupon] : null;
  const discountMinor = couponInfo ? Math.round((subtotalMinor * couponInfo.pct) / 100) : 0;
  const estimatedTotalMinor = Math.max(0, subtotalMinor - discountMinor);

  const handleApplyCoupon = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      setCouponError("Please enter a discount code.");
      return;
    }
    if (!VALID_COUPONS[code]) {
      setCouponError("Invalid code. Try FIRSTORDER25 or PREPAID10.");
      return;
    }
    setAppliedCoupon(code);
    setCouponError(null);
    setCouponInput("");
    showToast(`Applied ${code} (${VALID_COUPONS[code].pct}% off)!`);
  };

  const handlePlaceOrder = () => {
    if (!selectedAddress) {
      setCheckoutError("Please add and select a delivery address before placing your order.");
      setChangingCheckoutAddr(true);
      return;
    }
    const orderId = `JFH-${Date.now().toString().slice(-6)}`;
    const finalTotal = estimatedTotalMinor;
    setOrderConfirmation({
      orderId,
      totalMinor: finalTotal,
      address: selectedAddress,
    });
    setCheckoutOpen(false);
    setChangingCheckoutAddr(false);
    setCheckoutError(null);
    setAppliedCoupon(null);
    clearCart();
  };

  if (!hydrated) {
    return (
      <main className={styles.page}>
        <div className="page-width">
          <p className={styles.loading}>Loading your cart…</p>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <div className="page-width">
        <h1 className={styles.heading}>
          {orderConfirmation ? "Order Confirmed" : `Cart (${cartCount})`}
        </h1>

        {orderConfirmation ? (
          <div className={styles.emptyBox} role="status">
            <h2 className={styles.emptyTitle}>
              Thank you, {orderConfirmation.address.fullName}!
            </h2>
            <p className={styles.orderId}>Order ID: {orderConfirmation.orderId}</p>
            <div className={styles.confirmationAddress}>
              <strong style={{ color: "#841413" }}>
                Delivering to ({orderConfirmation.address.label}):
              </strong>
              <br />
              {orderConfirmation.address.fullName} — {orderConfirmation.address.phone}
              <br />
              {formatAddressShort(orderConfirmation.address)}
            </div>
            <p className={styles.emptyText}>
              Your local demo order of{" "}
              <strong>{formatInrFromMinor(orderConfirmation.totalMinor)} INR</strong> has been
              recorded. No real payment was charged.
            </p>
            <Link href="/collections/shop-all" className={styles.primaryPill}>
              Continue shopping
            </Link>
          </div>
        ) : cartLines.length === 0 ? (
          <div className={styles.emptyBox}>
            <h2 className={styles.emptyTitle}>Your cart is empty</h2>
            <p className={styles.emptyText}>
              Discover handcrafted lehengas, anarkali suit sets, and festive sarees.
            </p>
            <Link href="/collections/shop-all" className={styles.primaryPill}>
              Continue shopping
            </Link>
          </div>
        ) : (
          <div className={styles.layout}>
            {/* Left column: Items */}
            <ul className={styles.itemsList}>
              {cartLines.map((line) => {
                const unitPrice = line.salePriceMinor ?? 0;
                const comparePrice = line.compareAtPriceMinor ?? 0;
                const hasDiscount = comparePrice > unitPrice && unitPrice > 0;
                return (
                  <li key={line.key} className={styles.lineItem}>
                    <Link href={`/products/${line.handle}`} className={styles.thumbLink}>
                      <Image
                        src={line.image ?? "/assets/categories/3.png"}
                        alt={line.title}
                        width={108}
                        height={144}
                        className={styles.thumb}
                      />
                    </Link>

                    <div className={styles.itemDetails}>
                      <Link href={`/products/${line.handle}`} className={styles.itemTitle}>
                        {line.title}
                      </Link>
                      {line.variant ? (
                        <p className={styles.variant}>Size: {line.variant}</p>
                      ) : null}
                      <div className={styles.priceRow}>
                        <span className={styles.salePrice}>
                          {formatInrFromMinor(line.salePriceMinor)}
                        </span>
                        {hasDiscount ? (
                          <span className={styles.comparePrice}>
                            {formatInrFromMinor(line.compareAtPriceMinor)}
                          </span>
                        ) : null}
                      </div>

                      <div className={styles.controlsRow}>
                        <div className={styles.qtyStepper}>
                          <button
                            type="button"
                            className={styles.qtyBtn}
                            aria-label={`Decrease quantity for ${line.title}`}
                            onClick={() => updateQty(line.key, line.qty - 1)}
                          >
                            <IconMinus size={12} />
                          </button>
                          <span className={styles.qtyValue}>{line.qty}</span>
                          <button
                            type="button"
                            className={styles.qtyBtn}
                            aria-label={`Increase quantity for ${line.title}`}
                            onClick={() => updateQty(line.key, line.qty + 1)}
                          >
                            <IconPlus size={12} />
                          </button>
                        </div>

                        <button
                          type="button"
                          className={styles.trashBtn}
                          aria-label={`Remove ${line.title}`}
                          onClick={() => removeItem(line.key)}
                        >
                          <svg aria-hidden width="15" height="15" viewBox="0 0 24 24" fill="none">
                            <path
                              d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"
                              stroke="currentColor"
                              strokeWidth="1.7"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          Remove
                        </button>
                      </div>
                    </div>

                    <span className={styles.lineTotal}>
                      {formatInrFromMinor(unitPrice * line.qty)}
                    </span>
                  </li>
                );
              })}
            </ul>

            {/* Right column: Summary + Pre-checkout Address */}
            <aside className={styles.summaryCard} aria-label="Order summary">
              <h2 className={styles.summaryTitle}>Summary</h2>

              {/* Pre-Checkout Delivery Address Selector */}
              <div className={styles.addressCard} aria-label="Selected delivery address">
                <div className={styles.addressCardHead}>
                  <p className={styles.addressCardTitle}>Delivery Address</p>
                  <button
                    type="button"
                    className={styles.changeAddrBtn}
                    onClick={() => setAddressModalOpen(true)}
                  >
                    {selectedAddress ? "Change / Add" : "+ Add Address"}
                  </button>
                </div>
                {selectedAddress ? (
                  <>
                    <div className={styles.addrBadgeRow}>
                      <p className={styles.addrName}>{selectedAddress.fullName}</p>
                      <span className={styles.addrLabelPill}>{selectedAddress.label}</span>
                      {selectedAddress.isDefault ? (
                        <span className={styles.addrLabelPill}>Default</span>
                      ) : null}
                    </div>
                    <p className={styles.addrText}>{formatAddressShort(selectedAddress)}</p>
                    <p className={styles.addrPhone}>Phone: {selectedAddress.phone}</p>
                    {addresses.length > 1 ? (
                      <p className={styles.addrPhone}>
                        {addresses.length} saved addresses available
                      </p>
                    ) : null}
                  </>
                ) : (
                  <p className={styles.addrEmptyText}>
                    No address selected yet. Add one or more addresses before checkout.
                  </p>
                )}
                <Link href="/account/addresses" className={styles.addrFooterLink}>
                  Manage saved addresses
                </Link>
              </div>

              <div className={styles.discountBox}>
                <button
                  type="button"
                  className={styles.discountToggle}
                  aria-expanded={discountOpen}
                  onClick={() => setDiscountOpen((prev) => !prev)}
                >
                  <span>Discount code</span>
                  <span aria-hidden>{discountOpen ? "−" : "+"}</span>
                </button>
                {discountOpen ? (
                  <div className={styles.discountContent}>
                    <form className={styles.discountForm} onSubmit={handleApplyCoupon}>
                      <input
                        type="text"
                        placeholder="Enter code"
                        aria-label="Discount code"
                        className={styles.discountInput}
                        value={couponInput}
                        onChange={(event) => {
                          setCouponInput(event.target.value);
                          setCouponError(null);
                        }}
                      />
                      <button type="submit" className={styles.applyBtn}>
                        Apply
                      </button>
                    </form>
                    <p className={styles.couponHints}>
                      Try <strong>FIRSTORDER25</strong> (25% off) or <strong>PREPAID10</strong> (10% off)
                    </p>
                    {couponError ? (
                      <p className={styles.couponError} role="alert">
                        {couponError}
                      </p>
                    ) : null}
                    {appliedCoupon && couponInfo ? (
                      <span className={styles.appliedChip}>
                        {appliedCoupon} (−{couponInfo.pct}%)
                        <button
                          type="button"
                          className={styles.chipRemove}
                          aria-label={`Remove coupon ${appliedCoupon}`}
                          onClick={() => setAppliedCoupon(null)}
                        >
                          ×
                        </button>
                      </span>
                    ) : null}
                  </div>
                ) : null}
              </div>

              <div className={styles.summaryRow}>
                <span>Subtotal</span>
                <span>{formatInrFromMinor(subtotalMinor)}</span>
              </div>

              {discountMinor > 0 && appliedCoupon ? (
                <div className={styles.summaryRow}>
                  <span>Discount ({appliedCoupon})</span>
                  <span className={styles.discountValue}>
                    −{formatInrFromMinor(discountMinor)}
                  </span>
                </div>
              ) : null}

              <div className={styles.summaryRow}>
                <span>Shipping</span>
                <span className={styles.freeText}>Free</span>
              </div>

              <div className={styles.totalRow}>
                <span className={styles.totalLabel}>Estimated total</span>
                <span className={styles.totalAmount}>
                  {formatInrFromMinor(estimatedTotalMinor)} INR
                </span>
              </div>
              <p className={styles.taxNote}>Inclusive of all taxes. Free shipping pan-India.</p>

              <button
                type="button"
                className={styles.checkoutBtn}
                onClick={() => {
                  setChangingCheckoutAddr(!selectedAddress);
                  setCheckoutError(null);
                  setCheckoutOpen(true);
                }}
              >
                Check out
              </button>
              <Link href="/collections/shop-all" className={styles.continueLink}>
                Continue shopping
              </Link>
            </aside>
          </div>
        )}

        {/* You may also like */}
        {recommendedProducts.length > 0 ? (
          <section className={styles.relatedSection}>
            <h2 className={styles.relatedHeading}>You may also like</h2>
            <div className={styles.relatedGrid}>
              {recommendedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        ) : null}
      </div>

      {/* Pre-Checkout Address Picker Modal */}
      {addressModalOpen ? (
        <div
          className={styles.modalOverlay}
          role="dialog"
          aria-modal="true"
          aria-labelledby="select-address-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) setAddressModalOpen(false);
          }}
        >
          <div className={styles.modalDialog}>
            <div className={styles.modalHeader}>
              <h2 id="select-address-title" className={styles.modalTitle}>
                Select Delivery Address
              </h2>
              <button
                type="button"
                className={styles.modalClose}
                aria-label="Close address selector"
                onClick={() => setAddressModalOpen(false)}
              >
                <IconClose size={14} />
              </button>
            </div>
            <div className={styles.modalBody}>
              <AddressManager
                mode="picker"
                startAddingIfEmpty
                onSelect={() => setAddressModalOpen(false)}
              />
            </div>
          </div>
        </div>
      ) : null}

      {/* Demo Checkout Modal with Change / Add Address */}
      {checkoutOpen && cartLines.length > 0 ? (
        <div
          className={styles.modalOverlay}
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-checkout-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setCheckoutOpen(false);
              setChangingCheckoutAddr(false);
            }
          }}
        >
          <div className={styles.modalDialog}>
            <div className={styles.modalHeader}>
              <h2 id="demo-checkout-title" className={styles.modalTitle}>
                Demo Checkout
              </h2>
              <button
                type="button"
                className={styles.modalClose}
                aria-label="Close checkout"
                onClick={() => {
                  setCheckoutOpen(false);
                  setChangingCheckoutAddr(false);
                }}
              >
                <IconClose size={14} />
              </button>
            </div>
            <div className={styles.modalBody}>
              <p className={styles.demoBanner}>
                Local demo storefront — no real payment or order is sent to any external server.
              </p>

              {/* Step 1: Delivery Address with Change / Add Multiple Addresses */}
              <div style={{ marginBottom: 16 }}>
                {changingCheckoutAddr || !selectedAddress ? (
                  <div className={styles.addressCard}>
                    <div className={styles.addressCardHead}>
                      <p className={styles.addressCardTitle}>Choose / Add Delivery Address</p>
                      {selectedAddress ? (
                        <button
                          type="button"
                          className={styles.changeAddrBtn}
                          onClick={() => setChangingCheckoutAddr(false)}
                        >
                          Done
                        </button>
                      ) : null}
                    </div>
                    <AddressManager
                      mode="picker"
                      startAddingIfEmpty
                      onSelect={() => {
                        setChangingCheckoutAddr(false);
                        setCheckoutError(null);
                      }}
                    />
                  </div>
                ) : (
                  <div className={styles.addressCard}>
                    <div className={styles.addressCardHead}>
                      <p className={styles.addressCardTitle}>1. Delivering To</p>
                      <button
                        type="button"
                        className={styles.changeAddrBtn}
                        onClick={() => setChangingCheckoutAddr(true)}
                      >
                        Change address
                      </button>
                    </div>
                    <div className={styles.addrBadgeRow}>
                      <p className={styles.addrName}>{selectedAddress.fullName}</p>
                      <span className={styles.addrLabelPill}>{selectedAddress.label}</span>
                      {selectedAddress.isDefault ? (
                        <span className={styles.addrLabelPill}>Default</span>
                      ) : null}
                    </div>
                    <p className={styles.addrText}>{formatAddressShort(selectedAddress)}</p>
                    <p className={styles.addrPhone}>Phone: {selectedAddress.phone}</p>
                  </div>
                )}
              </div>

              {/* Order items summary */}
              <div className={styles.checkoutItemsMini}>
                <strong>Order Summary:</strong> {cartCount} item{cartCount === 1 ? "" : "s"}
                {appliedCoupon && couponInfo ? ` · Coupon ${appliedCoupon} (−${couponInfo.pct}%)` : ""}
                {" · "}Shipping: <strong style={{ color: "#215b24" }}>Free</strong>
              </div>

              <div className={styles.totalRow} style={{ marginTop: 4, marginBottom: 14 }}>
                <span className={styles.totalLabel}>Payable Total</span>
                <span className={styles.totalAmount}>
                  {formatInrFromMinor(estimatedTotalMinor)} INR
                </span>
              </div>

              {checkoutError ? (
                <p className={styles.couponError} role="alert" style={{ marginBottom: 12 }}>
                  {checkoutError}
                </p>
              ) : null}

              <button
                type="button"
                className={styles.checkoutBtn}
                onClick={handlePlaceOrder}
                disabled={changingCheckoutAddr && !selectedAddress}
              >
                Place Demo Order
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}
