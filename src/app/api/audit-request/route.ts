import { NextResponse, type NextRequest } from "next/server";
import { auditRequestSchema } from "@/lib/validations";
import { sendRequestEmails } from "@/lib/email";
import { markEmailStatus, saveRequest } from "@/lib/request-store";
import { checkRateLimit } from "@/lib/rate-limit";

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]!.trim();
  }
  return request.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(request: NextRequest) {
  // 1. Rate limit per IP — serverless-friendly (Upstash when configured).
  const ip = getClientIp(request);
  const limit = await checkRateLimit(`audit-request:${ip}`);
  if (!limit.success) {
    return NextResponse.json(
      {
        message:
          "Too many requests. Please wait a few minutes and try again, or email us directly.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.reset) },
      },
    );
  }

  // 2. Parse the request body.
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Invalid request body." },
      { status: 400 },
    );
  }

  // 3. Validate with the shared Zod schema (same as the client form).
  const parsed = auditRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        message: "Please check the form — some fields need your attention.",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const { honeypot, ...data } = parsed.data;

  // 4. Honeypot filled → silently accept and drop (bots see "success").
  if (honeypot) {
    return NextResponse.json({ ok: true });
  }

  // 5. Persist FIRST — the request survives even if email delivery fails.
  let reference: string;
  try {
    const saved = await saveRequest(data);
    reference = saved.reference;
  } catch (error) {
    console.error("Failed to save audit request:", error);
    return NextResponse.json(
      {
        message:
          "We couldn't save your request. Please try again — or email us directly.",
      },
      { status: 500 },
    );
  }

  // 6. Send the confirmation + internal emails.
  const emailResult = await sendRequestEmails({ ...data, reference });

  if (!emailResult.ok) {
    // The request is safely stored. Email is optional during the free launch
    // phase, so do not make the client resubmit an already-saved request.
    await markEmailStatus(reference, "failed", emailResult.error);
    return NextResponse.json({
      ok: true,
      reference,
      emailSent: false,
      notice: "Your request is saved. Email confirmation is temporarily unavailable; please keep your reference number and contact us directly if needed.",
    });
  }

  await markEmailStatus(reference, "sent");
  return NextResponse.json({ ok: true, reference, emailSent: true });
}
