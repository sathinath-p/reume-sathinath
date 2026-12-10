import { NextResponse } from "next/server";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !EMAIL_RE.test(email) || !subject || !message) {
    return NextResponse.json(
      { error: "Please complete name, valid email, subject, and message." },
      { status: 400 },
    );
  }

  const resendKey = process.env.RESEND_API_KEY?.trim() ?? "";
  const hasRealResendKey =
    resendKey.startsWith("re_") && !resendKey.startsWith("re_xxxx");

  if (!hasRealResendKey) {
    // Signal client to use zero-config FormSubmit relay when Resend key is not set
    return NextResponse.json({ ok: false, useRelay: true }, { status: 200 });
  }

  const rawFrom = process.env.RESEND_FROM_EMAIL?.trim() ?? "";
  const isUnverifiedPublicDomain =
    !rawFrom ||
    rawFrom.includes("example.com") ||
    /@(gmail|yahoo|outlook|hotmail)\.com/i.test(rawFrom);
  const fromEmail = isUnverifiedPublicDomain
    ? "Sathinath Portfolio <onboarding@resend.dev>"
    : rawFrom;

  const toEmail =
    process.env.CONTACT_TO_EMAIL &&
    !process.env.CONTACT_TO_EMAIL.includes("example.com")
      ? process.env.CONTACT_TO_EMAIL
      : "sathinath852@gmail.com";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        { ok: false, useRelay: true },
        { status: 200 },
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json({ ok: false, useRelay: true }, { status: 200 });
  }
}
