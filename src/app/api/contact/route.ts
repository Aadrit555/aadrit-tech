import { NextResponse } from "next/server";
import { z } from "zod";
import { sanitizeInput, getClientIp } from "@/lib/security";
import { checkRateLimit } from "@/lib/rate-limiter";
import { saveMessage } from "@/lib/storage";

const sanitizedText = (min: number, max: number, label: string, minMsg?: string) =>
  z
    .string()
    .transform(sanitizeInput)
    .pipe(
      z
        .string()
        .min(min, minMsg ?? `${label} must be at least ${min} characters`)
        .max(max, `${label} cannot exceed ${max} characters`)
    );

const contactSchema = z.object({
  name: sanitizedText(2, 80, "Name"),
  email: z
    .string()
    .transform(sanitizeInput)
    .pipe(
      z
        .string()
        .email("Please provide a valid email address")
        .max(120, "Email cannot exceed 120 characters")
    ),
  subject: sanitizedText(2, 150, "Subject"),
  message: sanitizedText(5, 2500, "Message"),
  // Anti-spam honeypot field (bots fill this, legitimate users leave empty)
  hp_company: z.string().optional(),
});

const MAX_PAYLOAD_BYTES = 32 * 1024;

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const userAgent = request.headers.get("user-agent") || "unknown";

    // 1. Payload Size Guard (Max 32KB) — pre-check Content-Length header
    const contentLength = request.headers.get("content-length");
    if (contentLength && parseInt(contentLength, 10) > MAX_PAYLOAD_BYTES) {
      return NextResponse.json(
        { error: "Payload exceeds maximum allowed size (32KB)" },
        { status: 413 }
      );
    }

    // 2. IP Rate Limiting (Max 5 submissions per 10 minutes)
    const rateCheck = checkRateLimit(`contact:${ip}`, 5, 10 * 60 * 1000);
    if (!rateCheck.allowed) {
      const waitSeconds = Math.ceil((rateCheck.resetTime - Date.now()) / 1000);
      return NextResponse.json(
        {
          error: `Rate limit reached. Please wait ${waitSeconds} seconds before submitting again.`,
        },
        { status: 429 }
      );
    }

    // 3. Enforce actual byte-size limit on body before JSON.parse
    const rawBody = await request.text();
    if (Buffer.byteLength(rawBody, "utf8") > MAX_PAYLOAD_BYTES) {
      return NextResponse.json(
        { error: "Payload exceeds maximum allowed size (32KB)" },
        { status: 413 }
      );
    }

    let body: unknown;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json({ error: "Invalid JSON body provided" }, { status: 400 });
    }

    const parseResult = contactSchema.safeParse(body);
    if (!parseResult.success) {
      const firstError = parseResult.error.errors[0]?.message || "Validation failed";
      return NextResponse.json({ error: firstError }, { status: 422 });
    }

    const { name, email, subject, message, hp_company } = parseResult.data;

    // 4. Anti-spam honeypot trigger: quietly discard automated bot submissions
    if (hp_company && hp_company.trim().length > 0) {
      return NextResponse.json({
        success: true,
        messageId: `msg_${Date.now()}_hp`,
        message: "Message received. I'll respond directly. Thank you.",
      });
    }

    // 5. Save message (without persisting visitor IP address to preserve privacy)
    const saved = saveMessage({
      name,
      email,
      subject,
      message,
      userAgent: sanitizeInput(userAgent).slice(0, 200),
    });

    return NextResponse.json({
      success: true,
      messageId: saved.id,
      message: "Message received. I'll respond directly. Thank you.",
    });
  } catch {
    return NextResponse.json(
      { error: "An unexpected server error occurred. Please try again later." },
      { status: 500 }
    );
  }
}

// Reject unsupported HTTP methods
async function methodNotAllowed() {
  return NextResponse.json({ error: "Method Not Allowed" }, { status: 405 });
}

export { methodNotAllowed as GET, methodNotAllowed as PUT, methodNotAllowed as DELETE };
