import fs from "node:fs";
import path from "node:path";

export type ContactFieldConfig = {
  label: string;
  placeholder: string;
  required: boolean;
};

export type ContactPageConfig = {
  title: string;
  intro: string;
  email: string;
  fields: {
    name: ContactFieldConfig;
    email: ContactFieldConfig;
    phone: ContactFieldConfig;
    body: ContactFieldConfig;
  };
  submitLabel: string;
  successMessage: string;
};

let contactConfig: ContactPageConfig | null = null;

export function getContactPage(): ContactPageConfig {
  if (contactConfig) {
    return contactConfig;
  }
  const raw = fs.readFileSync(path.join(process.cwd(), "data", "contact.json"), "utf8");
  contactConfig = JSON.parse(raw) as ContactPageConfig;
  return contactConfig;
}