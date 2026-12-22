import Link from "next/link";
import { FooterNewsletter } from "@/components/FooterNewsletter";
import { getSite } from "@/lib/catalog";
import { getFooter } from "@/lib/footer";

export function Footer() {
  const site = getSite();
  const footer = getFooter();

  return (
    <footer className="site-footer">
      <div className="footer-gold-divider" aria-hidden />
      <div className="footer-main">
        <div className="page-width footer-content">
          <div className="footer-column footer-column--blurb">
            <p className="footer-brand-name">{site.name}</p>
            <p className="footer-blurb">{footer.blurb}</p>
          </div>

          <nav className="footer-column" aria-labelledby="footer-categories-heading">
            <h2 id="footer-categories-heading" className="footer-column__title">
              {footer.categoriesTitle}
            </h2>
            <ul className="footer-link-list">
              {footer.categories.map((link) => (
                <li key={`${link.href}-${link.label}`}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-column" aria-labelledby="footer-policies-heading">
            <h2 id="footer-policies-heading" className="footer-column__title">
              {footer.policiesTitle}
            </h2>
            <ul className="footer-link-list">
              {footer.policies.map((link) => (
                <li key={`${link.href}-${link.label}`}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-column footer-column--newsletter">
            <h2 className="footer-column__title">Stay Updated</h2>
            <p className="footer-newsletter__blurb">
              Get early access to festive drops, new arrivals &amp; exclusive offers.
            </p>
            <FooterNewsletter config={footer.newsletter} />
          </div>
        </div>

        <div className="footer-meta">
          <div className="page-width footer-meta__inner">
            <p className="footer-meta__brand">© 2026 {site.name}. All rights reserved.</p>
            <p className="footer-meta__note">Free shipping all over India · Prepaid extra 10% off</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
