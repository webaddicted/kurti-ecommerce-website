import fs from "node:fs";
import path from "node:path";

export type Product = {
  id: string;
  handle: string;
  title: string;
  imageUrl?: string;
  image?: string;
  salePriceMinor: number | null;
  compareAtPriceMinor: number | null;
  reviewCount: number;
  tags?: string[];
  productType?: string;
};

export type Collection = {
  id: number;
  title: string;
  handle: string;
  description: string | null;
  products_count: number;
};

export type SiteConfig = {
  name: string;
  announcement: string;
  announcements?: string[];
  currency: string;
  primaryColor: string;
  backgroundColor: string;
  logo: string;
};

export type HomepageSection = {
  id: string;
  title: string;
  productHandles: string[];
  viewAllHref?: string;
  viewAllLabel?: string;
};

export type HomepageData = {
  heroSlides: { link: string; image: string; alt?: string }[];
  secondaryHeroSlides?: { link: string; image: string; alt?: string }[];
  categories: { handle: string; path: string; title: string; image: string }[];
  sections: HomepageSection[];
};

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

const dataDir = path.join(process.cwd(), "data");
const NEW_ARRIVALS_LIMIT = 24;
const BESTSELLER_MIN_ITEMS = 16;

type CatalogStore = {
  site: SiteConfig;
  products: Product[];
  productByHandle: Map<string, Product>;
  collections: Collection[];
  collectionByHandle: Map<string, Collection>;
  homepage: HomepageData;
  navigation: { mainMenu: NavItem[] };
};

let catalogStore: CatalogStore | null = null;

function loadCatalog(): CatalogStore {
  if (catalogStore) {
    return catalogStore;
  }
  const read = <T,>(fileName: string): T => {
    const raw = fs.readFileSync(path.join(dataDir, fileName), "utf8");
    return JSON.parse(raw) as T;
  };
  const products = read<{ products: Product[] }>("products.json").products;
  const productByHandle = new Map(products.map((product) => [product.handle, product]));
  const collections = read<{ collections: Collection[] }>("collections.json").collections;
  catalogStore = {
    site: read<SiteConfig>("site.json"),
    products,
    productByHandle,
    collections,
    collectionByHandle: new Map(collections.map((collection) => [collection.handle, collection])),
    homepage: read<HomepageData>("homepage.json"),
    navigation: read<{ mainMenu: NavItem[] }>("navigation.json"),
  };
  return catalogStore;
}

export function getSite(): SiteConfig {
  return loadCatalog().site;
}

export function getProducts(): Product[] {
  return loadCatalog().products;
}

export function getProductByHandle(handle: string): Product | undefined {
  return loadCatalog().productByHandle.get(handle);
}

export function getCollections(): Collection[] {
  return loadCatalog().collections;
}

export function getCollectionByHandle(handle: string): Collection | undefined {
  return loadCatalog().collectionByHandle.get(handle);
}

export function getHomepage(): HomepageData {
  return loadCatalog().homepage;
}

export function getNavigation(): { mainMenu: NavItem[] } {
  return loadCatalog().navigation;
}

function productHaystack(product: Product): string {
  const tags = (product.tags ?? []).join(" ").toLowerCase();
  return `${product.title} ${product.productType ?? ""} ${tags}`.toLowerCase();
}

function hasValidLocalImage(product: Product): boolean {
  if (!product.image || !product.image.startsWith("/")) {
    return false;
  }
  try {
    return fs.existsSync(path.join(process.cwd(), "public", product.image.slice(1)));
  } catch {
    return false;
  }
}

function discountRatio(product: Product): number {
  const sale = product.salePriceMinor;
  const compare = product.compareAtPriceMinor;
  if (sale == null || compare == null || compare <= sale || compare <= 0) {
    return 0;
  }
  return (compare - sale) / compare;
}

