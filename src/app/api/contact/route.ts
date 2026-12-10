import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Validation failed. Please check the highlighted fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Honeypot spam check
    if (data._honey && data._honey.length > 0) {
      return NextResponse.json(
        { ok: false, error: "Spam detected." },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    const targetEmail = process.env.CONTACT_EMAIL;

    if (!resendKey || !targetEmail) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Email delivery is not configured on this server yet (missing RESEND_API_KEY / CONTACT_EMAIL). Please reach out via LinkedIn or GitHub in the meantime.",
        },
        { status: 503 }
      );
    }

    const emailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: [targetEmail],
        reply_to: data.email,
        subject: `[${data.conversationType}] ${data.subject}`,
        text: [
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          `Organisation: ${data.organisation || "N/A"}`,
          `Type: ${data.conversationType}`,
          `Subject: ${data.subject}`,
          "",
          "Message:",
          data.message,
        ].join("\n"),
      }),
    });

    if (!emailRes.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: "Failed to deliver message via email provider. Please try again later.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Message delivered successfully. I will get back to you soon.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
