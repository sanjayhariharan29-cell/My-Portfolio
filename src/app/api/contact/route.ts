import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  /** Honeypot field: must remain empty */
  website?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: ContactPayload;
  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Silently accept bots filling the hidden honeypot field
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true, mode: "filtered" });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const subject = (body.subject ?? "").trim();
  const message = (body.message ?? "").trim();

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name (2–100 characters)." },
      { status: 400 }
    );
  }
  if (!EMAIL_RE.test(email) || email.length > 160) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }
  if (message.length < 10 || message.length > 2500) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please write a message between 10 and 2,500 characters.",
      },
      { status: 400 }
    );
  }

  // TODO: Wire an email provider (e.g., Resend / Formspree / Nodemailer) using
  // environment variables before production launch. Currently logs validated
  // submissions on the server so the form works end-to-end without secrets.
  console.info("[Gazette Contact Dispatch]", {
    name,
    email,
    subject: subject || "Letters to the Editor",
    messageLength: message.length,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({
    ok: true,
    mode: "logged",
    notice:
      "Thank you — your letter has been received and validated by the newsroom. (TODO: connect live email transport for inbox delivery; you may also email sanjayhariharan29@gmail.com directly.)",
  });
}
