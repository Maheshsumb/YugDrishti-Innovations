interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  brief?: string;
}

/**
 * Cloudflare Pages Function handling POST /api/contact.
 */
export async function onRequestPost({ request }: { request: Request }) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const service = (body.service ?? "").trim();
    const brief = (body.brief ?? "").trim();

    if (name.length < 2 || !email.includes("@") || phone.length < 7 || brief.length < 10) {
      return Response.json(
        { error: "Please complete all required fields with valid information." },
        { status: 400 }
      );
    }

    // In production, connect this handler to Resend, Postmark, or an internal CRM webhook.
    console.info("[Contact Inquiry]", {
      name,
      email,
      phone,
      service,
      receivedAt: new Date().toISOString(),
    });

    return Response.json(
      { ok: true, message: "Inquiry received." },
      { status: 200 }
    );
  } catch {
    return Response.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
