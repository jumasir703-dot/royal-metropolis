import React from 'react';
import { Check } from 'lucide-react';

export interface StepItem {
  id: number;
  title: string;
}

interface StepperProps {
  steps: StepItem[];
  currentStep: number;
  onStepSelect?: (stepIndex: number) => void;
}

export const Stepper: React.FC<StepperProps> = ({
  steps,
  currentStep,
  onStepSelect,
}) => {
  const progressPercent = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between text-xs font-semibold text-[#475870] mb-2">
        <span>
          Step {currentStep + 1} of {steps.length} · {steps[currentStep]?.title}
        </span>
        <span className="tabular-nums">{Math.round(progressPercent)}%</span>
      </div>

      {/* Smooth progress bar */}
      <div
        className="h-2 w-full rounded-full bg-[#E5EFEA] overflow-hidden"
        role="progressbar"
        aria-valuenow={currentStep + 1}
        aria-valuemin={1}
        aria-valuemax={steps.length}
      >
        <div
          className="h-full rm-gradient transition-all duration-300 ease-out rounded-full"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Step pills for larger viewports */}
      <ol className="hidden sm:grid grid-cols-5 gap-2 mt-4">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;
          const isClickable = isCompleted && !!onStepSelect;

          return (
            <li key={step.id}>
              <button
                type="button"
                disabled={!isClickable}
                onClick={() => isClickable && onStepSelect?.(index)}
                className={[
                  'w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-semibold transition-colors min-h-[40px]',
                  isCurrent
                    ? 'bg-[#0A2A6B]/8 text-[#0A2A6B] border border-[#0A2A6B]/20'
                    : isCompleted
                    ? 'text-[#287D19] hover:bg-[#F0F7F4] cursor-pointer'
                    : 'text-[#6A7B92] cursor-default',
                ].join(' ')}
              >
                <span
                  className={[
                    'w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0',
                    isCurrent
                      ? 'rm-gradient text-white'
                      : isCompleted
                      ? 'bg-[#43B02A] text-[#071B3A]'
                      : 'bg-[#E5EFEA] text-[#475870]',
                  ].join(' ')}
                >
                  {isCompleted ? (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    index + 1
                  )}
                </span>
                <span className="truncate">{step.title}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
};
