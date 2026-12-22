import { NextResponse } from "next/server";
import { getProducts } from "@/lib/catalog";

export function GET() {
  const items = getProducts().map((product) => ({
    id: product.id,
    handle: product.handle,
    title: product.title,
    image: product.image ?? "",
    salePriceMinor: product.salePriceMinor,
    compareAtPriceMinor: product.compareAtPriceMinor,
    reviewCount: product.reviewCount ?? 0,
    tags: product.tags ?? [],
  }));
  return NextResponse.json(
    { items },
    {
      headers: {
        "Cache-Control": "no-store, must-revalidate",
      },
    },
  );
}
