// Plik: app/api/effort/route.ts
// Zmienne środowiskowe ustawiasz w Vercel (Settings → Environment Variables), NIE w kodzie:
//   BREVO_API_KEY          klucz API z Brevo
//   BREVO_SENDER_EMAIL     zweryfikowany w Brevo adres nadawcy, np. kontakt@fizjotanecznie.pl
//   BREVO_LIST_CODES       numer listy "Effort - kody" (wszyscy, którzy odebrali kod)
//   BREVO_LIST_MARKETING   numer listy "Newsletter" (tylko osoby ze zgodą marketingową)
//   EFFORT_DEMO_URL        (opcjonalnie) link do treningu pokazowego w mailu

import { NextResponse } from "next/server";

const BREVO = "https://api.brevo.com/v3";
const PLATFORM_URL = "https://treningi.fizjotanecznie.pl";

const esc = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[c] as string
  );

function mailHtml(name: string) {
  const demo = process.env.EFFORT_DEMO_URL;
  const row = (code: string, plan: string, off: string, price: string) =>
    `<tr><td style="padding:12px 0;border-bottom:1px solid #eadbe4"><b style="font-size:20px;letter-spacing:1px;color:#E41679">${code}</b></td>
     <td style="padding:12px 0;border-bottom:1px solid #eadbe4">${plan}<br><span style="color:#777;font-size:13px">${off}, ${price}</span></td></tr>`;
  return `<!doctype html><html lang="pl"><body style="margin:0;background:#f7f1f5;font-family:Arial,Helvetica,sans-serif;color:#18121e">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:14px;overflow:hidden">
<tr><td style="background:#18121e;padding:22px 28px;color:#E41679;font-size:26px">fizjotanecznie</td></tr>
<tr><td style="padding:28px">
<h1 style="margin:0 0 12px;font-size:24px">Cześć ${esc(name)}, oto Twoje kody rabatowe</h1>
<p style="margin:0 0 18px;line-height:1.5">Jako uczeń lub uczennica Studio Effort masz zniżkę na platformę treningową Fizjotanecznie. Wybierz plan i wpisz kod przy zakupie.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${row("EF40", "Plan miesięczny", "−40%", "41,99 zł / mies.")}
${row("EF45", "Plan półroczny", "−45%", "197,99 zł za 6 miesięcy")}
${row("EF55", "Plan roczny", "−55%", "283,50 zł za 12 miesięcy")}
</table>
<p style="margin:18px 0;line-height:1.5"><b>Ważne:</b> kody działają od 1 stycznia 2027 do 31 sierpnia 2027.</p>
<p style="text-align:center;margin:24px 0"><a href="${PLATFORM_URL}" style="background:#E41679;color:#fff;text-decoration:none;font-weight:bold;padding:14px 26px;border-radius:10px;display:inline-block">Przejdź na platformę</a></p>
${demo ? `<p style="line-height:1.5">Zanim zaczniesz, wypróbuj <a href="${demo}" style="color:#E41679">darmowy trening pokazowy</a>.</p>` : ""}
<p style="line-height:1.5;color:#555;font-size:14px">Na platformie jest już ponad 50 treningów i 9 wykładów, a co tydzień dochodzi coś nowego. Subskrypcję możesz anulować w dowolnym momencie.</p>
</td></tr>
<tr><td style="padding:18px 28px;background:#f7f1f5;color:#777;font-size:12px;line-height:1.5">
Studio Effort jedynie przekazuje informacje i link do zapisów. Zapisy, dane i płatności obsługuje Fizjotanecznie &amp; Movementy Sp. z o.o., ul. Piotra Michałowskiego 16 lok. Lu1, 31-126 Kraków. Pytania: fizjotanecznie.info@gmail.com</td></tr>
</table></td></tr></table></body></html>`;
}

async function brevo(path: string, body: unknown) {
  return fetch(BREVO + path, {
    method: "POST",
    headers: {
      "api-key": process.env.BREVO_API_KEY as string,
      "content-type": "application/json",
      accept: "application/json",
    },
    body: JSON.stringify(body),
  });
}

export async function POST(req: Request) {
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json({ error: "bad" }, { status: 400 });
  }

  const data =
    typeof raw === "object" && raw !== null
      ? (raw as Record<string, unknown>)
      : {};

  const name = String(data.name ?? "")
    .trim()
    .slice(0, 60);
  const email = String(data.email ?? "")
    .trim()
    .toLowerCase()
    .slice(0, 120);
  const marketing = data.marketing === true;
  if (data.website) return NextResponse.json({ ok: true }); // pułapka na boty (pole ukryte)
  if (
    !name ||
    !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ||
    data.student !== true
  )
    return NextResponse.json({ error: "invalid" }, { status: 400 });

  const {
    BREVO_API_KEY,
    BREVO_SENDER_EMAIL,
    BREVO_LIST_CODES,
    BREVO_LIST_MARKETING,
  } = process.env;
  if (!BREVO_API_KEY || !BREVO_SENDER_EMAIL)
    return NextResponse.json({ error: "config" }, { status: 500 });

  // 1) mail z kodami (najważniejszy krok, robimy go pierwszy)
  const sent = await brevo("/smtp/email", {
    sender: { name: "Fizjotanecznie", email: BREVO_SENDER_EMAIL },
    to: [{ email, name }],
    subject: "Twój kod rabatowy Fizjotanecznie dla uczniów Studio Effort",
    htmlContent: mailHtml(name),
    tags: ["effort-kody"],
  });
  if (!sent.ok) return NextResponse.json({ error: "mail" }, { status: 502 });

  // 2) kontakt w Brevo: lista z kodami dla wszystkich, lista newslettera tylko ze zgodą
  const listIds = [Number(BREVO_LIST_CODES)].filter(Boolean);
  if (marketing && BREVO_LIST_MARKETING)
    listIds.push(Number(BREVO_LIST_MARKETING));
  if (listIds.length) {
    await brevo("/contacts", {
      email,
      attributes: { FIRSTNAME: name },
      listIds,
      updateEnabled: true,
    }).catch(() => {});
  }
  return NextResponse.json({ ok: true });
}
