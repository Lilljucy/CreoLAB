import { INQUIRY_TO } from "@/lib/inquiryStrings";

export const dynamic = "force-dynamic";

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  // honeypot — tiho "uspjeh" botovima
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const phone = clean(body.phone, 40);
  const service = clean(body.service, 40);
  const message = clean(body.message, 4000);
  const locale = clean(body.locale, 5);

  if (!name || !message || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) || body.consent !== "on") {
    return Response.json({ ok: false }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ ok: false }, { status: 503 });

  const html = `<p><b>Ime:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}<br><b>Telefon:</b> ${esc(
    phone || "—",
  )}<br><b>Usluga:</b> ${esc(service)}<br><b>Jezik stranice:</b> ${esc(locale)}</p><p>${esc(message).replace(/\n/g, "<br>")}</p>`;

  // jedinstven naslov po upitu — Gmail inače slaže mailove istog naslova u jedan razgovor
  const stamp = new Intl.DateTimeFormat("hr-HR", { timeZone: "Europe/Zagreb", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }).format(new Date());
  const ref = crypto.randomUUID().slice(0, 6);

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.INQUIRY_FROM || "CreoLab web <onboarding@resend.dev>",
      to: [INQUIRY_TO],
      reply_to: email,
      subject: `Novi upit s weba: ${name} (${stamp}) #${ref}`,
      html,
    }),
  });

  return res.ok ? Response.json({ ok: true }) : Response.json({ ok: false }, { status: 502 });
}
