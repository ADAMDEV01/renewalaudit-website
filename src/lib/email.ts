import { Resend } from "resend";
import type { AuditRequestData } from "@/lib/validations";
import {
  documentEstimateLabels,
  packageLabels,
  reviewScopeLabels,
} from "@/content/request-audit";

/**
 * Sends the two notification emails for an audit request:
 *   1. A designed confirmation to the client (reference number + next steps).
 *   2. An organized internal notification to CONTACT_TO_EMAIL
 *      (Reply-To set to the client's email).
 *
 * Returns a user-safe error message when anything fails. The route records
 * the outcome on the stored request.
 */

export type RequestEmailData = AuditRequestData & { reference: string };

type SendResult = { ok: true } | { ok: false; error: string };

const GENERIC_ERROR =
  "The confirmation email could not be sent. Your request is saved — press submit again to retry sending.";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/* ── Shared visual pieces ─────────────────────────────────────── */

const STYLES = {
  body: 'style="margin:0;padding:0;background-color:#eaf0f5;font-family:Arial,Helvetica,sans-serif;"',
  wrap:
    'style="max-width:600px;margin:0 auto;padding:24px 16px;background-color:#eaf0f5;"',
  header:
    'style="background:#101c2c;border-radius:12px 12px 0 0;padding:24px 28px;"',
  brand:
    'style="margin:0;color:#2c8c79;font-size:11px;letter-spacing:2px;font-weight:700;"',
  card: 'style="background:#ffffff;border-radius:0 0 12px 12px;padding:8px 28px 28px;"',
  h1: 'style="margin:6px 0 0;color:#ffffff;font-size:20px;font-weight:700;"',
  h2: 'style="margin:26px 0 10px;color:#101c2c;font-size:15px;font-weight:700;"',
  p: 'style="margin:0 0 12px;color:#3a4f66;font-size:14px;line-height:1.6;"',
  small: 'style="margin:0;color:#8aa0b5;font-size:12px;line-height:1.6;"',
  table: 'style="width:100%;border-collapse:collapse;margin:8px 0 4px;"',
  ref:
    'style="display:inline-block;background:#e4f2ee;color:#1f6b5c;font-weight:700;font-size:15px;border-radius:8px;padding:8px 14px;letter-spacing:1px;"',
  footer: 'style="text-align:center;padding:16px;color:#8aa0b5;font-size:12px;"',
};

function row(label: string, value: string) {
  return `<tr>
    <td style="padding:10px 14px;border-bottom:1px solid #eaf0f5;color:#3a4f66;font-size:13px;white-space:nowrap;">${label}</td>
    <td style="padding:10px 14px;border-bottom:1px solid #eaf0f5;color:#101c2c;font-size:13px;font-weight:600;">${value}</td>
  </tr>`;
}

function step(n: number, title: string, text: string) {
  return `<tr>
    <td style="vertical-align:top;padding:8px 8px 8px 0;color:#1f6b5c;font-size:15px;font-weight:700;">${n}</td>
    <td style="vertical-align:top;padding:8px 0;">
      <span style="display:block;color:#101c2c;font-size:14px;font-weight:700;">${title}</span>
      <span style="display:block;margin-top:2px;color:#3a4f66;font-size:13px;line-height:1.5;">${text}</span>
    </td>
  </tr>`;
}

/* ── Client confirmation email ─────────────────────────────────────── */

function buildClientEmailHtml(data: RequestEmailData): string {
  const details = data.additionalDetails
    ? escapeHtml(data.additionalDetails).replaceAll("\n", "<br />")
    : "—";

  return `<!DOCTYPE html>
<html>
  <body ${STYLES.body}>
    <div ${STYLES.wrap}>
      <div ${STYLES.header}>
        <p ${STYLES.brand}>RENEWALAUDIT</p>
        <h1 ${STYLES.h1}>We received your audit request</h1>
      </div>
      <div ${STYLES.card}>
        <div style="padding:20px 0 6px;">
          <span ${STYLES.ref}>${escapeHtml(data.reference)}</span>
        </div>
        <p ${STYLES.p}>Hi ${escapeHtml(data.companyName)} team,</p>
        <p ${STYLES.p}>Thanks for your request. Keep this email — your reference number above is how we track your audit.</p>

        <h2 ${STYLES.h2}>Your request</h2>
        <table ${STYLES.table}>
          ${row("Service", data.serviceType === "before-you-sign" ? "Before You Sign — $49 per contract (subject to scope confirmation)" : "Renewal Audit")}
          ${data.serviceType === "renewal-audit" ? `${row("What to review", reviewScopeLabels[data.reviewScope])}${row("Estimated documents", documentEstimateLabels[data.estimatedDocuments])}${row("Preferred package", packageLabels[data.preferredPackage])}` : ""}
          ${row("Additional details", details)}
        </table>

        <h2 ${STYLES.h2}>What happens next</h2>
        <table ${STYLES.table}>
          ${step(1, "We confirm your scope and price", data.serviceType === "before-you-sign" ? "We confirm that the contract fits the $49 standard review scope, or send a revised quotation before work begins." : "We review your scope and reply with a fixed quotation — usually within 1 business day.")}
          ${step(2, "You approve the quotation", data.serviceType === "before-you-sign" ? "We send the payment instructions and confirm the agreed terms before starting." : "Approve the written quotation and pay the agreed 50% deposit to begin.")}
          ${step(3, "We agree the document transfer", "We identify the file-transfer provider and instructions in writing before you share any documents. Do not use an unverified link.")}
          ${step(4, "You receive your results", data.serviceType === "before-you-sign" ? "We deliver the one-page commercial brief within the timeline confirmed for your contract." : "Target: 3 business days after all required files are received and confirmed complete.")}
        </table>

        <p ${STYLES.p}>Questions? Just reply to this email.</p>
        <p ${STYLES.small}>This message was sent because an audit request was submitted at renewalaudit with this email address.</p>
      </div>
      <p ${STYLES.footer}>RenewalAudit — Know What You're Paying For. Never Miss a Renewal.</p>
    </div>
  </body>
</html>`;
}

