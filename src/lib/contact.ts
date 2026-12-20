export type ContactInput = { name: string; email: string; teamSize: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

export const teamSizes = ["1–5", "6–20", "21–100", "100+"] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Shared by the client form and the API route so both validate identically. */
export function validateContact(input: Partial<ContactInput>): ContactErrors {
  const errors: ContactErrors = {};
  const name = input.name?.trim() ?? "";
  const email = input.email?.trim() ?? "";
  const message = input.message?.trim() ?? "";

  if (name.length < 2) errors.name = "Please enter your name.";
  else if (name.length > 80) errors.name = "Name is too long.";
  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
  if (!teamSizes.includes(input.teamSize as (typeof teamSizes)[number])) errors.teamSize = "Please choose your team size.";
  if (message.length < 10) errors.message = "Tell us a bit more (at least 10 characters).";
  else if (message.length > 2000) errors.message = "Message is too long (max 2000 characters).";

  return errors;
}

/**
 * Sends a lead. The demo is a static site (GitHub Pages has no server), so it only
 * simulates the request. In a real project this would POST to an API route or a
 * service such as Resend, Formspree or a CRM, validating the payload there again.
 */
export async function submitLead(input: ContactInput): Promise<void> {
  if (Object.keys(validateContact(input)).length > 0) throw new Error("Invalid lead");
  await new Promise((r) => setTimeout(r, 700)); // visible loading state in the demo
}
