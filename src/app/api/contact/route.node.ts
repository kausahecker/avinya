import { NextResponse } from "next/server";
import { Resend } from "resend";

// Runs as a serverless function on Vercel. Never included in the static
// GH_PAGES export (that build has no API routes).
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Delivers to the Avinya inbox. On the unverified Resend tier this works
// because it's the account's own signup email; verify a domain to also send
// FROM an avinya address (currently FROM is Resend's shared sender).
const TO = "avinya.solutions.blr@gmail.com";
// Until a domain is verified in Resend, mail must originate from their shared
// sender. Reply-to carries the visitor's address so a plain "Reply" reaches them.
const FROM = "Avinya Website <onboarding@resend.dev>";

function clean(v: FormDataEntryValue | null | undefined, max = 500): string {
  return String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);
}

function isEmail(v: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    return NextResponse.json(
      { error: "Email is not configured yet. Please email us directly." },
      { status: 503 }
    );
  }

  let name = "", company = "", email = "", service = "";
  try {
    const ct = req.headers.get("content-type") ?? "";
    if (ct.includes("application/json")) {
      const b = await req.json();
      name = clean(b.name); company = clean(b.company);
      email = clean(b.email, 254); service = clean(b.service, 80);
    } else {
      const f = await req.formData();
      name = clean(f.get("name")); company = clean(f.get("company"));
      email = clean(f.get("email"), 254); service = clean(f.get("service"), 80);
    }
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!name || !isEmail(email)) {
    return NextResponse.json(
      { error: "Please provide your name and a valid email." },
      { status: 400 }
    );
  }

  const resend = new Resend(key);
  const svc = service || "General enquiry";

  const { error } = await resend.emails.send({
    from: FROM,
    to: TO,
    replyTo: email,
    subject: `Technical briefing request — ${svc}`,
    text:
      `New briefing request from the Avinya website\n\n` +
      `Full Name: ${name}\n` +
      `Company: ${company || "—"}\n` +
      `Email: ${email}\n` +
      `Core Service Needed: ${svc}\n`,
    html:
      `<h2>New briefing request</h2>` +
      `<table cellpadding="6" style="font-family:system-ui,sans-serif;font-size:14px">` +
      `<tr><td><b>Full Name</b></td><td>${name}</td></tr>` +
      `<tr><td><b>Company</b></td><td>${company || "—"}</td></tr>` +
      `<tr><td><b>Email</b></td><td><a href="mailto:${email}">${email}</a></td></tr>` +
      `<tr><td><b>Core Service Needed</b></td><td>${svc}</td></tr>` +
      `</table>`,
  });

  if (error) {
    return NextResponse.json(
      { error: "Could not send right now. Please email us directly." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
