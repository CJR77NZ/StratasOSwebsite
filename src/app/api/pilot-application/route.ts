import { logPilotApplication, sendPilotApplicationEmails } from "@/lib/pilot-application-email";
import { parsePilotApplication } from "@/lib/pilot-application";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = parsePilotApplication(body);

  if (!parsed.success) {
    return Response.json({ error: parsed.error }, { status: 400 });
  }

  const isDevelopment = process.env.NODE_ENV === "development";
  const hasDestination = Boolean(process.env.PILOT_APPLICATION_TO_EMAIL);

  if (!hasDestination) {
    if (isDevelopment) {
      logPilotApplication(parsed.data);
      return Response.json({ ok: true });
    }

    console.error(
      "[pilot-application] PILOT_APPLICATION_TO_EMAIL is not configured in production.",
    );
    return Response.json(
      { error: "Pilot applications are temporarily unavailable." },
      { status: 503 },
    );
  }

  const emailResult = await sendPilotApplicationEmails(parsed.data);

  if (!emailResult.delivered) {
    if (isDevelopment && emailResult.reason !== "missing_destination") {
      logPilotApplication(parsed.data);
      console.warn(
        "[pilot-application] Email delivery skipped in development — configure RESEND_API_KEY and PILOT_APPLICATION_FROM_EMAIL to send.",
      );
      return Response.json({ ok: true });
    }

    if (emailResult.reason === "missing_destination") {
      console.error(
        "[pilot-application] PILOT_APPLICATION_TO_EMAIL is not configured in production.",
      );
    } else if (emailResult.reason === "missing_sender_config") {
      console.error(
        "[pilot-application] RESEND_API_KEY or PILOT_APPLICATION_FROM_EMAIL is not configured in production.",
      );
    }

    return Response.json(
      { error: "Unable to submit your application right now." },
      { status: 503 },
    );
  }

  return Response.json({ ok: true });
}
