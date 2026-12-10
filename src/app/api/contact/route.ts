import { NextRequest, NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations/contact";
import { COMPANY_INFO } from "@/data/ultroniq-data";

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;
const rateLimitStore = new Map<string, RateLimitEntry>();

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") ?? "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const current = rateLimitStore.get(ip);

  if (!current || now > current.resetAt) {
    rateLimitStore.set(ip, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return false;
  }

  if (current.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }

  current.count += 1;
  return false;
}

function sanitizeInput(value: string): string {
  return value.replace(/[<>]/g, "").replace(/\r\n/g, "\n").trim();
}

export async function POST(request: NextRequest) {
  try {
    const clientIp = getClientIp(request);
    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Too many enquiry attempts detected. Please wait a few minutes before submitting again.",
        },
        { status: 429 }
      );
    }

    const body: unknown = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid request payload.",
        },
        { status: 400 }
      );
    }

    const parsed = contactFormSchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;

      // Silent reject if honeypot field was populated
      if (fieldErrors.website?.length) {
        return NextResponse.json(
          {
            success: true,
            referenceId: "ENQ-RECEIVED",
            message: "Your enquiry has been received.",
          },
          { status: 200 }
        );
      }

      return NextResponse.json(
        {
          success: false,
          error: "Please review the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const { formStartedAt } = parsed.data;
    if (
      typeof formStartedAt === "number" &&
      Date.now() - formStartedAt < 1200
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Submission was sent too quickly. Please review your details and submit again.",
        },
        { status: 400 }
      );
    }

    const destinationEmail =
      process.env.CONTACT_DESTINATION_EMAIL?.trim() || COMPANY_INFO.email;

    const enquiry = {
      referenceId: `ENQ-${Date.now().toString(36).toUpperCase()}`,
      submittedAt: new Date().toISOString(),
      destinationEmail,
      fullName: sanitizeInput(parsed.data.fullName),
      companyName: sanitizeInput(parsed.data.companyName),
      businessEmail: sanitizeInput(parsed.data.businessEmail),
      phoneNumber: sanitizeInput(parsed.data.phoneNumber),
      interestedService: sanitizeInput(parsed.data.interestedService),
      message: sanitizeInput(parsed.data.message),
    };

    // Optional Resend email delivery when RESEND_API_KEY is configured
    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    if (resendApiKey) {
      const resendFrom =
        process.env.CONTACT_FROM_EMAIL?.trim() ||
        "Ultroniq Website <noreply@ultroniqitsol.com>";

      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: resendFrom,
          to: [destinationEmail],
          reply_to: enquiry.businessEmail,
          subject: `[Ultroniq Enquiry ${enquiry.referenceId}] ${enquiry.interestedService} - ${enquiry.companyName}`,
          text: [
            `Reference ID: ${enquiry.referenceId}`,
            `Submitted At: ${enquiry.submittedAt}`,
            `Full Name: ${enquiry.fullName}`,
            `Company: ${enquiry.companyName}`,
            `Business Email: ${enquiry.businessEmail}`,
            `Phone Number: ${enquiry.phoneNumber}`,
            `Interested Service: ${enquiry.interestedService}`,
            "",
            "Message:",
            enquiry.message,
          ].join("\n"),
        }),
      });

      if (!resendResponse.ok) {
        console.error(
          "[Contact API] Resend delivery failed:",
          resendResponse.status
        );
        return NextResponse.json(
          {
            success: false,
            error:
              "We could not deliver your enquiry right now. Please try again or email support@ultroniqitsol.com directly.",
          },
          { status: 502 }
        );
      }
    } else if (process.env.CONTACT_WEBHOOK_URL?.trim()) {
      // Optional webhook forwarding (e.g. CRM / Slack / internal API)
      const webhookResponse = await fetch(
        process.env.CONTACT_WEBHOOK_URL.trim(),
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(enquiry),
        }
      );

      if (!webhookResponse.ok) {
        console.error(
          "[Contact API] Webhook forwarding failed:",
          webhookResponse.status
        );
        return NextResponse.json(
          {
            success: false,
            error:
              "We could not process your enquiry right now. Please try again or email support@ultroniqitsol.com directly.",
          },
          { status: 502 }
        );
      }
    } else {
      // Structured server audit log when no external mail provider is configured
      console.info("[Contact API] Enterprise enquiry received:", {
        referenceId: enquiry.referenceId,
        destinationEmail: enquiry.destinationEmail,
        companyName: enquiry.companyName,
        interestedService: enquiry.interestedService,
        submittedAt: enquiry.submittedAt,
      });
    }

    return NextResponse.json(
      {
        success: true,
        referenceId: enquiry.referenceId,
        destinationEmail: enquiry.destinationEmail,
        message:
          "Thank you. Your consultation request has been submitted to our enterprise team.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[Contact API] Unexpected error:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          "An unexpected error occurred while submitting your enquiry. Please try again.",
      },
      { status: 500 }
    );
  }
}
