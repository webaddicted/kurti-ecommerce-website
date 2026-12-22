import { NextResponse } from "next/server";
import { getCollections } from "@/lib/catalog";

export function GET() {
  return NextResponse.json({ collections: getCollections() });
}