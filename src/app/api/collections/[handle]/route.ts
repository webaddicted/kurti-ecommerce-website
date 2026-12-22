import { NextResponse } from "next/server";
import {
  getCollectionByHandle,
  getProductsForCollection,
  isKnownCollectionHandle,
} from "@/lib/catalog";

type Params = { params: Promise<{ handle: string }> };

export async function GET(_request: Request, { params }: Params) {
  const { handle } = await params;
  if (!isKnownCollectionHandle(handle)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const collection = getCollectionByHandle(handle);
  const products = getProductsForCollection(handle);
  return NextResponse.json({
    collection: collection ?? { handle, title: handle, products_count: products.length },
    products,
  });
}
