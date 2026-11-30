export interface UploadedDocMeta {
  name: string;
  size: number;
  type: string;
}

export interface ApplicationPayload {
  // Step 1: Learner details
  learnerFullName: string;
  dateOfBirth: string;
  gender: string;
  gradeApplyingFor: string;
  previousSchool: string;
  lastGradeCompleted: string;
  languagesSpoken: string;
  medicalOrLearningNotes: string;

  // Step 2: Parent / guardian details
  parentFullName: string;
  relationship: string;
  phone: string;
  whatsappSameAsPhone: boolean;
  whatsappNumber: string;
  email: string;
  residentialAddress: string;
  occupation: string;
  hasSecondGuardian: boolean;
  secondGuardianName: string;
  secondGuardianRelationship: string;
  secondGuardianPhone: string;

  // Step 3: Enrolment & Student Interview
  enrolmentType: 'Day' | 'Boarding';
  transportNeeded: 'Yes' | 'No';
  preferredIntakeTerm: string;
  referralSource: string;
  preferredVisitDate: string;
  preferredInterviewSlot: string;
  interviewMode: string;
  interviewNotes: string;

  // Step 4: Documents (metadata stored for draft/review; File objects handled on upload)
  documents: {
    birthCertificate: UploadedDocMeta | null;
    reportCard: UploadedDocMeta | null;
    passportPhoto: UploadedDocMeta | null;
  };

  // Step 5: Consent
  accuracyConfirmed: boolean;
  privacyAccepted: boolean;
}

export interface ApplicationResult {
  referenceNumber: string;
  submittedAt: string;
}

const DRAFT_STORAGE_KEY = 'rm_application_draft_v1';

export function saveApplicationDraft(
  step: number,
  data: ApplicationPayload
): void {
  try {
    localStorage.setItem(
      DRAFT_STORAGE_KEY,
      JSON.stringify({ step, data, updatedAt: new Date().toISOString() })
    );
  } catch {
    // Ignore storage quota or private-browsing access errors
  }
}

export function loadApplicationDraft(): {
  step: number;
  data: ApplicationPayload;
} | null {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.data && typeof parsed.step === 'number') {
      return { step: parsed.step, data: parsed.data };
    }
    return null;
  } catch {
    return null;
  }
}

export function clearApplicationDraft(): void {
  try {
    localStorage.removeItem(DRAFT_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function generateReferenceNumber(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 5; i++) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `RM-2027-${suffix}`;
}

/**
 * DEVELOPER NOTE (not visible on page):
 * Nothing is stored permanently on a server until a backend integration below
 * is connected. Until then, submissions log to the browser console and return
 * a generated reference number so parents receive immediate confirmation.
 */
export async function submitApplication(
  payload: ApplicationPayload
): Promise<ApplicationResult> {
  const referenceNumber = generateReferenceNumber();
  const submittedAt = new Date().toISOString();

  // Simulated short network latency for clear loading feedback
  await new Promise((resolve) => setTimeout(resolve, 900));

  // -------------------------------------------------------------------------
  // EXAMPLE 1: Email the Admissions Office (royalmetropolis68@gmail.com)
  // via a serverless endpoint or Formspree / Resend / EmailJS webhook:
  //
  // await fetch('/api/admissions-email', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({
  //     to: 'royalmetropolis68@gmail.com',
  //     subject: `New Application ${referenceNumber} - ${payload.learnerFullName}`,
  //     referenceNumber,
  //     payload,
  //   }),
  // });
  // -------------------------------------------------------------------------

  // -------------------------------------------------------------------------
  // EXAMPLE 2: Send a WhatsApp / SMS notification to the Director / Manager
  // via Africa's Talking, Twilio, or Meta WhatsApp Cloud API on your backend:
  //
  // await fetch('/api/notify-director', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({
  //     recipientPhone: '+254700470081', // Dr. Benecha Joshua
  //     message: `New Royal Metropolis application ${referenceNumber} for ${payload.learnerFullName} (${payload.gradeApplyingFor}, ${payload.enrolmentType}). Parent: ${payload.parentFullName} (${payload.phone}).`,
  //   }),
  // });
  // -------------------------------------------------------------------------

  // -------------------------------------------------------------------------
  // EXAMPLE 3: Save directly to Supabase or Google Sheets via Apps Script webhook:
  //
  // const SHEET_WEBHOOK_URL = import.meta.env.VITE_ADMISSIONS_WEBHOOK_URL;
  // if (SHEET_WEBHOOK_URL) {
  //   await fetch(SHEET_WEBHOOK_URL, {
  //     method: 'POST',
  //     headers: { 'Content-Type': 'application/json' },
  //     body: JSON.stringify({ referenceNumber, submittedAt, ...payload }),
  //   });
  // }
  // -------------------------------------------------------------------------

  console.info('[Royal Metropolis Application Submitted]', {
    referenceNumber,
    submittedAt,
    payload,
  });

  return { referenceNumber, submittedAt };
}
