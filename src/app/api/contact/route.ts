import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  email?: string;
  phone?: string;
  body?: string;
};

type StoredSubmission = ContactPayload & {
  id: string;
  createdAt: string;
};

const submissionsPath = path.join(process.cwd(), "data", "contact-submissions.json");

function readSubmissions(): StoredSubmission[] {
  if (!fs.existsSync(submissionsPath)) {
    return [];
  }
  try {
    const raw = fs.readFileSync(submissionsPath, "utf8");
    const parsed = JSON.parse(raw) as { submissions?: StoredSubmission[] };
    return Array.isArray(parsed.submissions) ? parsed.submissions : [];
  } catch {
    return [];
  }
}

function writeSubmissions(submissions: StoredSubmission[]): void {
  fs.writeFileSync(
    submissionsPath,
    JSON.stringify({ submissions }, null, 2),
    "utf8",
  );
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request body." },
      { status: 400 },
    );
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const phone = typeof payload.phone === "string" ? payload.phone.trim() : "";
  const body = typeof payload.body === "string" ? payload.body.trim() : "";

  if (!name) {
    return NextResponse.json({ success: false, message: "Name is required." }, { status: 400 });
  }
  if (!email || !isValidEmail(email)) {
    return NextResponse.json({ success: false, message: "A valid email is required." }, { status: 400 });
  }
  if (phone && !/^[0-9+\-\s()]{7,20}$/.test(phone)) {
    return NextResponse.json({ success: false, message: "Phone number format is invalid." }, { status: 400 });
  }
  if (!body) {
    return NextResponse.json({ success: false, message: "Comment is required." }, { status: 400 });
  }
  if (body.length > 5000 || name.length > 200) {
    return NextResponse.json({ success: false, message: "Message is too long." }, { status: 400 });
  }

  const submission: StoredSubmission = {
    id: `sub_${Date.now()}`,
    createdAt: new Date().toISOString(),
    name,
    email,
    phone: phone || undefined,
    body,
  };

  try {
    const submissions = readSubmissions();
    writeSubmissions([submission, ...submissions].slice(0, 200));
  } catch {
    // Demo clone: filesystem may be read-only on serverless hosts — still accept the submission.
  }

  return NextResponse.json({ success: true });
}