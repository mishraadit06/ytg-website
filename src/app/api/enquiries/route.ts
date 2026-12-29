import { createHash } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { insertEnquiry } from "@/lib/db";
import { sendEnquiryNotification } from "@/lib/email";
import { checkRateLimit } from "@/lib/rate-limit";
import { enquirySchema } from "@/lib/validation";

function hashIp(ip: string): string {
  return createHash("sha256").update(ip).digest("hex").slice(0, 16);
}

async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    return true;
  }
  if (!token) {
    return false;
  }

  try {
    const body = new URLSearchParams({
      secret,
      response: token,
      remoteip: ip,
    });

    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      }
    );

    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for") || "";
    const clientIp = forwardedFor.split(",")[0]?.trim() || "unknown";
    const ipHash = hashIp(clientIp);

    const rate = checkRateLimit(ipHash, 5, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Too many enquiry submissions from your connection. Please wait a few minutes and try again.",
        },
        { status: 429 }
      );
    }

    const rawBody = await request.json();
    const parsed = enquirySchema.safeParse(rawBody);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message || "Invalid enquiry data.";
      return NextResponse.json(
        { success: false, error: firstIssue },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Honeypot check
    if (data.website && data.website.length > 0) {
      return NextResponse.json(
        { success: false, error: "Invalid submission." },
        { status: 400 }
      );
    }

    // Turnstile verification when configured
    const turnstileOk = await verifyTurnstile(data.turnstileToken || "", clientIp);
    if (!turnstileOk) {
      return NextResponse.json(
        {
          success: false,
          error: "Spam verification failed. Please complete the challenge and try again.",
        },
        { status: 400 }
      );
    }

    let enquiryId = `YTG-${Date.now().toString(36).toUpperCase()}`;
    let savedToDb = false;

    if (process.env.DATABASE_URL) {
      try {
        const saved = await insertEnquiry(data, ipHash);
        enquiryId = saved.id;
        savedToDb = true;
      } catch (dbErr) {
        console.error("[Enquiry DB Insert Failed]", {
          message: dbErr instanceof Error ? dbErr.message : "Unknown DB error",
        });
      }
    }

    // Send email notification to connect@yourtaxguide.co.in
    const emailResult = await sendEnquiryNotification(enquiryId, data);
    if (!emailResult.sent) {
      console.error("[Enquiry Email Notification Failed]", {
        enquiryId,
        reason: emailResult.error,
      });
    }

    if (!savedToDb && !emailResult.sent) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Unable to deliver your enquiry right now due to server email/database configuration. Please email connect@yourtaxguide.co.in directly.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        enquiryId,
        ...(!emailResult.sent
          ? {
              emailWarning:
                "Notification email could not be dispatched automatically; our team can still see your saved enquiry.",
            }
          : {}),
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[Enquiry Submission Error]", {
      message: err instanceof Error ? err.message : "Unknown error",
    });

    return NextResponse.json(
      {
        success: false,
        error:
          "Unable to process your enquiry right now. Please email connect@yourtaxguide.co.in directly.",
      },
      { status: 500 }
    );
  }
}
