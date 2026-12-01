import { NextResponse } from "next/server";
import { contactMethods, services, type ContactMethod, type ServiceOption } from "@/lib/site";

export const runtime = "nodejs";

type Lead = {
  name: string;
  phone: string;
  email: string;
  service: ServiceOption;
  message: string;
  contactMethod: ContactMethod;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001F\u007F]/g, "").trim().slice(0, max);
}

function validate(body: Record<string, unknown>) {
  const errors: Record<string, string> = {};
  const name = text(body.name, 80);
  const phone = text(body.phone, 30);
  const email = text(body.email, 120);
  const service = text(body.service, 40);
  const message = text(body.message, 4000);
  const contactMethod = text(body.contactMethod, 20);
  const digits = phone.replace(/\D/g, "");

  if (name.length < 2) errors.name = "Enter your name.";
  if (digits.length < 10 || digits.length > 11) errors.phone = "Enter a 10-digit phone number.";
  if (!emailPattern.test(email)) errors.email = "Enter a valid email address.";
  if (!services.includes(service as ServiceOption)) errors.service = "Choose a service.";
  if (!contactMethods.includes(contactMethod as ContactMethod)) {
    errors.contactMethod = "Choose phone or email.";
  }
  if (message.length < 1) errors.message = "Add a short message.";

  const lead: Lead = {
    name,
    phone,
    email,
    service: service as ServiceOption,
    message,
    contactMethod: contactMethod as ContactMethod,
  };

  return { errors, lead };
}

async function sendWithResend(lead: Lead) {
  const from = process.env.CONTACT_FROM_EMAIL || "Woodfield Homes <onboarding@resend.dev>";
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [process.env.CONTACT_TO_EMAIL],
      reply_to: lead.email,
      subject: `Woodfield Homes quote request — ${lead.service}`,
      text: [
        `Name: ${lead.name}`,
        `Phone: ${lead.phone}`,
        `Email: ${lead.email}`,
        `Service: ${lead.service}`,
        `Preferred contact: ${lead.contactMethod}`,
        "",
        lead.message,
      ].join("\n"),
    }),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    console.error("[contact] Resend error", response.status, detail.slice(0, 500));
    return false;
  }
  return true;
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 415 });
  }

  const raw = await request.text();
  if (raw.length > 20_000) {
    return NextResponse.json({ ok: false, error: "That message is too long." }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("invalid");
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  if (text(body.website, 200)) {
    return NextResponse.json({ ok: true, delivered: false });
  }

  const { errors, lead } = validate(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const canSend = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL);
  if (!canSend) {
    console.info("[contact] lead received (email not configured)", lead);
    return NextResponse.json({ ok: true, delivered: false });
  }

  const delivered = await sendWithResend(lead);
  if (!delivered) {
    return NextResponse.json(
      { ok: false, error: "We could not send that just now. Please call (502) 817-3915." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true, delivered: true });
}
