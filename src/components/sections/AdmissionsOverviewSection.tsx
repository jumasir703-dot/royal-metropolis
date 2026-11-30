import React from 'react';
import { ArrowDown } from 'lucide-react';
import { SCHOOL_CONFIG } from '@/src/config/schoolConfig';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { Button } from '@/src/components/ui/Button';
import { FeeStructureTabs } from '@/src/components/ui/FeeStructureTabs';

export const AdmissionsOverviewSection: React.FC = () => {
  return (
    <section id="admissions" className="py-20 sm:py-24 bg-[#F6FAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={SCHOOL_CONFIG.admissionsOverview.eyebrow}
          title={SCHOOL_CONFIG.admissionsOverview.title}
          subtitle={SCHOOL_CONFIG.admissionsOverview.subtitle}
          align="center"
        />

        {/* 4-Step Admissions Timeline */}
        <div className="mt-14 relative">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-6 left-[12%] right-[12%] h-[2px] rm-gradient opacity-30"
          />

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 relative">
            {SCHOOL_CONFIG.admissionsOverview.steps.map((step) => (
              <div key={step.number} className="text-center">
                <div className="mx-auto w-12 h-12 rounded-full rm-gradient text-white font-display font-bold text-sm flex items-center justify-center shadow-md">
                  {step.number}
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#071B3A]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.65] text-[#3C4B62]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive 2027 Fee Structure & Official PDF Download */}
        <FeeStructureTabs />

        <div className="mt-10 text-center">
          <Button href="#apply" variant="primary-green" size="lg">
            <span>Start Your Application</span>
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
};
