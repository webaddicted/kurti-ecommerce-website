import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/ScrollReveal";
import styles from "./CategoryCircles.module.css";

type Category = {
  handle: string;
  path: string;
  title: string;
  image: string;
};

export function CategoryCircles({ categories }: { categories: Category[] }) {
  if (categories.length === 0) {
    return null;
  }

  return (
    <ScrollReveal>
      <section className={styles.section} aria-labelledby="shop-by-category-heading">
        <div className={styles.inner}>
          <h2 id="shop-by-category-heading" className={styles.heading}>
            <span className={styles.headingAccent}>
              <span className={styles.headingDot} aria-hidden="true">••</span>
              <span>Shop by category</span>
              <span className={styles.headingDot} aria-hidden="true">••</span>
            </span>
          </h2>
          <div className={styles.grid}>
            {categories.map((category) => (
              <Link
                key={category.handle}
                href={`/collections/${category.handle}`}
                className={styles.item}
              >
                <span className={styles.circleOuter}>
                  <span className={styles.circleInner}>
                    <Image
                      src={category.image}
                      alt={category.title}
                      width={200}
                      height={200}
                      sizes="(max-width: 749px) 100px, 160px"
                      priority
                      loading="eager"
                      className={styles.image}
                    />
                  </span>
                </span>
                <span className={styles.label}>{category.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}
