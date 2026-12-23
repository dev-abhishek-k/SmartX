import { NextResponse } from "next/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clean = (value: unknown, max: number) => typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Please submit a valid form." }, { status: 400 }); }
  const type = clean(body.type, 20);
  const name = clean(body.name, 100);
  const email = clean(body.email, 254);
  const phone = clean(body.phone, 40);
  const organization = clean(body.organization, 120);
  const message = clean(body.message, 3000);
  if (!(["membership", "contact"].includes(type) && name.length >= 2 && emailPattern.test(email) && message.length >= 10)) {
    return NextResponse.json({ error: "Please check your name, email, and message, then try again." }, { status: 400 });
  }
  const endpoint = process.env.FORM_ENDPOINT;
  if (!endpoint) return NextResponse.json({ error: "Enquiry submission is being configured. Please email hello@samratx.com." }, { status: 503 });
  let destination: URL;
  try { destination = new URL(endpoint); } catch { return NextResponse.json({ error: "Enquiry submission is temporarily unavailable. Please email hello@samratx.com." }, { status: 503 }); }
  if (destination.protocol !== "https:") return NextResponse.json({ error: "Enquiry submission is temporarily unavailable. Please email hello@samratx.com." }, { status: 503 });
  try {
    const response = await fetch(destination, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ type, name, email, phone, organization, message }),
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
    });
    if (!response.ok) throw new Error("Delivery endpoint rejected the enquiry");
    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "We could not deliver your message right now. Please email hello@samratx.com." }, { status: 502 });
  }
}
