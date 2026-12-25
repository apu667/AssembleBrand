import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const maxFieldLength = 5000;

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 32_000) {
    return NextResponse.json({ error: "Your message is too large. Please shorten the project details." }, { status: 413 });
  }
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ error: "Invalid form submission." }, { status: 415 });
  }

  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  let originHost = "";
  try {
    originHost = origin ? new URL(origin).host : "";
  } catch {
    originHost = "";
  }
  if (!originHost || !host || originHost !== host) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  const gmailUser = process.env.GMAIL_USER;
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  const to = process.env.INQUIRY_TO_EMAIL;
  if (!gmailUser || !gmailAppPassword || !to) {
    return NextResponse.json({ error: "Inquiry delivery is not configured." }, { status: 503 });
  }

  let form: Record<string, unknown>;
  try {
    const body = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json({ error: "Invalid form data." }, { status: 400 });
    }
    form = body as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid form data." }, { status: 400 });
  }

  // Quietly discard automated submissions that fill the hidden honeypot.
  if (typeof form.website === "string" && form.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const fields = ["Full Name", "Business Name", "Email", "Website URL", "Service", "Project Details"] as const;
  const values: Record<(typeof fields)[number], string> = {
    "Full Name": "",
    "Business Name": "",
    Email: "",
    "Website URL": "",
    Service: "",
    "Project Details": "",
  };
  for (const field of fields) {
    const value = form[field];
    if (value === undefined) {
      values[field] = "";
      continue;
    }
    if (typeof value !== "string" || value.length > maxFieldLength) {
      return NextResponse.json({ error: "Please check the form fields and try again." }, { status: 400 });
    }
    values[field] = value.trim();
  }
  if (!values["Full Name"] || !values["Project Details"] || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.Email)) {
    return NextResponse.json({ error: "Please enter your name, a valid email, and project details." }, { status: 400 });
  }
  const subjectName = values["Full Name"].replace(/[\r\n]+/g, " ").slice(0, 120);

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: gmailUser, pass: gmailAppPassword },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 10_000,
    });
    await transporter.sendMail({
      from: `AssembleBrand <${gmailUser}>`,
      to,
      replyTo: values.Email,
      subject: `New AssembleBrand inquiry: ${subjectName}`,
      text: fields.map((field) => `${field}: ${values[field] || "Not provided"}`).join("\n"),
    });
  } catch {
    return NextResponse.json({ error: "Inquiry delivery is temporarily unavailable." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
