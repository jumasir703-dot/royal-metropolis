import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { SCHOOL_CONFIG } from '@/src/config/schoolConfig';

export type LegalDocType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  docType: LegalDocType;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ docType, onClose }) => {
  useEffect(() => {
    if (!docType) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [docType, onClose]);

  if (!docType) return null;

  const isPrivacy = docType === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071B3A]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] flex flex-col rounded-xl bg-white border border-[#DCE8E2] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#DCE8E2]">
          <h3
            id="legal-modal-title"
            className="font-display font-bold text-lg text-[#071B3A]"
          >
            {isPrivacy ? 'Privacy Policy' : 'Terms of Use'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal notice"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#3C4B62] hover:bg-[#F0F7F4] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4 text-sm sm:text-[15px] leading-[1.7] text-[#3C4B62]">
          {isPrivacy ? (
            <>
              <p>
                <strong>Royal Metropolis</strong> ({SCHOOL_CONFIG.identity.location})
                respects the privacy of every family, learner, and guardian.
                Information submitted through our online Admission Application is
                collected solely to evaluate learner placement, arrange campus
                visits, and communicate admission decisions.
              </p>
              <p>
                Details entered in the multi-step form (including learner details,
                guardian contact numbers, and optional document metadata) are saved
                locally in your browser while you complete the form so your
                progress is not lost. Upon submission, applicant data is forwarded
                only to authorized admissions personnel via{' '}
                <span className="font-medium text-[#071B3A]">
                  {SCHOOL_CONFIG.contact.email}
                </span>
                .
              </p>
              <p>
                We never sell, rent, or share parent or learner records with third
                parties for marketing. Parents may request updates or deletion of
                application records at any time by writing to our Admissions Office.
              </p>
            </>
          ) : (
            <>
              <p>
                By accessing the <strong>Royal Metropolis</strong> website, you
                agree to use our online enquiry and admissions tools responsibly and
                provide accurate learner and guardian information.
              </p>
              <p>
                Submitting an online application registers interest and initiates
                an assessment and campus visit schedule; formal enrolment is
                confirmed upon completion of learner assessment, verification of
                official documents, and issuance of an official admission letter.
              </p>
              <p>
                Term dates, fee schedules, and bus routes published on this site are
                subject to official updates issued by the School Management in
                Konate, Kenya.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
