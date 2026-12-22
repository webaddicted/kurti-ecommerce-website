import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { CollectionBrowser } from "@/components/CollectionBrowser";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import {
  getCollectionByHandle,
  getNavigation,
  getProductsForCollection,
  getSite,
  isKnownCollectionHandle,
} from "@/lib/catalog";

type PageProps = { params: Promise<{ handle: string }> };

function formatHandleTitle(handle: string): string {
  return handle
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { handle } = await params;
  const collection = getCollectionByHandle(handle);
  const products = getProductsForCollection(handle);
  if (!isKnownCollectionHandle(handle) && products.length === 0) {
    return { title: "Collection not found | Jina Fashion Hub" };
  }
  const site = getSite();
  const title = collection?.title ?? formatHandleTitle(handle);
  return {
    title: `${title} | ${site.name}`,
    description:
      collection?.description ||
      `Explore ${title} at ${site.name}. Crafted Indian ethnic wear with free pan-India shipping.`,
  };
}

export default async function CollectionPage({ params }: PageProps) {
  const { handle } = await params;
  const products = getProductsForCollection(handle);
  if (!isKnownCollectionHandle(handle) && products.length === 0) {
    notFound();
  }

  const site = getSite();
  const navigation = getNavigation();
  const collection = getCollectionByHandle(handle);
  const title = collection?.title ?? formatHandleTitle(handle);

  return (
    <>
      <AnnouncementBar />
      <Header siteName={site.name} logoSrc={site.logo} menu={navigation.mainMenu} />
      <CollectionBrowser
        title={title}
        description={collection?.description}
        products={products}
      />
      <Footer />
    </>
  );
}
