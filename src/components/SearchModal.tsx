"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { IconClose } from "@/components/icons/ThemeIcons";
import { useShop } from "@/components/ShopProvider";
import { formatInrFromMinor } from "@/lib/money";

const TRENDING_TERMS = ["Anarkali", "Lehenga", "Saree", "Sharara", "Gown", "Navratri"];

export function SearchModal() {
  const router = useRouter();
  const { searchOpen, setSearchOpen, searchIndex, searchReady, ensureSearchIndex } = useShop();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const closeSearch = () => setSearchOpen(false);

  useEffect(() => {
    if (!searchOpen) {
      const id = window.requestAnimationFrame(() => setQuery(""));
      return () => window.cancelAnimationFrame(id);
    }
    ensureSearchIndex();
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [ensureSearchIndex, searchOpen, setSearchOpen]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (trimmed.length < 2) {
      return [];
    }
    const tokens = trimmed.split(/\s+/);
    return searchIndex
      .filter((item) => {
        const haystack = `${item.title} ${item.handle} ${(item.tags ?? []).join(" ")}`.toLowerCase();
        return tokens.every((token) => haystack.includes(token));
      })
      .slice(0, 8);
  }, [query, searchIndex]);

  if (!searchOpen) {
    return null;
  }

  const trimmedQuery = query.trim();

  return (
    <div className="search-modal" role="dialog" aria-modal="true" aria-labelledby="search-title">
      <button
        type="button"
        className="search-modal__backdrop"
        aria-label="Close search"
        onClick={closeSearch}
      />
      <div className="search-modal__panel">
        <div className="search-modal__head">
          <h2 id="search-title">Search our store</h2>
          <button type="button" className="icon-button" aria-label="Close search" onClick={closeSearch}>
            <IconClose size={16} />
          </button>
        </div>

        <form
          className="search-modal__form"
          onSubmit={(event) => {
            event.preventDefault();
            if (trimmedQuery) {
              closeSearch();
              router.push(`/search?q=${encodeURIComponent(trimmedQuery)}`);
            }
          }}
        >
          <div className="search-modal__input-wrap">
            <input
              ref={inputRef}
              type="text"
              enterKeyHint="search"
              name="q"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search anarkalis, lehengas, sarees…"
              autoComplete="off"
            />
            {query ? (
              <button
                type="button"
                className="search-modal__clear"
                aria-label="Clear search query"
                onClick={() => {
                  setQuery("");
                  inputRef.current?.focus();
                }}
              >
                <IconClose size={12} />
              </button>
            ) : null}
          </div>
          <button type="submit" className="button button-primary search-modal__submit">
            Search
          </button>
        </form>

        <div className="search-modal__chips" aria-label="Trending searches">
          <span className="search-modal__chips-label">Trending:</span>
          {TRENDING_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              className={`search-chip${trimmedQuery.toLowerCase() === term.toLowerCase() ? " is-active" : ""}`}
              onClick={() => {
                setQuery(term);
                inputRef.current?.focus();
              }}
            >
              {term}
            </button>
          ))}
        </div>

        <div className="search-modal__results" aria-live="polite">
          {!searchReady ? <p className="search-modal__hint">Loading catalog…</p> : null}
          {searchReady && trimmedQuery.length < 2 ? (
            <p className="search-modal__hint">Type at least 2 characters or tap a trending style above.</p>
          ) : null}
          {searchReady && trimmedQuery.length >= 2 && results.length === 0 ? (
            <p className="search-modal__hint">No products found for “{trimmedQuery}”.</p>
          ) : null}

          {results.length > 0 ? (
            <ul className="search-results">
              {results.map((item) => {
                const onSale =
                  item.compareAtPriceMinor != null &&
                  item.salePriceMinor != null &&
                  item.compareAtPriceMinor > item.salePriceMinor;
                return (
                  <li key={item.handle}>
                    <Link
                      href={`/products/${item.handle}`}
                      className="search-result"
                      onClick={closeSearch}
                    >
                      <div className="search-result__thumb">
                        <Image
                          src={item.image || "/assets/categories/3.png"}
                          alt={item.title}
                          width={60}
                          height={80}
                        />
                        {onSale ? <span className="search-result__badge">Sale</span> : null}
                      </div>
                      <span className="search-result__text">
                        <span className="search-result__title">{item.title}</span>
                        <span className="search-result__prices">
                          <span className="search-result__price">
                            {formatInrFromMinor(item.salePriceMinor)}
                          </span>
                          {onSale ? (
                            <span className="search-result__compare">
                              {formatInrFromMinor(item.compareAtPriceMinor)}
                            </span>
                          ) : null}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : null}

          {results.length > 0 ? (
            <Link
              href={`/search?q=${encodeURIComponent(trimmedQuery)}`}
              className="search-modal__view-all"
              onClick={closeSearch}
            >
              View all results for “{trimmedQuery}” →
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}