/* ── Internal notification email ─────────────────────────────────────── */

function buildInternalEmailHtml(data: RequestEmailData): string {
  const details = data.additionalDetails
    ? escapeHtml(data.additionalDetails).replaceAll("\n", "<br />")
    : "—";

  return `<!DOCTYPE html>
<html>
  <body ${STYLES.body}>
    <div ${STYLES.wrap}>
      <div ${STYLES.header}>
        <p ${STYLES.brand}>RENEWALAUDIT — NEW AUDIT REQUEST</p>
        <h1 ${STYLES.h1}>${escapeHtml(data.companyName)}</h1>
      </div>
      <div ${STYLES.card}>
        <div style="padding:20px 0 6px;">
          <span ${STYLES.ref}>${escapeHtml(data.reference)}</span>
          <span style="display:inline-block;margin-left:8px;background:#eaf0f5;color:#101c2c;font-weight:700;font-size:13px;border-radius:8px;padding:9px 14px;">Status: New</span>
        </div>

        <table ${STYLES.table}>
          ${row("Company", escapeHtml(data.companyName))}
          ${row("Client email", escapeHtml(data.email))}
          ${row("Country", escapeHtml(data.country))}
          ${row("Service", data.serviceType === "before-you-sign" ? "Before You Sign — $49 per contract" : "Renewal Audit")}
          ${data.serviceType === "renewal-audit" ? `${row("What to review", reviewScopeLabels[data.reviewScope])}${row("Estimated documents", documentEstimateLabels[data.estimatedDocuments])}${row("Preferred package", packageLabels[data.preferredPackage])}` : ""}
          ${row("Consent given", data.consent ? "Yes (Terms + Privacy)" : "No")}
        </table>

        <h2 ${STYLES.h2}>Additional details</h2>
        <div style="color:#101c2c;font-size:14px;line-height:1.6;">${details}</div>

        <p ${STYLES.small} style="margin-top:18px;">
          Stored in the request store with status “New”. Reply-To is set to the client's email —
          replying to this message goes straight to them.
        </p>
      </div>
      <p ${STYLES.footer}>Sent from renewalaudit-website — POST /api/audit-request</p>
    </div>
  </body>
</html>`;
}

/* ── Sender ────────────────────────────────────────────────────── */

export async function sendRequestEmails(
  data: RequestEmailData,
): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    console.error(
      "Email is not configured: set RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL.",
    );
    return {
      ok: false,
      error:
        "Email delivery is not configured yet. Your request is saved — please contact us directly and mention your reference number.",
    };
  }

  // Testing-only override (see .env.example). Empty in production.
  const baseUrl = process.env.RESEND_BASE_URL;
  const resend = new Resend(apiKey, baseUrl ? { baseUrl } : undefined);

  const common = { from };

  try {
    const clientResult = await resend.emails.send({
      ...common,
      to: data.email,
      replyTo: to,
      subject: `${data.serviceType === "before-you-sign" ? "Before You Sign request received" : "We received your audit request"} — ${data.reference}`,
      html: buildClientEmailHtml(data),
    });

    if (clientResult.error) {
      console.error(
        `Client email failed for ${data.reference}:`,
        clientResult.error,
      );
      return { ok: false, error: GENERIC_ERROR };
    }

    const internalResult = await resend.emails.send({
      ...common,
      to,
      replyTo: data.email,
      subject: `New ${data.serviceType === "before-you-sign" ? "Before You Sign" : "Renewal Audit"} request ${data.reference} — ${data.companyName}`,
      html: buildInternalEmailHtml(data),
    });

    if (internalResult.error) {
      console.error(
        `Internal email failed for ${data.reference}:`,
        internalResult.error,
      );
      return { ok: false, error: GENERIC_ERROR };
    }

    return { ok: true };
  } catch (error) {
    console.error(`Email sending threw for ${data.reference}:`, error);
    return { ok: false, error: GENERIC_ERROR };
  }
}
