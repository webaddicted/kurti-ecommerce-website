import Link from "next/link";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProductCard } from "@/components/ProductCard";
import { getFeaturedProducts, getNavigation, getSite } from "@/lib/catalog";

export default function NotFound() {
  const site = getSite();
  const navigation = getNavigation();
  const featured = getFeaturedProducts(4);

  return (
    <>
      <AnnouncementBar />
      <Header siteName={site.name} logoSrc={site.logo} menu={navigation.mainMenu} />
      <main style={{ padding: "56px 0 72px", background: "#ffffff" }}>
        <div className="page-width">
          <div
            style={{
              maxWidth: 560,
              margin: "0 auto 56px",
              textAlign: "center",
              padding: "40px 24px",
              borderRadius: 16,
              background: "#faf7f2",
              border: "1px solid #ece3d4",
            }}
          >
            <p
              style={{
                margin: "0 0 8px",
                fontFamily: 'var(--font-accent), "Inter", sans-serif',
                fontSize: "0.82rem",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#c9a227",
              }}
            >
              404 Error
            </p>
            <h1
              style={{
                margin: "0 0 12px",
                fontFamily: 'var(--font-heading), "Playfair Display", Georgia, serif',
                fontSize: "clamp(2rem, 3.6vw, 2.75rem)",
                fontWeight: 600,
                color: "#841413",
              }}
            >
              Page not found
            </h1>
            <p
              style={{
                margin: "0 0 24px",
                fontFamily: 'var(--font-body), "Noto Serif", Georgia, serif',
                fontSize: "0.96rem",
                lineHeight: 1.6,
                color: "#555555",
              }}
            >
              The page you&apos;re looking for may have moved or no longer exists. Let&apos;s help
              you discover something new.
            </p>
            <Link
              href="/collections/shop-all"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "13px 32px",
                borderRadius: 999,
                background: "#841413",
                color: "#ffffff",
                fontFamily: 'var(--font-accent), "Inter", sans-serif',
                fontSize: "0.92rem",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Continue shopping
            </Link>
          </div>

          {featured.length > 0 ? (
            <section>
              <h2
                style={{
                  margin: "0 0 28px",
                  fontFamily: 'var(--font-heading), "Playfair Display", Georgia, serif',
                  fontSize: "clamp(1.5rem, 2.6vw, 2rem)",
                  fontWeight: 600,
                  color: "#841413",
                  textAlign: "center",
                }}
              >
                Discover something new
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
