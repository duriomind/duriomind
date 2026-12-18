import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  company?: string;
  region?: string;
  interest?: string;
  currentStack?: string;
  preferredSlot?: string;
  note?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const note = body.note?.trim() ?? "";

    if (!name || !email || !email.includes("@") || !note) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please provide your name, a valid work email, and project details.",
        },
        { status: 400 }
      );
    }

    const referenceId = `DM-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const record = {
      referenceId,
      receivedAt: new Date().toISOString(),
      name,
      email,
      company: body.company?.trim() || "Not specified",
      region: body.region?.trim() || "Not specified",
      interest: body.interest?.trim() || "voice",
      currentStack: body.currentStack?.trim() || "Not specified",
      preferredSlot: body.preferredSlot?.trim() || "None",
      note,
    };

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      const upstream = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
      if (!upstream.ok) {
        return NextResponse.json(
          { ok: false, error: "Could not deliver enquiry webhook." },
          { status: 502 }
        );
      }
    }

    console.info("[duriomind-contact]", JSON.stringify(record));

    return NextResponse.json({
      ok: true,
      referenceId,
      message: "Enquiry received. We will reply within one business day.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
