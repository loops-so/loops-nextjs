import { NextRequest, NextResponse } from "next/server";
import { verifyWebhook, WebhookVerificationError } from "loops";

/**
 * Inbound Loops webhook receiver for local verifyWebhook testing.
 *
 * Point Settings → Webhooks at:
 *   http://localhost:3010/api/webhooks
 *
 * Requires LOOPS_SIGNING_SECRET in .env (the whsec_… value from Loops).
 */
export async function POST(request: NextRequest) {
  const rawBody = await request.text();
  const secret = process.env.LOOPS_SIGNING_SECRET;

  if (!secret) {
    console.error("[webhooks] LOOPS_SIGNING_SECRET is not configured");
    return NextResponse.json(
      { ok: false, message: "LOOPS_SIGNING_SECRET is not configured" },
      { status: 500 }
    );
  }

  try {
    const event = verifyWebhook({
      headers: request.headers,
      rawBody,
      secret,
    }) as { eventName?: string; [key: string]: unknown };

    console.log("[webhooks] verified", {
      eventName: event.eventName,
      webhookId: request.headers.get("webhook-id"),
      event,
    });

    return NextResponse.json({
      ok: true,
      eventName: event.eventName ?? null,
      event,
    });
  } catch (error) {
    if (error instanceof WebhookVerificationError) {
      console.error("[webhooks] verification failed", {
        code: error.code,
        message: error.message,
        webhookId: request.headers.get("webhook-id"),
      });

      const status =
        error.code === "MISSING_SECRET"
          ? 500
          : error.code === "INVALID_SIGNATURE" ||
              error.code === "INVALID_TIMESTAMP"
            ? 401
            : 400;

      return NextResponse.json(
        { ok: false, code: error.code, message: error.message },
        { status }
      );
    }

    console.error("[webhooks] unexpected error", error);
    return NextResponse.json(
      { ok: false, message: "Unexpected server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    message: "POST Loops webhooks to this endpoint",
    hasSigningSecret: Boolean(process.env.LOOPS_SIGNING_SECRET),
  });
}
