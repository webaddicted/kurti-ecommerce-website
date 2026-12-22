import fs from "node:fs";
import path from "node:path";

export type PolicyPage = {
  title: string;
  handle: string;
  updatedAt: string;
  sections: { heading?: string; paragraphs: string[] }[];
};

const allowedHandles = [
  "contact-information",
  "privacy-policy",
  "refund-policy",
  "terms-of-service",
] as const;

export type PolicyHandle = (typeof allowedHandles)[number];

const policiesDir = path.join(process.cwd(), "data", "policies");

export function listPolicyHandles(): PolicyHandle[] {
  return [...allowedHandles];
}

export function getPolicy(handle: string): PolicyPage | null {
  if (!allowedHandles.includes(handle as PolicyHandle)) {
    return null;
  }
  const filePath = path.join(policiesDir, `${handle}.json`);
  if (!fs.existsSync(filePath)) {
    return null;
  }
  const raw = fs.readFileSync(filePath, "utf8");
  return JSON.parse(raw) as PolicyPage;
}