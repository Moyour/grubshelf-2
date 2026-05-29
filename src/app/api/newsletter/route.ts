import { NextRequest, NextResponse } from "next/server";

import {
  buildSubscriberPayload,
  loadWelcomeEmailHtml,
  sendWelcomeEmail,
  shouldSendWelcomeEmail,
} from "@/lib/buttondown-welcome-email";
import {
  isAlreadySubscribedUpstreamError,
  upstreamErrorToMessage,
} from "@/lib/newsletter-errors";
import { checkNewsletterRateLimit } from "@/lib/newsletter-rate-limit";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const BUTTONDOWN_API_BASE = "https://api.buttondown.com/v1";

function clientIp(req: NextRequest): string | undefined {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim();
  }
  return req.headers.get("x-real-ip") ?? undefined;
}

export async function POST(req: NextRequest) {
  let body: { email?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  const ip = clientIp(req) ?? "unknown";
  const rateLimit = checkNewsletterRateLimit(ip);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        error:
          "Too many signup attempts. Please wait a few minutes and try again.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfterSeconds),
        },
      },
    );
  }

  const email = body.email?.trim().toLowerCase();
  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  const apiKey = process.env.BUTTONDOWN_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Newsletter service is not configured yet. Please try again later." },
      { status: 503 },
    );
  }

  const welcomeToken = crypto.randomUUID();

  try {
    const res = await fetch(`${BUTTONDOWN_API_BASE}/subscribers`, {
      method: "POST",
      headers: {
        Authorization: `Token ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(
        buildSubscriberPayload(email, welcomeToken, clientIp(req)),
      ),
    });

    const data = (await res.json().catch(() => null)) as
      | Record<string, unknown>
      | null;

    const rawDetail = data?.detail ?? data?.error;
    const alreadySubscribed =
      res.status === 409 || isAlreadySubscribedUpstreamError(rawDetail);

    if (res.ok || alreadySubscribed) {
      if (shouldSendWelcomeEmail(res.status, alreadySubscribed)) {
        try {
          await sendWelcomeEmail(
            apiKey,
            welcomeToken,
            loadWelcomeEmailHtml(),
          );
        } catch {
          // Signup succeeded — don't block the user if welcome delivery fails.
        }
      }

      return NextResponse.json({
        ok: true,
        ...(alreadySubscribed ? { alreadySubscribed: true } : {}),
      });
    }

    return NextResponse.json(
      { error: upstreamErrorToMessage(rawDetail) },
      { status: res.status },
    );
  } catch {
    return NextResponse.json(
      { error: "Could not reach the newsletter service. Please try again." },
      { status: 502 },
    );
  }
}
