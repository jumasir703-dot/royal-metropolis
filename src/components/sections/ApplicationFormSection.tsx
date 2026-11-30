import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Edit3,
  FileUp,
  Loader2,
  MessageCircle,
  Printer,
  Trash2,
  UserPlus,
} from 'lucide-react';
import {
  SCHOOL_CONFIG,
  buildWhatsAppUrl,
  getEnabledGradeOptions,
} from '@/src/config/schoolConfig';
import {
  type ApplicationPayload,
  type ApplicationResult,
  type UploadedDocMeta,
  clearApplicationDraft,
  loadApplicationDraft,
  saveApplicationDraft,
  submitApplication,
} from '@/src/lib/submitApplication';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { Stepper, type StepItem } from '@/src/components/ui/Stepper';
import { FormField, inputBaseClass } from '@/src/components/ui/FormField';
import { Button } from '@/src/components/ui/Button';

interface ApplicationFormSectionProps {
  preselectedGrade?: string;
}

const STEPS: StepItem[] = [
  { id: 0, title: 'Learner' },
  { id: 1, title: 'Guardian' },
  { id: 2, title: 'Interview' },
  { id: 3, title: 'Documents' },
  { id: 4, title: 'Review' },
];

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME_TYPES = [
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/jpg',
];

function createInitialForm(defaultGrade: string): ApplicationPayload {
  return {
    learnerFullName: '',
    dateOfBirth: '',
    gender: '',
    gradeApplyingFor: defaultGrade,
    previousSchool: '',
    lastGradeCompleted: '',
    languagesSpoken: '',
    medicalOrLearningNotes: '',

    parentFullName: '',
    relationship: '',
    phone: '',
    whatsappSameAsPhone: true,
    whatsappNumber: '',
    email: '',
    residentialAddress: '',
    occupation: '',
    hasSecondGuardian: false,
    secondGuardianName: '',
    secondGuardianRelationship: '',
    secondGuardianPhone: '',

    enrolmentType: 'Day',
    transportNeeded: 'No',
    preferredIntakeTerm: 'Term 1 (January 2027)',
    referralSource: '',
    preferredVisitDate: '',
    preferredInterviewSlot: 'Morning (8:30 am – 11:00 am)',
    interviewMode: 'In-Person Campus Interview (Konate)',
    interviewNotes: '',

    documents: {
      birthCertificate: null,
      reportCard: null,
      passportPhoto: null,
    },

    accuracyConfirmed: false,
    privacyAccepted: false,
  };
}

