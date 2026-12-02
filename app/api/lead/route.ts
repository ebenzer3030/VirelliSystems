import { NextRequest, NextResponse } from "next/server";
import type { LeadSubmission } from "@/types/lead";

// -----------------------------------------------------------------------
// LEAD SUBMISSION ENDPOINT
// -----------------------------------------------------------------------
// This route receives lead form submissions from components/LeadForm.tsx.
//
// >>> ADD YOUR CRM / WEBHOOK / AUTOMATION ENDPOINT HERE <<<
// Set LEAD_WEBHOOK_URL in .env.local / Vercel environment variables to a
// webhook URL (CRM, Zapier, Make, n8n, a Google Sheet via webhook, an email
// notification service, etc). This route will forward the lead payload to
// that URL. If LEAD_WEBHOOK_URL is not set, the lead is only logged to the
// server console so nothing is silently lost during development.
// -----------------------------------------------------------------------

const ALLOWED_INTERESTS: string[] = [
  "Free systems audit",
  "AI receptionist (7-day free trial)",
  "Not sure yet",
];

export async function POST(request: NextRequest) {
  let body: LeadSubmission;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot spam check — a real visitor never fills the hidden "website"
  // field. If it's populated, silently accept but drop the submission so
  // bots don't learn their submission failed.
  if (body.website && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  // Minimal server-side validation, mirroring lib/validation.ts, since
  // client-side validation can always be bypassed.
  if (!body.fullName?.trim() || !body.businessName?.trim() || !body.phone?.trim() || !body.industry) {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }

  const payload = {
    fullName: body.fullName.trim(),
    businessName: body.businessName.trim(),
    phone: body.phone.trim(),
    industry: body.industry,
    interest: ALLOWED_INTERESTS.includes(body.interest ?? "") ? body.interest : "Not specified",
    email: body.email?.trim() || undefined,
    attribution: body.attribution ?? {},
    submittedAt: body.submittedAt ?? new Date().toISOString(),
    source: "virelli-landing-page",
  };

  // Deliver the lead. Two independent destinations; at least one must succeed
  // so a lead is never silently lost:
  //   1. Email via Resend (RESEND_API_KEY) to LEAD_NOTIFY_EMAIL
  //   2. LEAD_WEBHOOK_URL (CRM / Zapier / Make / n8n), if set
  const results = await Promise.all([sendLeadEmail(payload), sendToWebhook(payload)]);
  const attempted = results.filter((r) => r !== "skipped");
  const delivered = results.filter((r) => r === "ok");

  if (attempted.length === 0) {
    console.error("Lead NOT delivered: no RESEND_API_KEY or LEAD_WEBHOOK_URL configured.", payload);
    return NextResponse.json({ error: "Lead destination not configured." }, { status: 500 });
  }

  if (delivered.length === 0) {
    return NextResponse.json({ error: "Could not deliver lead." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}

type LeadPayload = {
  fullName: string;
  businessName: string;
  phone: string;
  industry: string;
  interest?: string;
  email?: string;
  attribution: unknown;
  submittedAt: string;
  source: string;
};

type DeliveryResult = "ok" | "failed" | "skipped";

async function sendToWebhook(payload: LeadPayload): Promise<DeliveryResult> {
  const webhookUrl = process.env.LEAD_WEBHOOK_URL;
  if (!webhookUrl) return "skipped";
  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      console.error("Lead webhook responded with an error:", res.status);
      return "failed";
    }
    return "ok";
  } catch (err) {
    console.error("Failed to reach lead webhook:", err);
    return "failed";
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function sendLeadEmail(payload: LeadPayload): Promise<DeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return "skipped";

  const to = process.env.LEAD_NOTIFY_EMAIL || "berihun@virelli.com.au";
  // Until virelli.com.au is verified in Resend, onboarding@resend.dev can only
  // send to the email address the Resend account was created with.
  const from = process.env.LEAD_FROM_EMAIL || "Virelli Website <onboarding@resend.dev>";

  const rows: [string, string][] = [
    ["Wants", String(payload.interest ?? "Not specified")],
    ["Name", payload.fullName],
    ["Business", payload.businessName],
    ["Phone", payload.phone],
    ["Email", payload.email ?? "—"],
    ["Industry", payload.industry],
    ["Submitted", payload.submittedAt],
    ["Source", JSON.stringify(payload.attribution)],
  ];

  const html = `<h2>New website lead</h2><table cellpadding="6" style="border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td><strong>${escapeHtml(k)}</strong></td><td>${escapeHtml(v)}</td></tr>`)
    .join("")}</table>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `New lead: ${payload.businessName} (${payload.interest ?? "website"})`,
        html,
        text,
        ...(payload.email ? { reply_to: payload.email } : {}),
      }),
    });
    if (!res.ok) {
      console.error("Resend responded with an error:", res.status, await res.text());
      return "failed";
    }
    return "ok";
  } catch (err) {
    console.error("Failed to reach Resend:", err);
    return "failed";
  }
}
