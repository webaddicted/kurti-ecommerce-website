import type { Metadata } from "next";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { CartPageClient } from "@/app/cart/CartPageClient";
import { getFeaturedProducts, getNavigation, getSite } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Your Cart | Jina Fashion Hub",
  description: "Review your selected ethnic wear, apply discount codes, and complete your order.",
};

type CartPageProps = {
  searchParams: Promise<{ checkout?: string }>;
};

export default async function CartPage({ searchParams }: CartPageProps) {
  const params = await searchParams;
  const site = getSite();
  const navigation = getNavigation();
  const recommendedProducts = getFeaturedProducts(4);
  const initialOpenCheckout = params.checkout === "1";

  return (
    <>
      <AnnouncementBar />
      <Header siteName={site.name} logoSrc={site.logo} menu={navigation.mainMenu} />
      <CartPageClient
        recommendedProducts={recommendedProducts}
        initialOpenCheckout={initialOpenCheckout}
      />
      <Footer />
    </>
  );
}
