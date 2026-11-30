import React from 'react';
import {
  Users,
  GraduationCap,
  Shield,
  Heart,
  Layers,
  Building2,
} from 'lucide-react';
import { SCHOOL_CONFIG } from '@/src/config/schoolConfig';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { FeatureCard } from '@/src/components/ui/FeatureCard';
import { StatCounter } from '@/src/components/ui/StatCounter';

const FEATURE_ICONS = [
  <Users className="w-5 h-5" key="users" />,
  <GraduationCap className="w-5 h-5" key="grad" />,
  <Shield className="w-5 h-5" key="shield" />,
  <Heart className="w-5 h-5" key="heart" />,
  <Layers className="w-5 h-5" key="layers" />,
  <Building2 className="w-5 h-5" key="bldg" />,
];

export const WhySection: React.FC = () => {
  return (
    <section className="relative py-20 sm:py-24 rm-gradient text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading
          eyebrow={SCHOOL_CONFIG.whyUs.eyebrow}
          title={SCHOOL_CONFIG.whyUs.title}
          align="center"
          inverted
        />

        {/* 3x2 grid of glass cards */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SCHOOL_CONFIG.whyUs.features.map((feat, idx) => (
            <FeatureCard
              key={feat.title}
              icon={FEATURE_ICONS[idx]}
              title={feat.title}
              description={feat.description}
              variant="glass"
            />
          ))}
        </div>

        {/* Animated Counters */}
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {SCHOOL_CONFIG.whyUs.counters.map((counter) => (
            <StatCounter
              key={counter.label}
              target={counter.value}
              suffix={counter.suffix}
              label={counter.label}
              isPlaceholder={counter.isPlaceholder}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
