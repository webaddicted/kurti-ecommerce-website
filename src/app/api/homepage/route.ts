import { NextResponse } from "next/server";
import { getHomepage, resolveSectionProducts } from "@/lib/catalog";

export function GET() {
  const homepage = getHomepage();
  const sections = homepage.sections.map((section) => ({
    ...section,
    products: resolveSectionProducts(section.productHandles),
  }));
  return NextResponse.json({
    heroSlides: homepage.heroSlides,
    secondaryHeroSlides: homepage.secondaryHeroSlides ?? [],
    categories: homepage.categories,
    sections,
  });
}
