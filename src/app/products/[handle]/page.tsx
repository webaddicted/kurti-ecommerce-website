import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import {
  getNavigation,
  getProductByHandle,
  getRelatedProducts,
  getSite,
  type Product,
} from "@/lib/catalog";

type PageProps = { params: Promise<{ handle: string }> };

function resolveCollectionCrumb(product: Product): { label: string; href: string } {
  const haystack = `${product.title} ${product.productType ?? ""} ${(product.tags ?? []).join(" ")}`.toLowerCase();
  if (/lehenga|lahenga/.test(haystack)) {
    return { label: "Lehenga Choli", href: "/collections/lahenga-choli" };
  }
  if (/anarkali/.test(haystack)) {
    return { label: "Anarkali Suit Set", href: "/collections/anarkali-suit-set" };
  }
  if (/saree/.test(haystack)) {
    return { label: "Sarees", href: "/collections/sarees" };
  }
  if (/sharara/.test(haystack)) {
    return { label: "Sharara", href: "/collections/sharara" };
  }
  if (/gown/.test(haystack)) {
    return { label: "Gown & Dupatta", href: "/collections/gown-duppata" };
  }
  if (/navratri|gamathi/.test(haystack)) {
    return { label: "Navratri Collection", href: "/collections/navratri-sell" };
  }
  return { label: "Shop All", href: "/collections/shop-all" };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { handle } = await params;
  const product = getProductByHandle(handle);
  if (!product) {
    return { title: "Product not found | Jina Fashion Hub" };
  }
  const site = getSite();
  return {
    title: `${product.title} | ${site.name}`,
    description: `Shop ${product.title} at ${site.name}. Free shipping across India, easy 7-day exchanges, and sizes XS to 3XL.`,
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { handle } = await params;
  const product = getProductByHandle(handle);
  if (!product) {
    notFound();
  }

  const site = getSite();
  const navigation = getNavigation();
  const relatedProducts = getRelatedProducts(product, 4);
  const collectionCrumb = resolveCollectionCrumb(product);

  return (
    <>
      <AnnouncementBar />
      <Header siteName={site.name} logoSrc={site.logo} menu={navigation.mainMenu} />
      <ProductDetailClient
        product={product}
        relatedProducts={relatedProducts}
        collectionCrumb={collectionCrumb}
      />
      <Footer />
    </>
  );
}
