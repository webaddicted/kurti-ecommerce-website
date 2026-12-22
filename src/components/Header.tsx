"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  IconAccount,
  IconCart,
  IconChevronDown,
  IconClose,
  IconHeart,
  IconMenu,
  IconSearch,
} from "@/components/icons/ThemeIcons";
import { useShop } from "@/components/ShopProvider";
import type { NavItem } from "@/lib/catalog";

type HeaderProps = {
  siteName: string;
  logoSrc: string;
  menu: NavItem[];
};

export function Header({ siteName, logoSrc, menu }: HeaderProps) {
  const pathname = usePathname();
  const { setSearchOpen, setCartOpen, cartCount, wishlistCount, ensureSearchIndex } = useShop();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>("Shop by Category");
  const [scrolled, setScrolled] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const hoverOpenedAtRef = useRef<{ label: string; time: number } | null>(null);

  const cancelDropdownClose = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const scheduleDropdownClose = useCallback(() => {
    cancelDropdownClose();
    closeTimerRef.current = window.setTimeout(() => {
      hoverOpenedAtRef.current = null;
      setOpenDropdown(null);
      closeTimerRef.current = null;
    }, 180);
  }, [cancelDropdownClose]);

  const closeDropdown = useCallback(() => {
    cancelDropdownClose();
    hoverOpenedAtRef.current = null;
    setOpenDropdown(null);
  }, [cancelDropdownClose]);

  const openSearchModal = useCallback(() => {
    setMobileOpen(false);
    closeDropdown();
    ensureSearchIndex();
    setSearchOpen(true);
  }, [closeDropdown, ensureSearchIndex, setSearchOpen]);

  // Close menus on route change
  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setMobileOpen(false);
      setOpenDropdown(null);
    });
    return () => window.cancelAnimationFrame(id);
  }, [pathname]);

  // Scroll shadow elevation
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Outside click & Escape closes desktop dropdown
  useEffect(() => {
    if (!openDropdown) {
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeDropdown();
      }
    };
    const onPointerDown = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        closeDropdown();
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [closeDropdown, openDropdown]);

  // Escape & body lock for mobile drawer
  useEffect(() => {
    if (!mobileOpen) {
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  useEffect(() => {
    return () => {
      cancelDropdownClose();
    };
  }, [cancelDropdownClose]);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header ref={headerRef} className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="page-width header-inner">
        {/* Mobile left actions: Hamburger + Search */}
        <div className="header-mobile-left mobile-only">
          <button
            type="button"
            className="icon-button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <IconClose size={18} /> : <IconMenu size={20} />}
          </button>
          <button
            type="button"
            className="icon-button"
            aria-label="Search"
            onClick={openSearchModal}
          >
            <IconSearch size={20} />
          </button>
        </div>

        {/* Brand logo */}
        <Link href="/" className="header-logo" aria-label={siteName}>
          <Image src={logoSrc} alt={siteName} width={180} height={48} priority />
        </Link>

        {/* Desktop primary navigation */}
        <nav className="header-nav desktop-only" aria-label="Main">
          <ul className="menu-list">
            {menu.map((item) => {
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const isOpen = openDropdown === item.label;
              return (
                <li
                  key={item.label}
                  className="menu-list__item"
                  onMouseEnter={() => {
                    if (hasChildren) {
                      cancelDropdownClose();
                      if (openDropdown !== item.label) {
                        hoverOpenedAtRef.current = { label: item.label, time: Date.now() };
                      }
                      setOpenDropdown(item.label);
                    }
                  }}
                  onMouseLeave={() => {
                    if (hasChildren) {
                      scheduleDropdownClose();
                    }
                  }}
                >
                  {hasChildren ? (
                    <div className={`menu-dropdown${isOpen ? " is-open" : ""}`}>
                      <button
                        type="button"
                        className={`menu-list__link menu-dropdown__trigger${isOpen ? " is-active" : ""}`}
                        aria-expanded={isOpen}
                        aria-haspopup="true"
                        onClick={() => {
                          cancelDropdownClose();
                          const recentHover = hoverOpenedAtRef.current;
                          if (
                            openDropdown === item.label &&
                            recentHover?.label === item.label &&
                            Date.now() - recentHover.time < 300
                          ) {
                            hoverOpenedAtRef.current = null;
                            return;
                          }
                          hoverOpenedAtRef.current = null;
                          setOpenDropdown((prev) => (prev === item.label ? null : item.label));
                        }}
                      >
                        <span>{item.label}</span>
                        <IconChevronDown
                          size={13}
                          className={`menu-dropdown__chevron${isOpen ? " is-rotated" : ""}`}
                        />
                      </button>
                      {isOpen ? (
                        <ul className="submenu" role="menu">
                          <li role="none">
                            <Link
                              href={item.href}
                              role="menuitem"
                              className="submenu__all"
                              onClick={closeDropdown}
                            >
                              Shop All Collections
                            </Link>
                          </li>
                          {item.children?.map((child) => (
                            <li key={child.href} role="none">
                              <Link
                                href={child.href}
                                role="menuitem"
                                onClick={closeDropdown}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className={`menu-list__link${isActive(item.href) ? " is-active" : ""}`}
                    >
                      <span>{item.label}</span>
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right action icons */}
        <div className="header-actions">
          <button
            type="button"
            className="icon-button desktop-only"
            aria-label="Search"
            onClick={openSearchModal}
          >
            <IconSearch size={20} />
          </button>
          <Link href="/account/login" className="icon-button" aria-label="Account">
            <IconAccount size={20} />
          </Link>
          <Link
            href="/wishlist"
            className="icon-button badge-button desktop-only"
            aria-label={`Wishlist${wishlistCount > 0 ? ` (${wishlistCount})` : ""}`}
          >
            <IconHeart size={20} />
            {wishlistCount > 0 ? <span className="cart-badge">{wishlistCount}</span> : null}
          </Link>
          <button
            type="button"
            className="icon-button badge-button"
            aria-label={`Cart${cartCount > 0 ? ` (${cartCount})` : ""}`}
            onClick={() => setCartOpen(true)}
          >
            <IconCart size={20} />
            {cartCount > 0 ? <span className="cart-badge">{cartCount}</span> : null}
          </button>
        </div>
      </div>

      {/* Mobile slide-in navigation drawer */}
      {mobileOpen ? (
        <div
          className="mobile-drawer-overlay mobile-only"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <button
            type="button"
            className="mobile-drawer__backdrop"
            aria-label="Close navigation menu"
            onClick={() => setMobileOpen(false)}
          />
          <aside id="mobile-nav-drawer" className="mobile-drawer__panel">
            <div className="mobile-drawer__head">
              <Link
                href="/"
                className="mobile-drawer__brand"
                onClick={() => setMobileOpen(false)}
                aria-label={siteName}
              >
                <Image src={logoSrc} alt={siteName} width={140} height={38} />
              </Link>
              <button
                type="button"
                className="icon-button"
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
              >
                <IconClose size={16} />
              </button>
            </div>

            <nav className="mobile-drawer__nav" aria-label="Mobile main">
              <ul>
                {menu.map((item) => {
                  const hasChildren = Boolean(item.children && item.children.length > 0);
                  const expanded = openMobileGroup === item.label;
                  return hasChildren ? (
                    <li key={item.label} className="mobile-drawer__group">
                      <button
                        type="button"
                        className="mobile-drawer__accordion"
                        aria-expanded={expanded}
                        onClick={() => setOpenMobileGroup((prev) => (prev === item.label ? null : item.label))}
                      >
                        <span>{item.label}</span>
                        <IconChevronDown
                          size={15}
                          className={`menu-dropdown__chevron${expanded ? " is-rotated" : ""}`}
                        />
                      </button>
                      {expanded ? (
                        <ul className="mobile-sub">
                          <li>
                            <Link href={item.href} onClick={() => setMobileOpen(false)}>
                              All {item.label}
                            </Link>
                          </li>
                          {item.children?.map((child) => (
                            <li key={child.href}>
                              <Link href={child.href} onClick={() => setMobileOpen(false)}>
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  ) : (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className={isActive(item.href) ? "is-active" : undefined}
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mobile-drawer__footer">
              <Link
                href="/wishlist"
                className="mobile-drawer__utility"
                onClick={() => setMobileOpen(false)}
              >
                <IconHeart size={18} />
                <span>Wishlist{wishlistCount > 0 ? ` (${wishlistCount})` : ""}</span>
              </Link>
              <Link
                href="/account/login"
                className="mobile-drawer__utility"
                onClick={() => setMobileOpen(false)}
              >
                <IconAccount size={18} />
                <span>Account</span>
              </Link>
            </div>
          </aside>
        </div>
      ) : null}
    </header>
  );
}
