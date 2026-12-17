import nodemailer from "nodemailer";

const FIELD_LABELS: Record<string, string> = {
  name: "Name",
  email: "Email",
  phone: "Phone",
  projectType: "Project type",
  location: "Location of land",
  houseType: "What they want to build",
  budget: "Budget",
  abroad: "Lives abroad",
  comment: "Message",
  notes: "Budget / notes",
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(request: Request) {
  const { SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  if (!SMTP_USER || !SMTP_PASS) {
    console.error("Contact form: SMTP_USER / SMTP_PASS not configured");
    return Response.json({ error: "Email is not configured" }, { status: 500 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  // Keep only known fields, as trimmed strings with a length cap.
  const fields: Record<string, string> = {};
  for (const key of Object.keys(FIELD_LABELS)) {
    const value = body[key];
    if (typeof value === "string" && value.trim()) {
      fields[key] = value.trim().slice(0, 5000);
    }
  }

  if (!fields.name || !fields.phone) {
    return Response.json({ error: "Name and phone are required" }, { status: 400 });
  }

  const source = typeof body.source === "string" ? body.source.slice(0, 100) : "Website form";
  const replyTo =
    fields.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email) ? fields.email : undefined;

  const rows = Object.entries(fields)
    .map(
      ([key, value]) =>
        `<tr><td style="padding:6px 12px;font-weight:bold;vertical-align:top">${FIELD_LABELS[key]}</td>` +
        `<td style="padding:6px 12px;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`
    )
    .join("");
  const text = Object.entries(fields)
    .map(([key, value]) => `${FIELD_LABELS[key]}: ${value}`)
    .join("\n");

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  try {
    await transporter.sendMail({
      from: `"Website Leads" <${SMTP_USER}>`,
      to: CONTACT_TO || SMTP_USER,
      replyTo,
      subject: `New enquiry (${source}): ${fields.name}`,
      text: `${source}\n\n${text}`,
      html: `<h2>${escapeHtml(source)}</h2><table>${rows}</table>`,
    });
  } catch (err) {
    console.error("Contact form: failed to send email", err);
    return Response.json({ error: "Failed to send message" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
