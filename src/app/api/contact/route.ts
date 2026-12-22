import { createHash } from "node:crypto";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const RECIPIENT = "shakilahmmed8882@gmail.com";
const LIMITS = { name: 100, email: 254, message: 5000, minMessage: 10 };
const RATE = { windowMs: 10 * 60 * 1000, maxPerIp: 3 };
const DUPLICATE_WINDOW_MS = 10 * 60 * 1000;
const EMAIL_PATTERN = /^[^\s@<>()",;:\\]+@[^\s@<>()",;:\\]+\.[^\s@<>()",;:\\]{2,}$/;

// Best-effort abuse guards. On serverless these live per instance, so they slow bursts down
// but are not a hard global limit.
const hitsByIp = new Map<string, number[]>();
const recentMessages = new Map<string, number>();

const json = (body: Record<string, unknown>, status: number) => Response.json(body, { status });

const clientIp = (request: Request) =>
  request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
  request.headers.get("x-real-ip") ||
  "unknown";

const prune = (now: number) => {
  for (const [ip, hits] of hitsByIp) {
    const fresh = hits.filter((t) => now - t < RATE.windowMs);
    if (fresh.length) hitsByIp.set(ip, fresh);
    else hitsByIp.delete(ip);
  }
  for (const [key, at] of recentMessages) {
    if (now - at >= DUPLICATE_WINDOW_MS) recentMessages.delete(key);
  }
};

// Strip control characters (keeps newlines in the message body) so nothing can inject mail headers.
const clean = (value: unknown, max: number, multiline = false) => {
  if (typeof value !== "string") return "";
  const pattern = multiline ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g;
  return value.replace(pattern, " ").replace(/\r\n?/g, "\n").trim().slice(0, max);
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const smtpConfig = () => {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASSWORD;
  const missing = [!host && "SMTP_HOST", !user && "SMTP_USER", !pass && "SMTP_PASSWORD"].filter(Boolean) as string[];
  if (missing.length || !host || !user || !pass) return { missing };

  const port = Number.parseInt(process.env.SMTP_PORT || "587", 10);
  const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465;
  return {
    missing,
    transport: { host, port, secure, auth: { user, pass } },
    // The sender must be an address the SMTP account may send as. Defaults to the login itself.
    from: process.env.SMTP_FROM?.trim() || user,
  };
};

export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("shape");
    payload = parsed as Record<string, unknown>;
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  // Honeypot: real visitors never fill this hidden field. Answer like a success so bots learn nothing.
  if (typeof payload.website === "string" && payload.website.trim() !== "") {
    return json({ message: "Email sent successfully" }, 200);
  }

  const name = clean(payload.name, LIMITS.name);
  const email = clean(payload.email, LIMITS.email).toLowerCase();
  const message = clean(payload.message, LIMITS.message, true);

  if (!name || !email || !message) return json({ error: "Please fill in your name, email and message." }, 400);
  if (!EMAIL_PATTERN.test(email)) return json({ error: "Please enter a valid email address." }, 400);
  if (message.length < LIMITS.minMessage) return json({ error: "Please write a slightly longer message." }, 400);

  const now = Date.now();
  prune(now);
  const ip = clientIp(request);
  const hits = hitsByIp.get(ip) ?? [];
  if (hits.length >= RATE.maxPerIp) {
    return json({ error: "Too many messages. Please try again in a few minutes." }, 429);
  }
  const fingerprint = createHash("sha256").update(`${email}\n${message}`).digest("hex");
  if (recentMessages.has(fingerprint)) {
    return json({ error: "This message was already sent. Thank you!" }, 409);
  }

  const config = smtpConfig();
  if (!config.transport) {
    // Names only: values are never logged.
    console.error(`[contact] Email is not configured. Missing environment variables: ${config.missing.join(", ")}`);
    return json({ error: "Message could not be sent right now." }, 503);
  }

  // Count the attempt before sending so concurrent retries cannot bypass the limits.
  hitsByIp.set(ip, [...hits, now]);
  recentMessages.set(fingerprint, now);

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message);

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 8px 8px 0 0; color: white;">
        <h1 style="margin: 0; font-size: 24px;">New Message from Portfolio</h1>
      </div>
      <div style="background: #f8f9fa; padding: 30px; border-radius: 0 0 8px 8px;">
        <p style="color: #666; margin-top: 0;"><strong>${safeName}</strong> reaching out from portfolio</p>
        <h3 style="color: #333; margin: 20px 0 10px;">From:</h3>
        <p style="color: #666; margin: 0;"><a href="mailto:${safeEmail}" style="color: #667eea; text-decoration: none;">${safeEmail}</a></p>
        <h3 style="color: #333; margin: 20px 0 10px;">Message:</h3>
        <p style="color: #666; line-height: 1.6; white-space: pre-wrap; background: white; padding: 15px; border-radius: 4px; border-left: 4px solid #667eea;">${safeMessage}</p>
        <p style="margin: 30px 0 0; padding-top: 20px; border-top: 1px solid #ddd; font-size: 12px; color: #999;">Sent from your portfolio contact form. Reply to answer ${safeName} directly.</p>
      </div>
    </div>`;

  const text = `New message from your portfolio

Name: ${name}
Email: ${email}

Message:
${message}

---
Sent from your portfolio contact form. Reply to answer ${name} directly.
`;

  try {
    const transporter = nodemailer.createTransport({
      ...config.transport,
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });
    const info = await transporter.sendMail({
      from: { name: "Portfolio contact form", address: config.from },
      to: RECIPIENT,
      replyTo: { name: name.replace(/[<>"]/g, ""), address: email },
      subject: `${name} reaching out from portfolio`,
      text,
      html,
    });

    const accepted = info.accepted.map(String).includes(RECIPIENT);
    if (!accepted || info.rejected.length > 0) {
      throw Object.assign(new Error("Recipient was not accepted by the mail server"), { code: "NOT_ACCEPTED" });
    }

    return json({ message: "Email sent successfully" }, 200);
  } catch (error) {
    // Let the visitor retry, and log only a non-sensitive reason (never credentials or message content).
    hitsByIp.set(ip, hitsByIp.get(ip)?.slice(0, -1) ?? []);
    recentMessages.delete(fingerprint);
    const err = error as { code?: string; responseCode?: number; command?: string };
    console.error(
      `[contact] Email delivery failed: code=${err.code ?? "unknown"} responseCode=${err.responseCode ?? "n/a"} command=${err.command ?? "n/a"}`,
    );
    return json({ error: "Message could not be sent right now." }, 502);
  }
}
