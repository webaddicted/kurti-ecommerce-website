import type { Metadata } from "next";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getNavigation, getSite } from "@/lib/catalog";
import { getContactPage } from "@/lib/contact";

export function generateMetadata(): Metadata {
  const site = getSite();
  const contact = getContactPage();
  return {
    title: `${contact.title} | ${site.name}`,
    description: contact.intro,
  };
}

export default function ContactPage() {
  const site = getSite();
  const navigation = getNavigation();
  const contact = getContactPage();

  return (
    <>
      <AnnouncementBar />
      <Header siteName={site.name} logoSrc={site.logo} menu={navigation.mainMenu} />
      <main
        className="content-page contact-page"
        style={{ padding: "48px 0 72px", background: "#ffffff" }}
      >
        <div
          className="page-width contact-page__inner"
          style={{
            maxWidth: 740,
            margin: "0 auto",
            padding: "36px 28px",
            borderRadius: 16,
            background: "#faf7f2",
            border: "1px solid #ece3d4",
          }}
        >
          <header
            className="contact-page__header"
            style={{ marginBottom: 28, textAlign: "center" }}
          >
            <h1
              style={{
                margin: "0 0 12px",
                fontFamily: 'var(--font-heading), "Playfair Display", Georgia, serif',
                fontSize: "clamp(1.85rem, 3vw, 2.5rem)",
                fontWeight: 600,
                color: "#841413",
              }}
            >
              {contact.title}
            </h1>
            <p
              className="contact-page__intro"
              style={{
                margin: "0 0 10px",
                fontFamily: 'var(--font-body), "Noto Serif", Georgia, serif',
                fontSize: "0.96rem",
                lineHeight: 1.6,
                color: "#444444",
              }}
            >
              {contact.intro}
            </p>
            <p
              className="contact-page__email"
              style={{
                margin: 0,
                fontFamily: 'var(--font-accent), "Inter", sans-serif',
                fontSize: "0.88rem",
                color: "#555555",
              }}
            >
              Or email us at{" "}
              <a
                href={`mailto:${contact.email}`}
                style={{ color: "#841413", fontWeight: 600, textDecoration: "underline" }}
              >
                {contact.email}
              </a>
            </p>
          </header>
          <ContactForm config={contact} />
        </div>
      </main>
      <Footer />
    </>
  );
}
