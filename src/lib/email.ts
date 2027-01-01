import { Resend } from "resend";
import {
  type AuditRequestInput,
  type DocumentEstimate,
  type PackageOption,
  type ReviewScope,
} from "@/lib/validations";
import {
  documentEstimateLabels,
  packageLabels,
  reviewScopeLabels,
} from "@/content/request-audit";

type AuditRequestEmailData = Omit<AuditRequestInput, "honeypot">;

type SendResult = { ok: true } | { ok: false; error: string };

function row(label: string, value: string) {
  return `
    <tr>
      <td style="padding:10px 14px;border-bottom:1px solid #eaf0f5;color:#3a4f66;font-size:14px;white-space:nowrap;">${label}</td>
      <td style="padding:10px 14px;border-bottom:1px solid #eaf0f5;color:#101c2c;font-size:14px;font-weight:600;">${value}</td>
    </tr>`;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildEmailHtml(data: AuditRequestEmailData): string {
  const details = data.additionalDetails
    ? escapeHtml(data.additionalDetails).replaceAll("\n", "<br />")
    : "—";

  return `<!DOCTYPE html>
<html>
  <body style="margin:0;padding:0;background-color:#eaf0f5;font-family:Arial,Helvetica,sans-serif;">
    <div style="max-width:640px;margin:0 auto;padding:24px 16px;">
      <div style="background:#101c2c;border-radius:10px 10px 0 0;padding:20px 24px;">
        <p style="margin:0;color:#2c8c79;font-size:12px;letter-spacing:2px;font-weight:700;">RENEWALAUDIT</p>
        <h1 style="margin:6px 0 0;color:#ffffff;font-size:20px;">New audit request</h1>
      </div>
      <div style="background:#ffffff;border-radius:0 0 10px 10px;padding:8px 8px 20px;">
        <table style="width:100%;border-collapse:collapse;">
          ${row("Company", escapeHtml(data.companyName))}
          ${row("Email", escapeHtml(data.email))}
          ${row("Country", escapeHtml(data.country))}
          ${row("Estimated documents", documentEstimateLabels[data.estimatedDocuments as DocumentEstimate])}
          ${row("Preferred package", packageLabels[data.preferredPackage as PackageOption])}
          ${row("What to review", reviewScopeLabels[data.reviewScope as ReviewScope])}
        </table>
        <div style="padding:14px;">
          <p style="margin:0 0 6px;color:#3a4f66;font-size:14px;">Additional details:</p>
          <div style="color:#101c2c;font-size:14px;line-height:1.6;">${details}</div>
        </div>
      </div>
      <p style="color:#3a4f66;font-size:12px;margin:12px 4px;">Sent from renewalaudit-website — POST /api/audit-request</p>
    </div>
  </body>
</html>`;
}

/**
 * Sends the audit request notification email via Resend.
 * Returns a clear, user-safe error message when anything is misconfigured.
 */
export async function sendAuditRequestEmail(
  data: AuditRequestEmailData,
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
        "Email delivery is not configured yet. Please try again later or contact us directly.",
    };
  }

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: data.email,
      subject: `New audit request — ${data.companyName}`,
      html: buildEmailHtml(data),
    });

    if (error) {
      console.error("Resend returned an error:", error);
      return {
        ok: false,
        error:
          "Your request could not be delivered. Please try again in a moment.",
      };
    }

    return { ok: true };
  } catch (error) {
    console.error("Failed to send email via Resend:", error);
    return {
      ok: false,
      error:
        "Your request could not be delivered. Please try again in a moment.",
    };
  }
}
