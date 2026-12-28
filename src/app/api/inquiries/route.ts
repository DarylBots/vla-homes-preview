import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { parseInquiry } from "@/lib/inquiry";

export const runtime = "nodejs";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 8;
const hits = new Map<string, number[]>();

function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "local";
}

function allow(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  return true;
}

export async function POST(request: Request) {
  if (!allow(clientKey(request))) {
    return NextResponse.json(
      { ok: false, message: "Please wait a few minutes before sending another inquiry." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "The inquiry could not be read." }, { status: 400 });
  }

  const parsed = parseInquiry(body);
  if (parsed.errors) {
    return NextResponse.json({ ok: false, errors: parsed.errors }, { status: 400 });
  }

  const data = parsed.data!;
  if (data.website) {
    return NextResponse.json({
      ok: true,
      message: "Thank you. Your inquiry is on the VLA Homes interest list.",
    });
  }

  try {
    const id = crypto.randomUUID();
    await sql(
      `insert into inquiries (
        id, name, email, phone, property_interest, home_type, move_timeline,
        mortgage_interest, preferred_area, notes
      ) values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
      [
        id,
        data.name,
        data.email,
        data.phone,
        data.propertyInterest,
        data.homeType,
        data.moveTimeline,
        data.mortgageInterest,
        data.preferredArea,
        data.notes,
      ],
    );

    return NextResponse.json({
      ok: true,
      id,
      message: "Thank you. Your inquiry is on the VLA Homes interest list.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "We could not save your inquiry. Please email info@vestloansatl.com." },
      { status: 500 },
    );
  }
}
