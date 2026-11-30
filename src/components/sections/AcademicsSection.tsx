import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  CheckCircle2,
  ArrowRight,
  Cpu,
  MessageSquareText,
  Palette,
  Trophy,
} from 'lucide-react';
import {
  SCHOOL_CONFIG,
  getEnabledAcademicStages,
  type StageKey,
} from '@/src/config/schoolConfig';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { PlaceholderTag } from '@/src/components/ui/PlaceholderTag';
import { FeatureCard } from '@/src/components/ui/FeatureCard';

interface AcademicsSectionProps {
  onSelectGradeForApply: (firstGrade: string) => void;
}

const PILLAR_ICONS = [
  <Cpu className="w-5 h-5" key="sci" />,
  <MessageSquareText className="w-5 h-5" key="lang" />,
  <Palette className="w-5 h-5" key="art" />,
  <Trophy className="w-5 h-5" key="sport" />,
];

export const AcademicsSection: React.FC<AcademicsSectionProps> = ({
  onSelectGradeForApply,
}) => {
  const stages = getEnabledAcademicStages();
  const [activeKey, setActiveKey] = useState<StageKey>(
    stages[0]?.key ?? 'pre-primary'
  );
  const shouldReduceMotion = useReducedMotion();

  const currentStage = stages.find((s) => s.key === activeKey) ?? stages[0];

  return (
    <section id="academics" className="py-20 sm:py-24 bg-[#F6FAF8] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#43B02A]/8 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow={SCHOOL_CONFIG.academics.eyebrow}
            title={SCHOOL_CONFIG.academics.title}
            subtitle={SCHOOL_CONFIG.academics.intro}
          />
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#0A2A6B] shrink-0">
            {SCHOOL_CONFIG.CURRICULUM_LABEL}
          </p>
        </div>

        {/* Stage Tabs */}
        {stages.length > 0 && currentStage && (
          <div className="mt-10">
            <div
              role="tablist"
              aria-label="Academic Stages"
              className="inline-flex flex-wrap gap-2 p-1.5 rounded-xl bg-white border border-[#DCE8E2]"
            >
              {stages.map((stage) => {
                const isSelected = stage.key === currentStage.key;
                return (
                  <button
                    key={stage.key}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setActiveKey(stage.key)}
                    className={[
                      'min-h-[44px] px-4 sm:px-5 py-2 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer',
                      isSelected
                        ? 'rm-gradient text-white shadow-sm'
                        : 'text-[#314158] hover:text-[#071B3A] hover:bg-[#F0F7F4]',
                    ].join(' ')}
                  >
                    <span>{stage.label}</span>
                    <span
                      className={[
                        'ml-1.5 text-xs font-normal',
                        isSelected ? 'text-white/95' : 'text-[#5C6F87]',
                      ].join(' ')}
                    >
                      ({stage.gradesLabel})
                    </span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentStage.key}
                role="tabpanel"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="mt-6 rounded-xl bg-white border border-[#DCE8E2] p-6 sm:p-8 lg:p-10 shadow-[0_10px_30px_-14px_rgba(7,27,58,0.1)]"
              >
                <div className="grid lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#0E8A8F]">
                      <span>{currentStage.gradesLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{SCHOOL_CONFIG.CURRICULUM_LABEL}</span>
                      <PlaceholderTag show={currentStage.isPlaceholder} />
                    </div>
                    <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#071B3A]">
                      {currentStage.label}
                    </h3>
                    <p className="mt-3 text-base leading-[1.7] text-[#314158]">
                      {currentStage.description}
                    </p>
                    <p className="mt-4 text-sm font-semibold text-[#0A2A6B]">
                      Core outcome: {currentStage.outcomes}
                    </p>

                    <div className="mt-6">
                      <a
                        href="#apply"
                        onClick={() =>
                          onSelectGradeForApply(currentStage.gradeOptions[0])
                        }
                        className="inline-flex items-center gap-2 font-semibold text-sm text-[#0A2A6B] hover:text-[#0E8A8F] transition-colors min-h-[44px]"
                      >
                        <span>
                          Apply for {currentStage.label} ({currentStage.gradesLabel})
                        </span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-6 bg-[#F6FAF8] rounded-xl border border-[#DCE8E2] p-6">
                    <h4 className="font-display text-sm font-bold uppercase tracking-[0.1em] text-[#071B3A] mb-4">
                      Key Learning Areas
                    </h4>
                    <ul className="space-y-3">
                      {currentStage.learningAreas.map((area) => (
                        <li
                          key={area}
                          className="flex items-start gap-3 text-sm sm:text-[15px] text-[#0F1B2D]"
                        >
                          <CheckCircle2
                            className="w-5 h-5 text-[#43B02A] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {/* 4-Column Curriculum Feature Row */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SCHOOL_CONFIG.academics.pillars.map((pillar, idx) => (
            <FeatureCard
              key={pillar.title}
              icon={PILLAR_ICONS[idx]}
              title={pillar.title}
              description={pillar.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
