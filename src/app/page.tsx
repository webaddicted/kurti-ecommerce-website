import { AnnouncementBar } from "@/components/AnnouncementBar";
import { CategoryCircles } from "@/components/CategoryCircles";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroCarousel } from "@/components/HeroCarousel";
import { NewsletterSection } from "@/components/NewsletterSection";
import { ProductGrid } from "@/components/ProductGrid";
import { ReelsCarousel } from "@/components/ReelsCarousel";
import { WelcomePopup } from "@/components/WelcomePopup";
import type { Product } from "@/lib/catalog";
import {
  getHomepage,
  getNavigation,
  getProducts,
  getSite,
  resolveSectionProducts,
} from "@/lib/catalog";

function pickReelProducts(sections: Product[][], fallbackPool: Product[]): Product[] {
  const seen = new Set<string>();
  const picked: Product[] = [];

  for (let round = 0; round < 8 && picked.length < 8; round += 1) {
    for (const list of sections) {
      const candidate = list[round];
      if (candidate && candidate.image && !seen.has(candidate.handle)) {
        seen.add(candidate.handle);
        picked.push(candidate);
        if (picked.length >= 8) break;
      }
    }
  }

  if (picked.length < 8) {
    for (const candidate of fallbackPool) {
      if (candidate.image && !seen.has(candidate.handle)) {
        seen.add(candidate.handle);
        picked.push(candidate);
        if (picked.length >= 8) break;
      }
    }
  }

  return picked;
}

export default function HomePage() {
  const site = getSite();
  const navigation = getNavigation();
  const homepage = getHomepage();

  const [section1, section2, section3, section4] = homepage.sections;

  const section1Products = section1
    ? resolveSectionProducts(section1.productHandles)
    : [];
  const section2Products = section2
    ? resolveSectionProducts(section2.productHandles)
    : [];
  const section3Products = section3
    ? resolveSectionProducts(section3.productHandles)
    : [];
  const section4Products = section4
    ? resolveSectionProducts(section4.productHandles)
    : [];

  const reelProducts = pickReelProducts(
    [section4Products, section2Products, section1Products, section3Products],
    getProducts(),
  );

  const secondarySlides =
    homepage.secondaryHeroSlides && homepage.secondaryHeroSlides.length > 0
      ? homepage.secondaryHeroSlides
      : homepage.heroSlides.slice(-2);

  return (
    <>
      <AnnouncementBar />
      <Header
        siteName={site.name}
        logoSrc={site.logo}
        menu={navigation.mainMenu}
      />
      <main>
        <HeroCarousel slides={homepage.heroSlides} variant="primary" />

        <CategoryCircles categories={homepage.categories} />

        {section1 ? (
          <ProductGrid
            title={section1.title}
            products={section1Products}
            priorityFirstRow
            viewAllHref={section1.viewAllHref ?? "/collections/anarkali-suit-set"}
            viewAllLabel={section1.viewAllLabel ?? "View All"}
          />
        ) : null}

        <ReelsCarousel products={reelProducts} />

        {section2 ? (
          <ProductGrid
            title={section2.title}
            products={section2Products}
            viewAllHref={section2.viewAllHref ?? "/collections/lahenga-choli"}
            viewAllLabel={section2.viewAllLabel ?? "View All"}
          />
        ) : null}

        {secondarySlides.length > 0 ? (
          <HeroCarousel slides={secondarySlides} variant="secondary" />
        ) : null}

        {section3 ? (
          <ProductGrid
            title={section3.title}
            products={section3Products}
            viewAllHref={section3.viewAllHref ?? "/collections/bestseller"}
            viewAllLabel={section3.viewAllLabel ?? "View All"}
          />
        ) : null}

        {section4 ? (
          <ProductGrid
            title={section4.title}
            products={section4Products}
            viewAllHref={section4.viewAllHref ?? "/collections/new-arrivals"}
            viewAllLabel={section4.viewAllLabel ?? "View All"}
          />
        ) : null}

        <NewsletterSection />
      </main>
      <Footer />
      <WelcomePopup />
    </>
  );
}
