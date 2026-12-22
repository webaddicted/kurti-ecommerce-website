"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import {
  IconClose,
  IconMinus,
  IconPlus,
  IconTag,
  IconTrash,
  IconTruck,
} from "@/components/icons/ThemeIcons";
import { useShop } from "@/components/ShopProvider";
import { formatInrFromMinor } from "@/lib/money";

export function CartDrawer() {
  const {
    cartOpen,
    setCartOpen,
    cartLines,
    cartCount,
    subtotalMinor,
    updateQty,
    removeItem,
  } = useShop();

  const closeCart = () => setCartOpen(false);

  useEffect(() => {
    if (!cartOpen) {
      return undefined;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCartOpen(false);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [cartOpen, setCartOpen]);

  if (!cartOpen) {
    return null;
  }

  return (
    <div className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
      <button
        type="button"
        className="cart-drawer__backdrop"
        aria-label="Close cart"
        onClick={closeCart}
      />
      <aside className="cart-drawer__panel">
        <div className="cart-drawer__head">
          <h2 id="cart-title">Your cart ({cartCount})</h2>
          <button type="button" className="icon-button" aria-label="Close cart" onClick={closeCart}>
            <IconClose size={16} />
          </button>
        </div>

        <div className="cart-drawer__shipping-bar">
          <IconTruck size={16} />
          <span>Free shipping all over India</span>
        </div>

        {cartLines.length === 0 ? (
          <div className="cart-drawer__empty">
            <p className="cart-drawer__empty-title">Your bag is empty</p>
            <p className="cart-drawer__empty-sub">
              Explore our curated ethnic wear and festive collections.
            </p>
            <Link href="/collections/shop-all" className="button button-primary" onClick={closeCart}>
              Continue shopping
            </Link>
          </div>
        ) : (
          <>
            <ul className="cart-lines">
              {cartLines.map((line) => {
                const hasCompare =
                  line.compareAtPriceMinor != null &&
                  line.salePriceMinor != null &&
                  line.compareAtPriceMinor > line.salePriceMinor;
                return (
                  <li key={line.key} className="cart-line">
                    <Link
                      href={`/products/${line.handle}`}
                      className="cart-line__thumb"
                      aria-label={`View ${line.title}`}
                      onClick={closeCart}
                    >
                      <Image
                        src={line.image || "/assets/categories/3.png"}
                        alt={line.title}
                        width={76}
                        height={102}
                      />
                    </Link>
                    <div className="cart-line__info">
                      <Link
                        href={`/products/${line.handle}`}
                        className="cart-line__title"
                        onClick={closeCart}
                      >
                        {line.title}
                      </Link>
                      {line.variant ? (
                        <p className="cart-line__variant">Size: {line.variant}</p>
                      ) : null}
                      <div className="cart-line__prices">
                        <span className="cart-line__price">
                          {formatInrFromMinor(line.salePriceMinor)}
                        </span>
                        {hasCompare ? (
                          <span className="cart-line__compare">
                            {formatInrFromMinor(line.compareAtPriceMinor)}
                          </span>
                        ) : null}
                      </div>
                      <div className="cart-line__qty">
                        <div className="cart-line__stepper">
                          <button
                            type="button"
                            className="qty-button"
                            aria-label={`Decrease quantity of ${line.title}`}
                            onClick={() => updateQty(line.key, line.qty - 1)}
                          >
                            <IconMinus size={12} />
                          </button>
                          <span className="cart-line__qty-val">{line.qty}</span>
                          <button
                            type="button"
                            className="qty-button"
                            aria-label={`Increase quantity of ${line.title}`}
                            onClick={() => updateQty(line.key, line.qty + 1)}
                          >
                            <IconPlus size={12} />
                          </button>
                        </div>
                        <button
                          type="button"
                          className="cart-line__remove"
                          aria-label={`Remove ${line.title}`}
                          onClick={() => removeItem(line.key)}
                        >
                          <IconTrash size={15} />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="cart-drawer__footer">
              <div className="cart-drawer__promo">
                <IconTag size={14} />
                <span>
                  Use <strong>FIRSTORDER25</strong> for 25% off
                </span>
              </div>
              <p className="cart-drawer__subtotal">
                <span>Subtotal</span>
                <strong>{formatInrFromMinor(subtotalMinor)}</strong>
              </p>
              <p className="cart-drawer__note">Taxes included. Extra 10% off on prepaid orders.</p>
              <div className="cart-drawer__actions">
                <Link href="/cart" className="button button-secondary" onClick={closeCart}>
                  View cart
                </Link>
                <Link href="/cart?checkout=1" className="button button-primary" onClick={closeCart}>
                  Check out
                </Link>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
