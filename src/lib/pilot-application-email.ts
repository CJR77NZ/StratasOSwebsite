import type { PilotApplicationPayload } from "@/lib/pilot-application";
import { Resend } from "resend";

const SOURCE_PAGE = "/guided-pilot#apply";

type PilotApplicationEmailConfig = {
  apiKey: string;
  toEmail: string;
  fromEmail: string;
};

type SendResult =
  | { delivered: true }
  | { delivered: false; reason: "missing_destination" | "missing_sender_config" | "send_failed" };

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function formatOptionalField(label: string, value: string | null): string {
  return `${label}: ${value?.trim() || "—"}`;
}

function buildInternalPlainText(data: PilotApplicationPayload): string {
  return [
    "New guided pilot application",
    "",
    `Full name: ${data.fullName}`,
    `Work email: ${data.workEmail}`,
    `Firm / company name: ${data.firmName}`,
    `Role: ${data.role}`,
    `Number of buildings under management: ${data.buildingCount}`,
    formatOptionalField("Main communication pressure", data.communicationPressure),
    formatOptionalField(
      "What they want to learn from a guided pilot",
      data.pilotLearnings,
    ),
    `Submitted: ${data.submittedAt}`,
    `Source page: ${SOURCE_PAGE}`,
  ].join("\n");
}

function buildInternalHtml(data: PilotApplicationPayload): string {
  const row = (label: string, value: string) =>
    `<tr><td style="padding:6px 12px 6px 0;color:#625c57;vertical-align:top;">${escapeHtml(label)}</td><td style="padding:6px 0;color:#171514;">${escapeHtml(value)}</td></tr>`;

  return `<!DOCTYPE html>
<html>
  <body style="font-family:ui-sans-serif,system-ui,sans-serif;font-size:14px;line-height:1.5;color:#171514;">
    <p style="margin:0 0 16px;">New guided pilot application</p>
    <table style="border-collapse:collapse;">
      ${row("Full name", data.fullName)}
      ${row("Work email", data.workEmail)}
      ${row("Firm / company name", data.firmName)}
      ${row("Role", data.role)}
      ${row("Number of buildings under management", data.buildingCount)}
      ${row("Main communication pressure", data.communicationPressure ?? "—")}
      ${row("What they want to learn from a guided pilot", data.pilotLearnings ?? "—")}
      ${row("Submitted", data.submittedAt)}
      ${row("Source page", SOURCE_PAGE)}
    </table>
  </body>
</html>`;
}

const APPLICANT_CONFIRMATION_TEXT = `Thanks for your interest in the guided StrataOS pilot.

We have received your submission and will review whether there is a good fit for the current pilot period.

Submitting interest does not connect your inbox or share customer communications. Guided setup only begins after review and consent.`;

function buildApplicantConfirmationHtml(): string {
  return `<!DOCTYPE html>
<html>
  <body style="font-family:ui-sans-serif,system-ui,sans-serif;font-size:14px;line-height:1.6;color:#171514;">
    <p style="margin:0 0 12px;">Thanks for your interest in the guided StrataOS pilot.</p>
    <p style="margin:0 0 12px;">We have received your submission and will review whether there is a good fit for the current pilot period.</p>
    <p style="margin:0;">Submitting interest does not connect your inbox or share customer communications. Guided setup only begins after review and consent.</p>
  </body>
</html>`;
}

export function getPilotApplicationEmailConfig(): PilotApplicationEmailConfig | null {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.PILOT_APPLICATION_TO_EMAIL;
  const fromEmail =
    process.env.PILOT_APPLICATION_FROM_EMAIL ??
    (process.env.NODE_ENV === "development" ? "onboarding@resend.dev" : undefined);

  if (!apiKey || !toEmail || !fromEmail) {
    return null;
  }

  return { apiKey, toEmail, fromEmail };
}

export async function sendPilotApplicationEmails(
  data: PilotApplicationPayload,
): Promise<SendResult> {
  const config = getPilotApplicationEmailConfig();

  if (!process.env.PILOT_APPLICATION_TO_EMAIL) {
    return { delivered: false, reason: "missing_destination" };
  }

  if (!config) {
    return { delivered: false, reason: "missing_sender_config" };
  }

  const resend = new Resend(config.apiKey);
  const subject = `New StrataOS guided pilot application — ${data.firmName}`;

  const internalResult = await resend.emails.send({
    from: config.fromEmail,
    to: config.toEmail,
    subject,
    text: buildInternalPlainText(data),
    html: buildInternalHtml(data),
    replyTo: data.workEmail,
  });

  if (internalResult.error) {
    console.error("[pilot-application] internal email failed", internalResult.error);
    return { delivered: false, reason: "send_failed" };
  }

  const confirmationResult = await resend.emails.send({
    from: config.fromEmail,
    to: data.workEmail,
    subject: "StrataOS guided pilot interest received",
    text: APPLICANT_CONFIRMATION_TEXT,
    html: buildApplicantConfirmationHtml(),
  });

  if (confirmationResult.error) {
    console.error(
      "[pilot-application] applicant confirmation failed",
      confirmationResult.error,
    );
  }

  return { delivered: true };
}

export function logPilotApplication(data: PilotApplicationPayload): void {
  if (process.env.NODE_ENV === "development") {
    console.info("[pilot-application]", data);
    return;
  }

  console.info("[pilot-application] received", {
    fullName: data.fullName,
    firmName: data.firmName,
    role: data.role,
    buildingCount: data.buildingCount,
    submittedAt: data.submittedAt,
  });
}