export const ApplicationFormSection: React.FC<ApplicationFormSectionProps> = ({
  preselectedGrade,
}) => {
  const gradeOptions = getEnabledGradeOptions();
  const defaultGrade = gradeOptions[0] ?? 'PP1';

  const [step, setStep] = useState<number>(0);
  const [form, setForm] = useState<ApplicationPayload>(() => {
    const draft = loadApplicationDraft();
    if (draft) {
      return {
        ...createInitialForm(defaultGrade),
        ...draft.data,
        documents: {
          birthCertificate: draft.data.documents?.birthCertificate ?? null,
          reportCard: draft.data.documents?.reportCard ?? null,
          passportPhoto: draft.data.documents?.passportPhoto ?? null,
        },
      };
    }
    return createInitialForm(defaultGrade);
  });

  const [draftRestored, setDraftRestored] = useState<boolean>(() => {
    const draft = loadApplicationDraft();
    if (draft && draft.step > 0 && draft.step < 5) {
      return true;
    }
    return false;
  });

  useEffect(() => {
    const draft = loadApplicationDraft();
    if (draft && typeof draft.step === 'number' && draft.step >= 0 && draft.step <= 4) {
      setStep(draft.step);
    }
  }, []);

  useEffect(() => {
    if (preselectedGrade && gradeOptions.includes(preselectedGrade)) {
      setForm((prev) => ({ ...prev, gradeApplyingFor: preselectedGrade }));
    }
  }, [preselectedGrade]);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [docErrors, setDocErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [result, setResult] = useState<ApplicationResult | null>(null);

  useEffect(() => {
    if (!result) {
      saveApplicationDraft(step, form);
    }
  }, [step, form, result]);

  const updateField = <K extends keyof ApplicationPayload>(
    key: K,
    value: ApplicationPayload[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key as string]) return prev;
      const next = { ...prev };
      delete next[key as string];
      return next;
    });
  };

  const validateStep = (targetStep: number): boolean => {
    const nextErrors: Record<string, string> = {};

    if (targetStep === 0) {
      if (!form.learnerFullName.trim()) {
        nextErrors.learnerFullName = 'Please enter the learner’s full name.';
      }
      if (!form.dateOfBirth) {
        nextErrors.dateOfBirth = 'Please select a date of birth.';
      }
      if (!form.gender) {
        nextErrors.gender = 'Please select gender.';
      }
      if (!form.gradeApplyingFor) {
        nextErrors.gradeApplyingFor = 'Please choose the grade applying for.';
      }
      if (!form.languagesSpoken.trim()) {
        nextErrors.languagesSpoken = 'Please list languages spoken by the learner.';
      }
    }

    if (targetStep === 1) {
      if (!form.parentFullName.trim()) {
        nextErrors.parentFullName = 'Please enter the parent or guardian full name.';
      }
      if (!form.relationship) {
        nextErrors.relationship = 'Please select your relationship to the learner.';
      }
      const cleanPhone = form.phone.replace(/\s+/g, '');
      if (!cleanPhone || !/^\+?\d{9,15}$/.test(cleanPhone)) {
        nextErrors.phone = 'Enter a valid Kenyan or international phone number (e.g. 0700470081).';
      }
      if (!form.whatsappSameAsPhone) {
        const cleanWa = form.whatsappNumber.replace(/\s+/g, '');
        if (!cleanWa || !/^\+?\d{9,15}$/.test(cleanWa)) {
          nextErrors.whatsappNumber = 'Enter a valid WhatsApp number.';
        }
      }
      if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        nextErrors.email = 'Please enter a valid email address.';
      }
      if (!form.residentialAddress.trim()) {
        nextErrors.residentialAddress = 'Please enter your residential area or address.';
      }
    }

    if (targetStep === 2) {
      if (!form.preferredIntakeTerm) {
        nextErrors.preferredIntakeTerm = 'Please select your preferred intake term.';
      }
      if (!form.referralSource) {
        nextErrors.referralSource = 'Please tell us how you heard about Royal Metropolis.';
      }
    }

    if (targetStep === 4) {
      if (!form.accuracyConfirmed) {
        nextErrors.accuracyConfirmed = 'Please confirm that the information provided is accurate.';
      }
      if (!form.privacyAccepted) {
        nextErrors.privacyAccepted = 'Please accept the data-privacy consent to submit.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(s + 1, STEPS.length - 1));
    }
  };

  const handleBack = () => {
    setErrors({});
    setStep((s) => Math.max(s - 1, 0));
  };

  const handleFileChange = (
    docKey: keyof ApplicationPayload['documents'],
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const extOk = /\.(pdf|jpe?g|png)$/i.test(file.name);
    const mimeOk = ALLOWED_MIME_TYPES.includes(file.type) || extOk;

    if (!mimeOk) {
      setDocErrors((prev) => ({
        ...prev,
        [docKey]: 'Accepted formats: PDF, JPG, or PNG.',
      }));
      e.target.value = '';
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      setDocErrors((prev) => ({
        ...prev,
        [docKey]: 'File must be 5 MB or smaller.',
      }));
      e.target.value = '';
      return;
    }

    setDocErrors((prev) => {
      const next = { ...prev };
      delete next[docKey];
      return next;
    });

    const meta: UploadedDocMeta = {
      name: file.name,
      size: file.size,
      type: file.type,
    };

    setForm((prev) => ({
      ...prev,
      documents: {
        ...prev.documents,
        [docKey]: meta,
      },
    }));
  };

  const removeDoc = (docKey: keyof ApplicationPayload['documents']) => {
    setForm((prev) => ({
      ...prev,
      documents: {
        ...prev.documents,
        [docKey]: null,
      },
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(4)) return;

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const payloadToSend: ApplicationPayload = {
        ...form,
        whatsappNumber: form.whatsappSameAsPhone ? form.phone : form.whatsappNumber,
        enrolmentType: SCHOOL_CONFIG.BOARDING_OFFERED ? form.enrolmentType : 'Day',
      };
      const res = await submitApplication(payloadToSend);
      clearApplicationDraft();
      setResult(res);
    } catch {
      setSubmitError(
        'We could not submit right now. Please try again or reach our admissions team on WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    clearApplicationDraft();
    setForm(createInitialForm(defaultGrade));
    setStep(0);
    setErrors({});
    setDocErrors({});
    setResult(null);
    setDraftRestored(false);
  };

  const resolvedWhatsApp = form.whatsappSameAsPhone
    ? form.phone
    : form.whatsappNumber;

  return (
    <section id="apply" className="py-20 sm:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Online Admission Application"
          title="Apply to Royal Metropolis"
          subtitle="Complete the five brief steps below. Your progress saves automatically in this browser so you can return at any time."
          align="center"
        />

        {result ? (
          <div className="mt-12 rounded-xl bg-[#F6FAF8] border border-[#DCE8E2] p-8 sm:p-10 text-center shadow-[0_14px_38px_-14px_rgba(7,27,58,0.12)]">
            <div className="mx-auto w-14 h-14 rounded-full bg-[#6CCB3F] text-[#071B3A] flex items-center justify-center mb-5">
              <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
            </div>

            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0E8A8F]">
              Application Received
            </p>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#071B3A]">
              Thank you. Our admissions team will contact you within 24 hours.
            </h3>

            <div className="mt-6 inline-block rounded-xl bg-white border border-[#DCE8E2] px-6 py-4">
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#475870]">
                Application Reference Number
              </span>
              <span className="mt-1 block font-display text-2xl font-extrabold text-[#0A2A6B] tabular-nums">
                {result.referenceNumber}
              </span>
            </div>

            <div className="mt-6 max-w-lg mx-auto text-sm text-[#3C4B62] space-y-1">
              <p>
                <strong>Learner:</strong> {form.learnerFullName} ({form.gradeApplyingFor}
                {SCHOOL_CONFIG.BOARDING_OFFERED ? ` · ${form.enrolmentType}` : ''})
              </p>
              <p>
                <strong>Parent / Guardian:</strong> {form.parentFullName} ({form.phone})
              </p>
              <p>
                <strong>Student Interview:</strong>{' '}
                {form.preferredVisitDate || 'Date to be confirmed'} ·{' '}
                {form.preferredInterviewSlot} ({form.interviewMode})
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 no-print">
              <Button
                type="button"
                variant="outline-navy"
                onClick={() => window.print()}
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                Print / save a copy
              </Button>

              <Button
                href={buildWhatsAppUrl(
                  SCHOOL_CONFIG.contact.whatsappNumber,
                  `Hello Royal Metropolis, I have submitted an admission application for ${form.learnerFullName} (${form.gradeApplyingFor}). Reference number: ${result.referenceNumber}. Preferred student interview: ${form.preferredVisitDate || 'To be confirmed'} (${form.preferredInterviewSlot}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary-green"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Message School on WhatsApp
              </Button>
            </div>

            <div className="mt-6 no-print">
              <button
                type="button"
                onClick={handleReset}
                className="text-xs font-semibold text-[#475870] hover:text-[#0A2A6B] underline cursor-pointer"
              >
                Submit another application
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-10 rounded-xl bg-[#F6FAF8] border border-[#DCE8E2] p-6 sm:p-8 lg:p-10 shadow-[0_14px_40px_-16px_rgba(7,27,58,0.12)]"
          >
            {/* Student Interview Information Banner */}
            <div className="mb-6 rounded-xl bg-white border border-[#DCE8E2] p-4 sm:p-5">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#0E8A8F]">
                Student Interview & Placement Assessment
              </p>
              <p className="mt-1 text-sm text-[#314158] leading-relaxed">
                Every applicant attends a friendly, age-appropriate{' '}
                <strong className="text-[#071B3A]">Student Interview</strong>{' '}
                (oral interaction &amp; readiness check for Pre-Primary; English,
                Kiswahili &amp; Mathematics placement assessment for Primary and
                Junior School) held Monday–Friday (8:00 am–3:30 pm) and
                Saturday mornings (8:30 am–12:00 pm) at Konate campus. Please
                bring a birth certificate copy and previous school report card
                where applicable.
              </p>
            </div>

            {draftRestored && (
              <div className="mb-6 rounded-lg bg-white border border-[#DCE8E2] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#314158]">
                <span>Your saved application draft has been restored.</span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="font-semibold text-[#0A2A6B] hover:underline cursor-pointer"
                >
                  Start fresh
                </button>
              </div>
            )}

            <Stepper
              steps={STEPS}
              currentStep={step}
              onStepSelect={(target) => {
                if (target < step) setStep(target);
              }}
            />

            {/* STEP 1: LEARNER DETAILS */}
            {step === 0 && (
              <div className="space-y-5">
                <h3 className="font-display text-xl font-bold text-[#071B3A]">
                  1. Learner Details
                </h3>

                <div className="grid sm:grid-cols-2 gap-5">
                  <FormField
                    id="learnerFullName"
                    label="Learner Full Name"
                    required
                    error={errors.learnerFullName}
                    className="sm:col-span-2"
                  >
                    <input
                      id="learnerFullName"
                      type="text"
                      value={form.learnerFullName}
                      onChange={(e) => updateField('learnerFullName', e.target.value)}
                      placeholder="e.g. Faith Achieng"
                      aria-invalid={Boolean(errors.learnerFullName)}
                      className={inputBaseClass}
                    />
                  </FormField>

                  <FormField
                    id="dateOfBirth"
                    label="Date of Birth"
                    required
                    error={errors.dateOfBirth}
                  >
                    <input
                      id="dateOfBirth"
                      type="date"
                      value={form.dateOfBirth}
                      onChange={(e) => updateField('dateOfBirth', e.target.value)}
                      aria-invalid={Boolean(errors.dateOfBirth)}
                      className={inputBaseClass}
                    />
                  </FormField>

                  <FormField
                    id="gender"
                    label="Gender"
                    required
                    error={errors.gender}
                  >
                    <select
                      id="gender"
                      value={form.gender}
                      onChange={(e) => updateField('gender', e.target.value)}
                      aria-invalid={Boolean(errors.gender)}
                      className={inputBaseClass}
                    >
                      <option value="">Select gender</option>
                      <option value="Female">Female</option>
                      <option value="Male">Male</option>
                    </select>
                  </FormField>

                  <FormField
                    id="gradeApplyingFor"
                    label="Grade Applying For"
                    required
                    error={errors.gradeApplyingFor}
                  >
                    <select
                      id="gradeApplyingFor"
                      value={form.gradeApplyingFor}
                      onChange={(e) => updateField('gradeApplyingFor', e.target.value)}
                      aria-invalid={Boolean(errors.gradeApplyingFor)}
                      className={inputBaseClass}
                    >
                      {gradeOptions.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </FormField>

                  <FormField
                    id="languagesSpoken"
                    label="Languages Spoken"
                    required
                    error={errors.languagesSpoken}
                  >
                    <input
                      id="languagesSpoken"
                      type="text"
                      value={form.languagesSpoken}
                      onChange={(e) => updateField('languagesSpoken', e.target.value)}
                      placeholder="e.g. English, Kiswahili"
                      aria-invalid={Boolean(errors.languagesSpoken)}
                      className={inputBaseClass}
                    />
                  </FormField>

                  <FormField
                    id="previousSchool"
                    label="Current or Previous School"
                    hint="Leave blank if joining Pre-Primary for the first time."
                  >
                    <input
                      id="previousSchool"
                      type="text"
                      value={form.previousSchool}
                      onChange={(e) => updateField('previousSchool', e.target.value)}
                      placeholder="Name of current school"
                      className={inputBaseClass}
                    />
                  </FormField>

                  <FormField
                    id="lastGradeCompleted"
                    label="Last Grade Completed"
                  >
                    <input
                      id="lastGradeCompleted"
                      type="text"
                      value={form.lastGradeCompleted}
                      onChange={(e) =>
                        updateField('lastGradeCompleted', e.target.value)
                      }
                      placeholder="e.g. Grade 4 or None"
                      className={inputBaseClass}
                    />
                  </FormField>

                  <FormField
                    id="medicalOrLearningNotes"
                    label="Medical, Dietary, or Learning Support Notes (Optional)"
                    className="sm:col-span-2"
                  >
                    <textarea
                      id="medicalOrLearningNotes"
                      rows={3}
                      value={form.medicalOrLearningNotes}
                      onChange={(e) =>
                        updateField('medicalOrLearningNotes', e.target.value)
                      }
                      placeholder="Allergies, medication, or learning accommodations our teachers should know about"
                      className={inputBaseClass}
                    />
                  </FormField>
                </div>
              </div>
            )}

            {/* STEP 2: PARENT / GUARDIAN DETAILS */}
            {step === 1 && (
              <div className="space-y-5">
                <h3 className="font-display text-xl font-bold text-[#071B3A]">
                  2. Parent or Guardian Details
                </h3>

                <div className="grid sm:grid-cols-2 gap-5">
                  <FormField
                    id="parentFullName"
                    label="Full Name"
                    required
                    error={errors.parentFullName}
                  >
                    <input
                      id="parentFullName"
                      type="text"
                      value={form.parentFullName}
                      onChange={(e) => updateField('parentFullName', e.target.value)}
                      placeholder="e.g. Peter Kamau"
                      aria-invalid={Boolean(errors.parentFullName)}
                      className={inputBaseClass}
                    />
                  </FormField>

                  <FormField
                    id="relationship"
                    label="Relationship to Learner"
                    required
                    error={errors.relationship}
                  >
                    <select
                      id="relationship"
                      value={form.relationship}
                      onChange={(e) => updateField('relationship', e.target.value)}
                      aria-invalid={Boolean(errors.relationship)}
                      className={inputBaseClass}
                    >
                      <option value="">Select relationship</option>
                      <option value="Mother">Mother</option>
                      <option value="Father">Father</option>
                      <option value="Guardian">Legal Guardian</option>
                      <option value="Relative">Other Relative</option>
                    </select>
                  </FormField>

                  <FormField
                    id="phone"
                    label="Phone Number"
                    required
                    error={errors.phone}
                  >
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="e.g. 0712 345 678"
                      aria-invalid={Boolean(errors.phone)}
                      className={inputBaseClass}
                    />
                  </FormField>

                  <div>
                    <FormField
                      id="whatsappNumber"
                      label="WhatsApp Number"
                      required={!form.whatsappSameAsPhone}
                      error={errors.whatsappNumber}
                    >
                      <input
                        id="whatsappNumber"
                        type="tel"
                        disabled={form.whatsappSameAsPhone}
                        value={
                          form.whatsappSameAsPhone ? form.phone : form.whatsappNumber
                        }
                        onChange={(e) =>
                          updateField('whatsappNumber', e.target.value)
                        }
                        placeholder="e.g. 0712 345 678"
                        aria-invalid={Boolean(errors.whatsappNumber)}
                        className={[
                          inputBaseClass,
                          form.whatsappSameAsPhone
                            ? 'bg-[#EEF5F1] text-[#475870]'
                            : '',
                        ].join(' ')}
                      />
                    </FormField>

                    <label className="mt-2 inline-flex items-center gap-2 text-xs font-medium text-[#314158] cursor-pointer min-h-[32px]">
                      <input
                        type="checkbox"
                        checked={form.whatsappSameAsPhone}
                        onChange={(e) =>
                          updateField('whatsappSameAsPhone', e.target.checked)
                        }
                        className="w-4 h-4 rounded border-[#C6DCD1] text-[#0E8A8F] focus:ring-[#0E8A8F]"
                      />
                      <span>Same as phone number</span>
                    </label>
                  </div>

                  <FormField
                    id="email"
                    label="Email Address"
                    required
                    error={errors.email}
                  >
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="parent@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className={inputBaseClass}
                    />
                  </FormField>

                  <FormField
                    id="occupation"
                    label="Occupation (Optional)"
                  >
                    <input
                      id="occupation"
                      type="text"
                      value={form.occupation}
                      onChange={(e) => updateField('occupation', e.target.value)}
                      placeholder="e.g. Educator, Business Owner"
                      className={inputBaseClass}
                    />
                  </FormField>

                  <FormField
                    id="residentialAddress"
                    label="Residential Address / Estate"
                    required
                    error={errors.residentialAddress}
                    className="sm:col-span-2"
                  >
                    <input
                      id="residentialAddress"
                      type="text"
                      value={form.residentialAddress}
                      onChange={(e) =>
                        updateField('residentialAddress', e.target.value)
                      }
                      placeholder="e.g. Konate, Bungoma County"
                      aria-invalid={Boolean(errors.residentialAddress)}
                      className={inputBaseClass}
                    />
                  </FormField>
                </div>

                {/* Optional Second Guardian */}
                <div className="pt-3 border-t border-[#DCE8E2]">
                  <button
                    type="button"
                    onClick={() =>
                      updateField('hasSecondGuardian', !form.hasSecondGuardian)
                    }
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2A6B] hover:text-[#0E8A8F] min-h-[44px] cursor-pointer"
                  >
                    <UserPlus className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {form.hasSecondGuardian
                        ? 'Remove second guardian'
                        : 'Add optional second parent / emergency contact'}
                    </span>
                  </button>

                  {form.hasSecondGuardian && (
                    <div className="mt-4 grid sm:grid-cols-3 gap-4">
                      <FormField
                        id="secondGuardianName"
                        label="Second Guardian Name"
                      >
                        <input
                          id="secondGuardianName"
                          type="text"
                          value={form.secondGuardianName}
                          onChange={(e) =>
                            updateField('secondGuardianName', e.target.value)
                          }
                          className={inputBaseClass}
                        />
                      </FormField>
                      <FormField
                        id="secondGuardianRelationship"
                        label="Relationship"
                      >
                        <input
                          id="secondGuardianRelationship"
                          type="text"
                          value={form.secondGuardianRelationship}
                          onChange={(e) =>
                            updateField('secondGuardianRelationship', e.target.value)
                          }
                          placeholder="e.g. Father, Aunt"
                          className={inputBaseClass}
                        />
                      </FormField>
                      <FormField id="secondGuardianPhone" label="Phone Number">
                        <input
                          id="secondGuardianPhone"
                          type="tel"
                          value={form.secondGuardianPhone}
                          onChange={(e) =>
                            updateField('secondGuardianPhone', e.target.value)
                          }
                          className={inputBaseClass}
                        />
                      </FormField>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* STEP 3: ENROLMENT & STUDENT INTERVIEW */}
            {step === 2 && (
              <div className="space-y-5">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#071B3A]">
                    3. Enrolment &amp; Student Interview Scheduling
                  </h3>
                  <p className="mt-1 text-sm text-[#475870]">
                    Select your learning option and preferred date/time for the
                    learner’s placement interview.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  {SCHOOL_CONFIG.BOARDING_OFFERED && (
                    <div className="sm:col-span-2">
                      <span className="block text-sm font-semibold text-[#071B3A] mb-2">
                        Programme Option
                      </span>
                      <div className="grid grid-cols-2 gap-3">
                        {(['Day', 'Boarding'] as const).map((option) => {
                          const active = form.enrolmentType === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => updateField('enrolmentType', option)}
                              className={[
                                'min-h-[48px] rounded-xl border px-4 py-3 text-sm font-semibold text-left transition-all cursor-pointer',
                                active
                                  ? 'border-[#0A2A6B] bg-[#0A2A6B]/8 text-[#0A2A6B]'
                                  : 'border-[#DCE8E2] bg-white text-[#314158] hover:border-[#9EB7AC]',
                              ].join(' ')}
                            >
                              {option} Scholar
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <FormField id="transportNeeded" label="School Bus Transport Needed">
                    <select
                      id="transportNeeded"
                      value={form.transportNeeded}
                      onChange={(e) =>
                        updateField(
                          'transportNeeded',
                          e.target.value as 'Yes' | 'No'
                        )
                      }
                      className={inputBaseClass}
                    >
                      <option value="No">No — Private drop-off / Boarding</option>
                      <option value="Yes">Yes — Request school bus route</option>
                    </select>
                  </FormField>

                  <FormField
                    id="preferredIntakeTerm"
                    label="Preferred Intake Term"
                    required
                    error={errors.preferredIntakeTerm}
                  >
                    <select
                      id="preferredIntakeTerm"
                      value={form.preferredIntakeTerm}
                      onChange={(e) =>
                        updateField('preferredIntakeTerm', e.target.value)
                      }
                      aria-invalid={Boolean(errors.preferredIntakeTerm)}
                      className={inputBaseClass}
                    >
                      <option value="Term 1 (January 2027)">Term 1 (January 2027)</option>
                      <option value="Term 2 (May 2027)">Term 2 (May 2027)</option>
                      <option value="Term 3 (September 2027)">
                        Term 3 (September 2027)
                      </option>
                      <option value="Immediate / Mid-Term Transfer">
                        Immediate / Mid-Term Transfer
                      </option>
                    </select>
                  </FormField>

                  <FormField
                    id="preferredVisitDate"
                    label="Preferred Student Interview Date (Optional)"
                    hint="Monday to Saturday; admissions will confirm your slot."
                  >
                    <input
                      id="preferredVisitDate"
                      type="date"
                      value={form.preferredVisitDate}
                      onChange={(e) =>
                        updateField('preferredVisitDate', e.target.value)
                      }
                      className={inputBaseClass}
                    />
                  </FormField>

                  <FormField
                    id="preferredInterviewSlot"
                    label="Preferred Interview Time Slot"
                  >
                    <select
                      id="preferredInterviewSlot"
                      value={form.preferredInterviewSlot}
                      onChange={(e) =>
                        updateField('preferredInterviewSlot', e.target.value)
                      }
                      className={inputBaseClass}
                    >
                      <option value="Morning (8:30 am – 11:00 am)">
                        Morning (8:30 am – 11:00 am)
                      </option>
                      <option value="Midday (11:30 am – 1:30 pm)">
                        Midday (11:30 am – 1:30 pm)
                      </option>
                      <option value="Afternoon (2:00 pm – 3:30 pm)">
                        Afternoon (2:00 pm – 3:30 pm)
                      </option>
                      <option value="Saturday Morning (8:30 am – 12:00 pm)">
                        Saturday Morning (8:30 am – 12:00 pm)
                      </option>
                    </select>
                  </FormField>

                  <FormField
                    id="interviewMode"
                    label="Student Interview Format"
                  >
                    <select
                      id="interviewMode"
                      value={form.interviewMode}
                      onChange={(e) =>
                        updateField('interviewMode', e.target.value)
                      }
                      className={inputBaseClass}
                    >
                      <option value="In-Person Campus Interview (Konate)">
                        In-Person Campus Interview &amp; Placement (Konate)
                      </option>
                      <option value="Oral Readiness Assessment (Pre-Primary)">
                        Oral Readiness Chat (Pre-Primary PP1–PP2)
                      </option>
                      <option value="Phone Pre-Screening + Campus Interview">
                        Phone Pre-Screening Followed by Campus Interview
                      </option>
                    </select>
                  </FormField>

                  <FormField
                    id="referralSource"
                    label="How Did You Hear About Us"
                    required
                    error={errors.referralSource}
                  >
                    <select
                      id="referralSource"
                      value={form.referralSource}
                      onChange={(e) => updateField('referralSource', e.target.value)}
                      aria-invalid={Boolean(errors.referralSource)}
                      className={inputBaseClass}
                    >
                      <option value="">Select an option</option>
                      <option value="Parent / Friend Referral">
                        Parent or Friend Referral
                      </option>
                      <option value="School Bus / Signage">
                        Saw Royal Metropolis Bus or Campus
                      </option>
                      <option value="Social Media">Social Media</option>
                      <option value="Community / Church">Community / Local Event</option>
                      <option value="Online Search">Google / Online Search</option>
                    </select>
                  </FormField>

                  <FormField
                    id="interviewNotes"
                    label="Student Interview Readiness / Notes (Optional)"
                    className="sm:col-span-2"
                  >
                    <textarea
                      id="interviewNotes"
                      rows={2}
                      value={form.interviewNotes}
                      onChange={(e) =>
                        updateField('interviewNotes', e.target.value)
                      }
                      placeholder="e.g. Learner's strongest subjects, co-curricular interests, or comfort needs during the interview"
                      className={inputBaseClass}
                    />
                  </FormField>
                </div>
              </div>
            )}

            {/* STEP 4: DOCUMENTS */}
            {step === 3 && (
              <div className="space-y-5">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#071B3A]">
                    4. Supporting Documents (Optional)
                  </h3>
                  <p className="mt-1 text-sm text-[#475870]">
                    You may attach copies now (PDF, JPG, or PNG, max 5 MB each) or
                    bring physical copies on assessment day.
                  </p>
                </div>

                {(
                  [
                    {
                      key: 'birthCertificate',
                      label: 'Learner Birth Certificate',
                    },
                    {
                      key: 'reportCard',
                      label: 'Last School Report Card / Assessment Record',
                    },
                    {
                      key: 'passportPhoto',
                      label: 'Recent Passport Photograph',
                    },
                  ] as const
                ).map(({ key, label }) => {
                  const uploaded = form.documents[key];
                  const err = docErrors[key];
                  return (
                    <div
                      key={key}
                      className="rounded-xl bg-white border border-[#DCE8E2] p-4 sm:p-5"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <p className="text-sm font-semibold text-[#071B3A]">
                            {label}
                          </p>
                          {uploaded ? (
                            <p className="mt-1 text-xs font-medium text-[#287D19]">
                              Selected: {uploaded.name} (
                              {(uploaded.size / 1024).toFixed(0)} KB)
                            </p>
                          ) : (
                            <p className="mt-0.5 text-xs text-[#5C6F87]">
                              Optional · PDF, JPG, or PNG up to 5 MB
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {uploaded ? (
                            <button
                              type="button"
                              onClick={() => removeDoc(key)}
                              className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-lg border border-[#E6C5C5] text-xs font-semibold text-[#B71C1C] hover:bg-[#FFF5F5] cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" aria-hidden="true" />
                              <span>Remove</span>
                            </button>
                          ) : (
                            <label className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-lg border border-[#0A2A6B]/25 text-xs font-semibold text-[#0A2A6B] hover:bg-[#F0F7F4] cursor-pointer transition-colors">
                              <FileUp className="w-4 h-4" aria-hidden="true" />
                              <span>Choose File</span>
                              <input
                                type="file"
                                accept=".pdf,.jpg,.jpeg,.png"
                                onChange={(e) => handleFileChange(key, e)}
                                className="sr-only"
                              />
                            </label>
                          )}
                        </div>
                      </div>

                      {err && (
                        <p role="alert" className="mt-2 text-xs font-medium text-[#C62828]">
                          {err}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* STEP 5: REVIEW & SUBMIT */}
            {step === 4 && (
              <div className="space-y-6">
                <h3 className="font-display text-xl font-bold text-[#071B3A]">
                  5. Review & Submit
                </h3>

                {/* Summary Cards */}
                <div className="space-y-4">
                  <div className="rounded-xl bg-white border border-[#DCE8E2] p-5">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-display font-bold text-sm uppercase tracking-wider text-[#0E8A8F]">
                        Learner Details
                      </h4>
                      <button
                        type="button"
                        onClick={() => setStep(0)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A2A6B] hover:underline cursor-pointer min-h-[36px]"
                      >
                        <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Edit</span>
                      </button>
                    </div>
                    <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
                      <div>
                        <dt className="text-xs text-[#5C6F87]">Full Name</dt>
                        <dd className="font-semibold text-[#071B3A]">{form.learnerFullName}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#5C6F87]">Date of Birth & Gender</dt>
                        <dd className="font-semibold text-[#071B3A]">
                          {form.dateOfBirth} · {form.gender}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#5C6F87]">Grade Applying For</dt>
                        <dd className="font-semibold text-[#071B3A]">{form.gradeApplyingFor}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#5C6F87]">Languages</dt>
                        <dd className="font-semibold text-[#071B3A]">{form.languagesSpoken}</dd>
                      </div>
                      {form.previousSchool && (
                        <div className="sm:col-span-2">
                          <dt className="text-xs text-[#5C6F87]">Previous School</dt>
                          <dd className="font-semibold text-[#071B3A]">
                            {form.previousSchool}
                            {form.lastGradeCompleted ? ` (${form.lastGradeCompleted})` : ''}
                          </dd>
                        </div>
                      )}
                    </dl>
                  </div>

                  <div className="rounded-xl bg-white border border-[#DCE8E2] p-5">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-display font-bold text-sm uppercase tracking-wider text-[#0E8A8F]">
                        Parent / Guardian
                      </h4>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A2A6B] hover:underline cursor-pointer min-h-[36px]"
                      >
                        <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Edit</span>
                      </button>
                    </div>
                    <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
                      <div>
                        <dt className="text-xs text-[#5C6F87]">Name & Relationship</dt>
                        <dd className="font-semibold text-[#071B3A]">
                          {form.parentFullName} ({form.relationship})
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#5C6F87]">Phone / WhatsApp</dt>
                        <dd className="font-semibold text-[#071B3A]">
                          {form.phone} / {resolvedWhatsApp}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#5C6F87]">Email</dt>
                        <dd className="font-semibold text-[#071B3A]">{form.email}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#5C6F87]">Residential Address</dt>
                        <dd className="font-semibold text-[#071B3A]">
                          {form.residentialAddress}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="rounded-xl bg-white border border-[#DCE8E2] p-5">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-display font-bold text-sm uppercase tracking-wider text-[#0E8A8F]">
                        Preferences & Documents
                      </h4>
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A2A6B] hover:underline cursor-pointer min-h-[36px]"
                      >
                        <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Edit</span>
                      </button>
                    </div>
                    <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
                      {SCHOOL_CONFIG.BOARDING_OFFERED && (
                        <div>
                          <dt className="text-xs text-[#5C6F87]">Programme</dt>
                          <dd className="font-semibold text-[#071B3A]">
                            {form.enrolmentType} Scholar
                          </dd>
                        </div>
                      )}
                      <div>
                        <dt className="text-xs text-[#5C6F87]">School Transport</dt>
                        <dd className="font-semibold text-[#071B3A]">{form.transportNeeded}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#5C6F87]">Preferred Intake</dt>
                        <dd className="font-semibold text-[#071B3A]">
                          {form.preferredIntakeTerm}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#5C6F87]">Student Interview Date &amp; Slot</dt>
                        <dd className="font-semibold text-[#071B3A]">
                          {form.preferredVisitDate || 'To be arranged'} ·{' '}
                          {form.preferredInterviewSlot}
                        </dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="text-xs text-[#5C6F87]">Interview Format</dt>
                        <dd className="font-semibold text-[#071B3A]">
                          {form.interviewMode}
                          {form.interviewNotes ? ` — ${form.interviewNotes}` : ''}
                        </dd>
                      </div>
                    </dl>
                    <div className="mt-3 pt-3 border-t border-[#EEF5F1] flex items-center justify-between text-xs text-[#475870]">
                      <span>
                        Attached files:{' '}
                        {[
                          form.documents.birthCertificate?.name,
                          form.documents.reportCard?.name,
                          form.documents.passportPhoto?.name,
                        ]
                          .filter(Boolean)
                          .join(', ') || 'None attached (to be presented on visit)'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="font-semibold text-[#0A2A6B] hover:underline cursor-pointer shrink-0 ml-2"
                      >
                        Edit files
                      </button>
                    </div>
                  </div>
                </div>

                {/* Declaration & Privacy Checkboxes */}
                <div className="space-y-3 pt-2">
                  <div>
                    <label className="flex items-start gap-3 text-sm text-[#0F1B2D] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.accuracyConfirmed}
                        onChange={(e) =>
                          updateField('accuracyConfirmed', e.target.checked)
                        }
                        className="mt-1 w-4 h-4 rounded border-[#C6DCD1] text-[#0E8A8F] focus:ring-[#0E8A8F]"
                      />
                      <span>
                        I confirm the information provided is accurate and complete to the
                        best of my knowledge.
                      </span>
                    </label>
                    {errors.accuracyConfirmed && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#C62828] pl-7">
                        {errors.accuracyConfirmed}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="flex items-start gap-3 text-sm text-[#0F1B2D] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.privacyAccepted}
                        onChange={(e) =>
                          updateField('privacyAccepted', e.target.checked)
                        }
                        className="mt-1 w-4 h-4 rounded border-[#C6DCD1] text-[#0E8A8F] focus:ring-[#0E8A8F]"
                      />
                      <span>
                        I consent to Royal Metropolis using these details strictly for
                        admissions assessment and communication with my family.
                      </span>
                    </label>
                    {errors.privacyAccepted && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#C62828] pl-7">
                        {errors.privacyAccepted}
                      </p>
                    )}
                  </div>
                </div>

                {submitError && (
                  <p role="alert" className="text-sm font-medium text-[#C62828]">
                    {submitError}
                  </p>
                )}
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="mt-8 pt-6 border-t border-[#DCE8E2] flex items-center justify-between gap-4">
              {step > 0 ? (
                <Button type="button" variant="outline-navy" onClick={handleBack}>
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Back</span>
                </Button>
              ) : (
                <div />
              )}

              {step < STEPS.length - 1 ? (
                <Button type="button" variant="gradient" onClick={handleNext}>
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              ) : (
                <Button
                  type="submit"
                  variant="primary-green"
                  size="lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <span>Submit Application</span>
                  )}
                </Button>
              )}
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
