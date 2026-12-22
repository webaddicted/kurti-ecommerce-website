import type { PolicyPage } from "@/lib/policies";

type PolicyPageViewProps = {
  policy: PolicyPage;
};

export function PolicyPageView({ policy }: PolicyPageViewProps) {
  return (
    <article
      className="policy-page"
      style={{
        maxWidth: 820,
        margin: "0 auto",
        padding: "36px 28px",
        borderRadius: 16,
        background: "#faf7f2",
        border: "1px solid #ece3d4",
      }}
    >
      <header
        className="policy-page__header"
        style={{
          marginBottom: 28,
          paddingBottom: 18,
          borderBottom: "1px solid #e2d8c9",
        }}
      >
        <h1
          style={{
            margin: "0 0 8px",
            fontFamily: 'var(--font-heading), "Playfair Display", Georgia, serif',
            fontSize: "clamp(1.85rem, 3vw, 2.4rem)",
            fontWeight: 600,
            color: "#841413",
            lineHeight: 1.2,
          }}
        >
          {policy.title}
        </h1>
        {policy.updatedAt ? (
          <p
            className="policy-page__updated"
            style={{
              margin: 0,
              fontFamily: 'var(--font-accent), "Inter", sans-serif',
              fontSize: "0.84rem",
              color: "#666666",
            }}
          >
            Last updated: {policy.updatedAt}
          </p>
        ) : null}
      </header>
      {policy.sections.map((section, sectionIndex) => (
        <section
          key={`${section.heading ?? "intro"}-${sectionIndex}`}
          className="policy-page__section"
          style={{ marginBottom: 24 }}
        >
          {section.heading ? (
            <h2
              style={{
                margin: "0 0 10px",
                fontFamily: 'var(--font-heading), "Playfair Display", Georgia, serif',
                fontSize: "1.3rem",
                fontWeight: 600,
                color: "#841413",
              }}
            >
              {section.heading}
            </h2>
          ) : null}
          {section.paragraphs.map((paragraph, paragraphIndex) => (
            <p
              key={`${sectionIndex}-${paragraphIndex}`}
              style={{
                margin: "0 0 12px",
                fontFamily: 'var(--font-body), "Noto Serif", Georgia, serif',
                fontSize: "0.95rem",
                lineHeight: 1.7,
                color: "#2b2b2b",
              }}
            >
              {paragraph}
            </p>
          ))}
        </section>
      ))}
    </article>
  );
}
