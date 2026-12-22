import { NextResponse } from "next/server";
import { getNavigation, getSite } from "@/lib/catalog";

export function GET() {
  return NextResponse.json({
    site: getSite(),
    navigation: getNavigation(),
  });
}