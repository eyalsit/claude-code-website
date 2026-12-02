import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema, isSpam } from "@/lib/contactSchema";
import { rateLimited } from "@/lib/rateLimit";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "invalid", issues: parsed.error.flatten().fieldErrors }, { status: 400 });
  }
  const data = parsed.data;

  if (isSpam(data)) return NextResponse.json({ ok: true });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });

  const text = [
    `שם: ${data.name}`,
    `טלפון: ${data.phone}`,
    `אימייל: ${data.email || "-"}`,
    `סוג לקוח: ${data.clientType}`,
    `שירות: ${data.service}`,
    `תיאור: ${data.message || "-"}`,
  ].join("\n");
  const html = `<div dir="rtl" style="font-family:sans-serif">${text.split("\n").map((l) => `<p>${esc(l)}</p>`).join("")}</div>`;

  try {
    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL || "eyalsit@gmail.com";
    if (!apiKey) throw new Error("email not configured");
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL ?? "אופיר פתרונות מחשוב <onboarding@resend.dev>",
      to,
      subject: `פנייה חדשה מהאתר: ${data.service}`,
      text,
      html,
      replyTo: data.email || undefined,
    });
    if (error) throw new Error(error.message);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("contact send failed", e instanceof Error ? e.message : e);
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 500 });
  }
}
