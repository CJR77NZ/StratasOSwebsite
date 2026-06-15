export type PilotApplicationInput = {
  fullName: string;
  workEmail: string;
  firmName: string;
  role: string;
  buildingCount: string;
  communicationPressure?: string;
  pilotLearnings?: string;
};

export type PilotApplicationPayload = {
  fullName: string;
  workEmail: string;
  firmName: string;
  role: string;
  buildingCount: string;
  communicationPressure: string | null;
  pilotLearnings: string | null;
  submittedAt: string;
};

type ParseResult =
  | { success: true; data: PilotApplicationPayload }
  | { success: false; error: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function trimOptional(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function requireString(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function parsePilotApplication(body: unknown): ParseResult {
  if (!body || typeof body !== "object") {
    return { success: false, error: "Invalid submission." };
  }

  const input = body as Record<string, unknown>;

  const fullName = requireString(input.fullName);
  const workEmail = requireString(input.workEmail);
  const firmName = requireString(input.firmName);
  const role = requireString(input.role);
  const buildingCount = requireString(input.buildingCount);

  if (!fullName || fullName.length > 120) {
    return { success: false, error: "Please enter your full name." };
  }

  if (!workEmail || !EMAIL_PATTERN.test(workEmail) || workEmail.length > 254) {
    return { success: false, error: "Please enter a valid work email." };
  }

  if (!firmName || firmName.length > 200) {
    return { success: false, error: "Please enter your firm or company name." };
  }

  if (!role || role.length > 120) {
    return { success: false, error: "Please enter your role." };
  }

  if (!buildingCount || buildingCount.length > 40) {
    return { success: false, error: "Please enter the number of buildings under management." };
  }

  const communicationPressure = trimOptional(input.communicationPressure);
  const pilotLearnings = trimOptional(input.pilotLearnings);

  if (communicationPressure && communicationPressure.length > 2000) {
    return { success: false, error: "Main communication pressure is too long." };
  }

  if (pilotLearnings && pilotLearnings.length > 2000) {
    return { success: false, error: "Pilot learning response is too long." };
  }

  return {
    success: true,
    data: {
      fullName,
      workEmail: workEmail.toLowerCase(),
      firmName,
      role,
      buildingCount,
      communicationPressure,
      pilotLearnings,
      submittedAt: new Date().toISOString(),
    },
  };
}
