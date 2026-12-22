import fs from "node:fs";
import path from "node:path";

export type FooterLink = { label: string; href: string };

export type FooterConfig = {
  blurb: string;
  categoriesTitle: string;
  categories: FooterLink[];
  policiesTitle: string;
  policies: FooterLink[];
  newsletter: {
    placeholder: string;
    buttonLabel: string;
    successMessage: string;
  };
};

let footerConfig: FooterConfig | null = null;

export function getFooter(): FooterConfig {
  if (footerConfig) {
    return footerConfig;
  }
  const raw = fs.readFileSync(path.join(process.cwd(), "data", "footer.json"), "utf8");
  footerConfig = JSON.parse(raw) as FooterConfig;
  return footerConfig;
}