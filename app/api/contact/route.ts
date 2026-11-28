import { NextResponse } from "next/server";
import { Resend } from "resend";
import { formMessages } from "@/content/contact";
import { MIN_FILL_TIME_MS, contactRequestSchema, toFieldErrors } from "@/lib/contact-schema";
import { autoReplyEmail, enquiryEmail } from "@/lib/email";
import { contactLimiter } from "@/lib/contact-limiter";
import { clientIp } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 20_000;

type ApiResponse =
  | { ok: true; message: string }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };

const json = (body: ApiResponse, status = 200, headers?: HeadersInit) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

export async function POST(request: Request) {
  const ip = clientIp(request.headers);
  const rl = contactLimiter.check(ip);
  if (!rl.allowed) {
    return json({ ok: false, error: formMessages.rateLimited }, 429, {
      "Retry-After": String(rl.retryAfterSec),
    });
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return json({ ok: false, error: "Your message is too long." }, 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  const parsed = contactRequestSchema.safeParse(body);
  if (!parsed.success) {
    return json(
      {
        ok: false,
        error: "Please check the highlighted fields.",
        fieldErrors: toFieldErrors(parsed.error),
      },
      400,
    );
  }

  const { website, elapsedMs, ...fields } = parsed.data;

  // Honeypot filled: almost certainly a bot. Pretend success so it learns nothing.
  if (website.trim() !== "") {
    return json({ ok: true, message: formMessages.success });
  }

  if (elapsedMs < MIN_FILL_TIME_MS) {
    return json(
      { ok: false, error: "That was very quick. Please check your details and send again." },
      400,
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error("[contact] Missing RESEND_API_KEY, CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL");
    return json({ ok: false, error: formMessages.error }, 500);
  }

  const resend = new Resend(apiKey);
  const enquiry = enquiryEmail(fields, new Date());

  try {
    const { error } = await resend.emails.send({
      from,
      to: to
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      replyTo: fields.email,
      subject: enquiry.subject,
      html: enquiry.html,
      text: enquiry.text,
    });
    if (error) throw new Error(`${error.name}: ${error.message}`);
  } catch (err) {
    console.error("[contact] Failed to send enquiry email", err);
    return json({ ok: false, error: formMessages.error }, 502);
  }

  // The enquiry is delivered; a failed auto-reply should not show the visitor an error.
  try {
    const reply = autoReplyEmail(fields);
    const { error } = await resend.emails.send({
      from,
      to: fields.email,
      replyTo: to.split(",")[0]!.trim(),
      subject: reply.subject,
      html: reply.html,
      text: reply.text,
    });
    if (error) console.warn("[contact] Auto-reply failed", error.name);
  } catch (err) {
    console.warn("[contact] Auto-reply failed", err);
  }

  return json({ ok: true, message: formMessages.success });
}
