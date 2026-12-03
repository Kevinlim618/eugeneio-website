import nodemailer from "nodemailer";

const recipient = "kevinlim0919@gmail.com";
const services = new Set(["Project Development", "Engineering Team Support", "Both", "Other"]);
const emailPattern = /^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\]+\.[^\s@<>(),;:"\\]+$/;
const maxBodySize = 20_000;

export const runtime = "nodejs";

function credentials() {
  return {
    user: process.env.GMAIL_SMTP_USER?.trim() || recipient,
    pass: process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "") ?? "",
  };
}

export function GET() {
  return Response.json({ available: Boolean(credentials().pass) }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return Response.json({ error: "Please submit the form from this site." }, { status: 403 });
  }
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return Response.json({ error: "Invalid inquiry format." }, { status: 415 });
  }

  let fields: Record<string, unknown>;
  try {
    if (Number(request.headers.get("content-length")) > maxBodySize) {
      return Response.json({ error: "The inquiry is too long." }, { status: 413 });
    }
    const body = await request.text();
    if (body.length > maxBodySize) {
      return Response.json({ error: "The inquiry is too long." }, { status: 413 });
    }
    const data: unknown = JSON.parse(body);
    if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("Expected fields");
    fields = data as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid inquiry format." }, { status: 400 });
  }

  const read = (key: string) => typeof fields[key] === "string" ? fields[key].trim() : "";
  const name = read("name");
  const email = read("email");
  const company = read("company");
  const phone = read("phone");
  const service = read("service");
  const project = read("project");

  if (!name || name.length > 120 || !emailPattern.test(email) || email.length > 254 ||
      !company || company.length > 160 || phone.length > 60 || !services.has(service) ||
      !project || project.length > 4000) {
    return Response.json({ error: "Check the required fields and enter a valid work email." }, { status: 400 });
  }

  const auth = credentials();
  if (!auth.pass) {
    return Response.json({ error: "Inquiry delivery is unavailable right now. Your message was not sent." }, { status: 503 });
  }

  const transport = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  try {
    const result = await transport.sendMail({
      from: { name: "Eugeneio Website", address: auth.user },
      to: recipient,
      replyTo: email,
      subject: `Eugeneio inquiry: ${service}`,
      text: [
        `Name: ${name}`,
        `Work email: ${email}`,
        `Company: ${company}`,
        `Phone: ${phone || "Not provided"}`,
        `Service: ${service}`,
        "",
        "Project description",
        project,
      ].join("\n"),
    });
    if (result.accepted.length === 0) throw new Error("Message not accepted");
    return Response.json({ sent: true });
  } catch {
    return Response.json({ error: "We could not send your inquiry. Please try again." }, { status: 502 });
  }
}
