import { NextResponse } from "next/server";

const EMAIL_REGEX = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

interface EffortPayload {
  name?: unknown;
  email?: unknown;
  student?: unknown;
  marketing?: unknown;
  source?: unknown;
}

export async function POST(request: Request) {
  let body: EffortPayload;

  try {
    body = (await request.json()) as EffortPayload;
  } catch {
    return NextResponse.json(
      { error: "Nieprawidłowe dane żądania." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const student = body.student === true;
  const marketing = Boolean(body.marketing);
  const source = typeof body.source === "string" ? body.source : "effort";

  if (!name || !EMAIL_REGEX.test(email) || !student) {
    return NextResponse.json(
      { error: "Sprawdź poprawność wymaganych pól formularza." },
      { status: 400 }
    );
  }

  // TODO: Podłącz wysyłkę kodu rabatowego (np. Resend / MailerLite / webhook).
  console.info("[/api/effort] Nowy zapis:", {
    name,
    email,
    student,
    marketing,
    source,
  });

  return NextResponse.json({ ok: true }, { status: 200 });
}
