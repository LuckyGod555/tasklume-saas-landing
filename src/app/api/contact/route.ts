import { NextResponse } from "next/server";
import { validateContact, type ContactInput } from "@/lib/contact";

/**
 * Demo endpoint: validates the payload server-side and returns success.
 * In a real project this is where you'd forward the lead to email (Resend),
 * a CRM or a database.
 */
export async function POST(request: Request) {
  let body: Partial<ContactInput>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const errors = validateContact(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  // Simulate network latency so the loading state is visible in the demo
  await new Promise((r) => setTimeout(r, 700));
  return NextResponse.json({ ok: true });
}
