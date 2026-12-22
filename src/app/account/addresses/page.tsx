import type { Metadata } from "next";
import Link from "next/link";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { AddressManager } from "@/components/AddressManager";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getNavigation, getSite } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Saved Addresses | Jina Fashion Hub",
  description: "Manage multiple delivery addresses for faster checkout at Jina Fashion Hub.",
};

export default function AccountAddressesPage() {
  const site = getSite();
  const navigation = getNavigation();

  return (
    <>
      <AnnouncementBar />
      <Header siteName={site.name} logoSrc={site.logo} menu={navigation.mainMenu} />
      <main style={{ padding: "40px 0 72px", background: "#ffffff" }}>
        <div className="page-width" style={{ maxWidth: 880 }}>
          <nav
            aria-label="Breadcrumb"
            style={{
              marginBottom: 16,
              fontFamily: 'var(--font-accent), "Inter", sans-serif',
              fontSize: "0.82rem",
              color: "#666666",
            }}
          >
            <Link href="/" style={{ color: "#841413", textDecoration: "none" }}>
              Home
            </Link>{" "}
            /{" "}
            <Link href="/account/login" style={{ color: "#841413", textDecoration: "none" }}>
              Account
            </Link>{" "}
            / <span>Saved Addresses</span>
          </nav>

          <h1
            style={{
              margin: "0 0 8px",
              fontFamily: 'var(--font-heading), "Playfair Display", Georgia, serif',
              fontSize: "clamp(1.75rem, 3vw, 2.35rem)",
              fontWeight: 600,
              color: "#841413",
            }}
          >
            Saved Delivery Addresses
          </h1>
          <p
            style={{
              margin: "0 0 28px",
              fontFamily: 'var(--font-body), "Noto Serif", Georgia, serif',
              fontSize: "0.94rem",
              color: "#555555",
            }}
          >
            Add multiple Home or Work addresses here. You can select or switch your delivery
            address anytime before or during checkout.
          </p>

          <AddressManager mode="manage" />

          <div
            style={{
              marginTop: 28,
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
            }}
          >
            <Link
              href="/cart"
              style={{
                padding: "11px 24px",
                borderRadius: 999,
                background: "#000000",
                color: "#ffffff",
                fontFamily: 'var(--font-accent), "Inter", sans-serif',
                fontSize: "0.86rem",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Go to Cart & Checkout
            </Link>
            <Link
              href="/account/login"
              style={{
                padding: "10px 22px",
                borderRadius: 999,
                border: "1.5px solid #841413",
                color: "#841413",
                fontFamily: 'var(--font-accent), "Inter", sans-serif',
                fontSize: "0.86rem",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Back to Account
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
