import { NextResponse } from "next/server";

const CAL_API_BASE = "https://api.cal.com/v2";

export async function GET(request: Request) {
  const apiKey = process.env.CAL_API_KEY;
  const eventTypeId = process.env.CAL_EVENT_TYPE_ID;

  if (!apiKey || !eventTypeId) {
    return NextResponse.json({ configured: false, slots: {} });
  }

  const { searchParams } = new URL(request.url);
  const timeZone = searchParams.get("timeZone") || "Asia/Kolkata";
  const now = new Date();
  const end = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

  const url = new URL(`${CAL_API_BASE}/slots`);
  url.searchParams.set("eventTypeId", eventTypeId);
  url.searchParams.set("start", now.toISOString());
  url.searchParams.set("end", end.toISOString());
  url.searchParams.set("timeZone", timeZone);

  try {
    const res = await fetch(url.toString(), {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "cal-api-version": "2024-09-04",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      return NextResponse.json(
        { configured: true, error: "Failed to fetch Cal.com slots." },
        { status: 502 }
      );
    }

    const data = await res.json();
    return NextResponse.json({ configured: true, data });
  } catch {
    return NextResponse.json(
      { configured: true, error: "Cal.com API unreachable." },
      { status: 502 }
    );
  }
}

export async function POST(request: Request) {
  const apiKey = process.env.CAL_API_KEY;
  const eventTypeId = process.env.CAL_EVENT_TYPE_ID;

  if (!apiKey || !eventTypeId) {
    return NextResponse.json(
      { ok: false, configured: false, error: "Cal.com API is not configured." },
      { status: 503 }
    );
  }

  try {
    const body = (await request.json()) as {
      start?: string;
      name?: string;
      email?: string;
      timeZone?: string;
      notes?: string;
    };

    if (!body.start || !body.name?.trim() || !body.email?.trim()) {
      return NextResponse.json(
        { ok: false, error: "Start time, name, and email are required." },
        { status: 400 }
      );
    }

    const res = await fetch(`${CAL_API_BASE}/bookings`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
        "cal-api-version": "2024-08-13",
      },
      body: JSON.stringify({
        start: body.start,
        eventTypeId: Number(eventTypeId),
        attendee: {
          name: body.name.trim(),
          email: body.email.trim(),
          timeZone: body.timeZone || "Asia/Kolkata",
        },
        bookingFieldsResponses: body.notes
          ? { notes: body.notes.trim() }
          : undefined,
      }),
    });

    const payload = await res.json();
    if (!res.ok) {
      return NextResponse.json(
        { ok: false, error: payload?.error?.message || "Cal.com booking failed." },
        { status: res.status }
      );
    }

    return NextResponse.json({ ok: true, booking: payload });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid booking request." },
      { status: 400 }
    );
  }
}
