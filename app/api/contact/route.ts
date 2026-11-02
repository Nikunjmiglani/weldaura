import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\r\n]+/g, " ").trim().slice(0, max) : "";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: bots fill the hidden "website" field. Pretend it worked.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 120);
  const phone = clean(body.phone, 20);
  const email = clean(body.email, 160);
  const role = clean(body.role, 80);
  const type = clean(body.type, 80);
  const message = typeof body.message === "string" ? body.message.trim().slice(0, 2000) : "";
  const consent = body.consent === "on" || body.consent === true;

  if (!name || !/^[0-9+()\-\s]{8,20}$/.test(phone) || !consent) {
    return NextResponse.json({ ok: false, error: "Missing or invalid fields" }, { status: 422 });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Invalid email" }, { status: 422 });
  }

  const text = [
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Email: ${email || "-"}`,
    `I am a: ${role || "-"}`,
    `Needs: ${type || "-"}`,
    "",
    message || "(no message)",
  ].join("\n");

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO, CONTACT_FROM } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_TO) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[contact] SMTP not configured, enquiry received in dev:\n" + text);
      return NextResponse.json({ ok: true });
    }
    // In production never pretend a lead was delivered when nothing could send it.
    console.error("[contact] SMTP is not configured; enquiry was NOT delivered");
    return NextResponse.json({ ok: false, error: "Mail is not configured" }, { status: 503 });
  }

  try {
    const port = Number(SMTP_PORT ?? 587);
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    await transporter.sendMail({
      from: CONTACT_FROM ?? SMTP_USER,
      to: CONTACT_TO,
      replyTo: email || undefined,
      subject: `New website enquiry: ${type || "General"} (${name})`,
      text,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] send failed", err);
    return NextResponse.json({ ok: false, error: "Could not send" }, { status: 502 });
  }
}
