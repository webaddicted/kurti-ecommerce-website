import type { Metadata } from "next";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WishlistPageClient } from "@/components/WishlistPageClient";
import { getNavigation, getProducts, getSite } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Wishlist | Jina Fashion Hub",
  description: "View your saved ethnic wear favourites at Jina Fashion Hub.",
};

export default function WishlistPage() {
  const site = getSite();
  const navigation = getNavigation();
  const allProducts = getProducts();

  return (
    <>
      <AnnouncementBar />
      <Header siteName={site.name} logoSrc={site.logo} menu={navigation.mainMenu} />
      <WishlistPageClient allProducts={allProducts} />
      <Footer />
    </>
  );
}