function stableHash(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function getDeterministicCuratedSubset(
  products: Product[],
  salt: string,
  limit: number,
  preferredHandles: string[] = [],
): Product[] {
  const preferred: Product[] = [];
  const seen = new Set<string>();
  const byHandle = loadCatalog().productByHandle;
  for (const handle of preferredHandles) {
    const product = byHandle.get(handle);
    if (product && !seen.has(product.handle)) {
      seen.add(product.handle);
      preferred.push(product);
    }
  }
  const rest = products
    .filter((product) => !seen.has(product.handle))
    .sort((a, b) => stableHash(`${salt}:${a.handle}`) - stableHash(`${salt}:${b.handle}`));
  return [...preferred, ...rest].slice(0, limit);
}

const collectionMatchers: Record<string, (product: Product) => boolean> = {
  "anarkali-suit-set": (product) => {
    const haystack = productHaystack(product);
    return haystack.includes("anarkali") || haystack.includes("anarkali suit");
  },
  "lahenga-choli": (product) => /lehenga|lahenga/i.test(productHaystack(product)),
  sarees: (product) => /saree/i.test(productHaystack(product)),
  sharara: (product) => /sharara/i.test(productHaystack(product)),
  "gown-duppata": (product) => /gown|dupatta|duppata/i.test(productHaystack(product)),
  bestseller: (product) =>
    (product.reviewCount ?? 0) >= 5 ||
    /bestseller|best seller/i.test(productHaystack(product)),
  "new-arrivals": (product) => /new arrival|new-arrival/i.test(productHaystack(product)),
  "new-arrival-2": (product) => /new arrival|new-arrival/i.test(productHaystack(product)),
  "shop-all": () => true,
  offers: (product) =>
    product.compareAtPriceMinor != null &&
    product.salePriceMinor != null &&
    product.compareAtPriceMinor > product.salePriceMinor,
  "festival-sale": (product) => /festival|sale|offer/i.test(productHaystack(product)),
  "navratri-sell": (product) =>
    /navratri|gamathi/i.test(productHaystack(product)) && hasValidLocalImage(product),
};

export function isKnownCollectionHandle(handle: string): boolean {
  if (!handle) {
    return false;
  }
  if (handle === "frontpage") {
    return true;
  }
  return Boolean(collectionMatchers[handle]) || loadCatalog().collectionByHandle.has(handle);
}

export function getProductsForCollection(handle: string): Product[] {
  const store = loadCatalog();
  const products = store.products;

  if (handle === "shop-all" || handle === "frontpage") {
    return products;
  }

  if (handle === "offers") {
    return products
      .filter(collectionMatchers.offers)
      .sort((a, b) => discountRatio(b) - discountRatio(a));
  }

  if (handle === "bestseller") {
    const matched = products
      .filter(collectionMatchers.bestseller)
      .sort((a, b) => (b.reviewCount ?? 0) - (a.reviewCount ?? 0));
    if (matched.length >= BESTSELLER_MIN_ITEMS) {
      return matched;
    }
    const seen = new Set(matched.map((p) => p.handle));
    const sectionHandles = store.homepage.sections
      .filter((s) => s.id === "top-products-dots" || s.id === "top-products" || s.id === "premium-design")
      .flatMap((s) => s.productHandles);
    const fillCandidates = getDeterministicCuratedSubset(
      products.filter((p) => !seen.has(p.handle)),
      "bestseller-fill",
      BESTSELLER_MIN_ITEMS - matched.length,
      sectionHandles.filter((h) => !seen.has(h)),
    );
    return [...matched, ...fillCandidates];
  }

  if (handle === "new-arrivals" || handle === "new-arrival-2") {
    const tagged = products.filter(collectionMatchers[handle]);
    if (tagged.length > 0) {
      return tagged;
    }
    const newArrivalSection =
      store.homepage.sections.find((section) => section.id === "new-arrival")?.productHandles ?? [];
    const preferred = handle === "new-arrivals" ? newArrivalSection : [];
    return getDeterministicCuratedSubset(products, handle, NEW_ARRIVALS_LIMIT, preferred);
  }

  const matcher = collectionMatchers[handle];
  if (!matcher) {
    if (!store.collectionByHandle.has(handle)) {
      return [];
    }
    return products.filter((product) =>
      productHaystack(product).includes(handle.replace(/-/g, " ")),
    );
  }

  return products.filter(matcher);
}

export function resolveSectionProducts(handles: string[]): Product[] {
  const map = loadCatalog().productByHandle;
  return handles
    .map((handle) => map.get(handle))
    .filter((product): product is Product => Boolean(product));
}

const CATEGORY_KEYWORDS = [
  "anarkali",
  "lehenga",
  "lahenga",
  "saree",
  "sharara",
  "gown",
  "kanjivaram",
  "navratri",
  "gamathi",
  "silk",
  "georgette",
  "cotton",
  "vichitra",
  "sequins",
  "embroidered",
  "wedding",
  "festival",
] as const;

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const products = getProducts();
  const targetHay = productHaystack(product);
  const targetTags = new Set((product.tags ?? []).map((t) => t.toLowerCase()));
  const targetWords = CATEGORY_KEYWORDS.filter((kw) => targetHay.includes(kw));

  const scored = products
    .filter((candidate) => candidate.handle !== product.handle)
    .map((candidate) => {
      const hay = productHaystack(candidate);
      let score = 0;
      for (const kw of targetWords) {
        if (hay.includes(kw)) {
          score += kw === "anarkali" || kw === "lehenga" || kw === "lahenga" || kw === "saree" || kw === "sharara" || kw === "gown" ? 5 : 2;
        }
      }
      for (const tag of candidate.tags ?? []) {
        if (targetTags.has(tag.toLowerCase())) {
          score += 3;
        }
      }
      if ((candidate.reviewCount ?? 0) > 0) {
        score += 1;
      }
      return { candidate, score };
    })
    .sort((a, b) => {
      if (b.score !== a.score) {
        return b.score - a.score;
      }
      return stableHash(`${product.handle}:${a.candidate.handle}`) - stableHash(`${product.handle}:${b.candidate.handle}`);
    });

  return scored.slice(0, limit).map((entry) => entry.candidate);
}

export function getFeaturedProducts(limit = 4): Product[] {
  const store = loadCatalog();
  const seen = new Set<string>();
  const result: Product[] = [];

  const pushProduct = (product: Product | undefined) => {
    if (product && !seen.has(product.handle) && result.length < limit) {
      seen.add(product.handle);
      result.push(product);
    }
  };

  // Prefer top reviewed products first
  const topReviewed = [...store.products]
    .filter((p) => (p.reviewCount ?? 0) > 0)
    .sort((a, b) => (b.reviewCount ?? 0) - (a.reviewCount ?? 0));
  for (const product of topReviewed) {
    pushProduct(product);
  }

  // Then homepage section products
  for (const section of store.homepage.sections) {
    for (const handle of section.productHandles) {
      pushProduct(store.productByHandle.get(handle));
    }
  }

  // Finally remaining catalog products
  for (const product of store.products) {
    pushProduct(product);
  }

  return result;
}
