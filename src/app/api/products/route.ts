import { NextResponse } from "next/server";
import { getProducts } from "@/lib/catalog";

export function GET() {
  return NextResponse.json({ products: getProducts() });
}