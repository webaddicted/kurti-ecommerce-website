import type { Metadata } from "next";
import Link from "next/link";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProductCard } from "@/components/ProductCard";
import { getFeaturedProducts, getNavigation, getProducts, getSite } from "@/lib/catalog";

type PageProps = { searchParams: Promise<{ q?: string }> };

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const { q = "" } = await searchParams;
  const site = getSite();
  const trimmed = q.trim();
  return {
    title: trimmed ? `Search: ${trimmed} | ${site.name}` : `Search | ${site.name}`,
    description: `Search ethnic wear, lehenga cholis, anarkali suit sets, sarees, and festive collections at ${site.name}.`,
  };
}

export default async function SearchPage({ searchParams }: PageProps) {
  const { q = "" } = await searchParams;
  const site = getSite();
  const navigation = getNavigation();
  const trimmed = q.trim();
  const query = trimmed.toLowerCase();
  const tokens = query.split(/\s+/).filter(Boolean);

  const products =
    tokens.length === 0
      ? []
      : getProducts().filter((product) => {
          const haystack = `${product.title} ${product.handle} ${product.productType ?? ""} ${(product.tags ?? []).join(" ")}`.toLowerCase();
          return tokens.every((token) => haystack.includes(token));
        });

  const featured = getFeaturedProducts(4);

  return (
    <>
      <AnnouncementBar />
      <Header siteName={site.name} logoSrc={site.logo} menu={navigation.mainMenu} />
      <main style={{ padding: "32px 0 64px", background: "#ffffff" }}>
        <div className="page-width">
          <div style={{ maxWidth: 680, margin: "0 auto 36px", textAlign: "center" }}>
            <h1
              style={{
                margin: "0 0 16px",
                fontFamily: 'var(--font-heading), "Playfair Display", Georgia, serif',
                fontSize: "clamp(1.85rem, 3vw, 2.5rem)",
                fontWeight: 600,
                color: "#841413",
              }}
            >
              Search our store
            </h1>

            <form
              action="/search"
              method="GET"
              role="search"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: 6,
                borderRadius: 999,
                border: "1.5px solid #d4ccc0",
                background: "#fffaf0",
              }}
            >
              <label htmlFor="search-page-input" className="visually-hidden">
                Search products
              </label>
              <input
                id="search-page-input"
                type="search"
                name="q"
                defaultValue={trimmed}
                placeholder="Search anarkali, lehenga, saree, sharara…"
                style={{
                  flex: 1,
                  minWidth: 0,
                  height: 44,
                  padding: "0 18px",
                  border: "none",
                  background: "transparent",
                  color: "#1f1f1f",
                  fontFamily: 'var(--font-accent), "Inter", sans-serif',
                  fontSize: "0.95rem",
                  outline: "none",
                }}
              />
              <button
                type="submit"
                style={{
                  height: 44,
                  padding: "0 26px",
                  borderRadius: 999,
                  border: "none",
                  background: "#841413",
                  color: "#ffffff",
                  fontFamily: 'var(--font-accent), "Inter", sans-serif',
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Search
              </button>
            </form>

            {trimmed ? (
              <p
                style={{
                  margin: "14px 0 0",
                  fontFamily: 'var(--font-accent), "Inter", sans-serif',
                  fontSize: "0.88rem",
                  color: "#666666",
                }}
              >
                Showing <strong>{products.length}</strong>{" "}
                {products.length === 1 ? "result" : "results"} for &ldquo;{trimmed}&rdquo;
              </p>
            ) : (
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  gap: 8,
                  marginTop: 14,
                }}
              >
                {["Anarkali", "Lehenga", "Saree", "Sharara", "Navratri", "Gown"].map((term) => (
                  <Link
                    key={term}
                    href={`/search?q=${encodeURIComponent(term)}`}
                    style={{
                      padding: "6px 14px",
                      borderRadius: 999,
                      border: "1px solid #e2d8c9",
                      background: "#faf7f2",
                      color: "#841413",
                      fontFamily: 'var(--font-accent), "Inter", sans-serif',
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      textDecoration: "none",
                    }}
                  >
                    {term}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {trimmed && products.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
              {products.map((product, index) => (
                <ProductCard key={product.id} product={product} priority={index < 8} />
              ))}
            </div>
          ) : null}

          {trimmed && products.length === 0 ? (
            <div
              style={{
                padding: "48px 24px",
                textAlign: "center",
                borderRadius: 14,
                background: "#faf7f2",
                border: "1px solid #ece3d4",
                marginBottom: 48,
              }}
            >
              <h2
                style={{
                  margin: "0 0 8px",
                  fontFamily: 'var(--font-heading), "Playfair Display", Georgia, serif',
                  fontSize: "1.45rem",
                  color: "#841413",
                }}
              >
                No matches for &ldquo;{trimmed}&rdquo;
              </h2>
              <p
                style={{
                  margin: "0 0 20px",
                  fontFamily: 'var(--font-body), "Noto Serif", Georgia, serif',
                  fontSize: "0.94rem",
                  color: "#555555",
                }}
              >
                Try checking your spelling or explore our bestselling festive styles below.
              </p>
              <Link
                href="/collections/shop-all"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  padding: "12px 28px",
                  borderRadius: 999,
                  background: "#841413",
                  color: "#ffffff",
                  fontFamily: 'var(--font-accent), "Inter", sans-serif',
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Browse all products
              </Link>
            </div>
          ) : null}

          {(!trimmed || products.length === 0) && featured.length > 0 ? (
            <section style={{ marginTop: 40 }}>
              <h2
                style={{
                  margin: "0 0 24px",
                  fontFamily: 'var(--font-heading), "Playfair Display", Georgia, serif',
                  fontSize: "clamp(1.45rem, 2.5vw, 1.9rem)",
                  fontWeight: 600,
                  color: "#841413",
                  textAlign: "center",
                }}
              >
                Popular right now
              </h2>
              <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
                {featured.map((product, index) => (
                  <ProductCard key={product.id} product={product} priority={index < 4} />
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </main>
      <Footer />
    </>
  );
}
