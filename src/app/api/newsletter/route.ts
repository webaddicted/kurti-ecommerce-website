import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

type NewsletterPayload = {
  email?: string;
};

type SubscriberEntry = {
  email: string;
  subscribedAt: string;
};

const subscribersPath = path.join(process.cwd(), "data", "newsletter-subscribers.json");

function readSubscribers(): SubscriberEntry[] {
  if (!fs.existsSync(subscribersPath)) {
    return [];
  }
  try {
    const raw = fs.readFileSync(subscribersPath, "utf8");
    const parsed = JSON.parse(raw) as { subscribers?: SubscriberEntry[] };
    return Array.isArray(parsed.subscribers) ? parsed.subscribers : [];
  } catch {
    return [];
  }
}

function writeSubscribers(subscribers: SubscriberEntry[]): void {
  fs.writeFileSync(
    subscribersPath,
    JSON.stringify({ subscribers }, null, 2),
    "utf8",
  );
}

export async function POST(request: Request) {
  let payload: NewsletterPayload;
  try {
    payload = (await request.json()) as NewsletterPayload;
  } catch {
    return NextResponse.json({ success: false, message: "Invalid request." }, { status: 400 });
  }

  const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return NextResponse.json({ success: false, message: "Invalid email." }, { status: 400 });
  }

  let alreadySubscribed = false;
  try {
    const subscribers = readSubscribers();
    alreadySubscribed = subscribers.some((entry) => entry.email.toLowerCase() === email);
    if (!alreadySubscribed) {
      const next: SubscriberEntry[] = [
        { email, subscribedAt: new Date().toISOString() },
        ...subscribers,
      ].slice(0, 1000);
      writeSubscribers(next);
    }
  } catch {
    // Demo clone: filesystem may be read-only on serverless hosts — still acknowledge success.
  }

  return NextResponse.json({ success: true, alreadySubscribed });
}
