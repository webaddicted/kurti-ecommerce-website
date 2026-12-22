import Link from "next/link";
import type { ReactNode } from "react";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getNavigation, getSite } from "@/lib/catalog";

type AccountShellProps = {
  title: string;
  children: ReactNode;
};

export function AccountShell({ title, children }: AccountShellProps) {
  const site = getSite();
  const navigation = getNavigation();

  return (
    <>
      <AnnouncementBar />
      <Header siteName={site.name} logoSrc={site.logo} menu={navigation.mainMenu} />
      <main
        className="content-page account-page"
        style={{ padding: "48px 0 72px", background: "#ffffff" }}
      >
        <div
          className="page-width account-page__inner"
          style={{
            maxWidth: 520,
            margin: "0 auto",
            padding: "32px 28px",
            borderRadius: 16,
            border: "1px solid #ece3d4",
            background: "#faf7f2",
            boxShadow: "0 8px 24px rgba(132, 20, 19, 0.06)",
          }}
        >
          <h1
            style={{
              margin: "0 0 12px",
              fontFamily: 'var(--font-heading), "Playfair Display", Georgia, serif',
              fontSize: "2rem",
              fontWeight: 600,
              color: "#841413",
              textAlign: "center",
            }}
          >
            {title}
          </h1>
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}

export function AccountDemoNote() {
  return (
    <p
      className="account-page__demo"
      style={{
        margin: "0 0 22px",
        padding: "10px 14px",
        borderRadius: 8,
        background: "#fffaf0",
        borderLeft: "3px solid #c9a227",
        fontFamily: 'var(--font-accent), "Inter", sans-serif',
        fontSize: "0.8rem",
        lineHeight: 1.5,
        color: "#555555",
      }}
    >
      This is a local demo storefront. Account details are stored locally in your browser and are
      not connected to Shopify Customer Accounts.{" "}
      <Link href="/collections/shop-all" style={{ color: "#841413", fontWeight: 600 }}>
        Continue shopping
      </Link>
    </p>
  );
}
