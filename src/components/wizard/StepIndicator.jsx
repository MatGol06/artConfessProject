import React from 'react';

const STEPS = [
  { number: 1, label: 'Identiti' },
  { number: 2, label: 'Tema' },
  { number: 3, label: 'Gambar' },
  { number: 4, label: 'Cerita' },
  { number: 5, label: 'Finale' },
];

const StepIndicator = ({ currentStep }) => {
  return (
    <div className="w-full mb-10">
      <div className="flex items-center justify-between relative">
        {/* Progress Line */}
        <div className="absolute top-5 left-0 right-0 h-0.5 bg-primary/30 z-0" />
        <div
          className="absolute top-5 left-0 h-0.5 bg-accent z-0 transition-all duration-500"
          style={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}
        />

        {STEPS.map((step) => {
          const isCompleted = currentStep > step.number;
          const isActive = currentStep === step.number;

          return (
            <div key={step.number} className="flex flex-col items-center z-10 gap-2">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                  isCompleted
                    ? 'bg-accent text-white shadow-[0_0_15px_rgba(236,72,153,0.5)]'
                    : isActive
                    ? 'bg-accent text-white ring-4 ring-accent/30 shadow-[0_0_20px_rgba(236,72,153,0.6)]'
                    : 'bg-surface border-2 border-primary/50 text-text-secondary'
                }`}
              >
                {isCompleted ? (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  step.number
                )}
              </div>
              <span
                className={`text-xs font-medium hidden sm:block transition-colors ${
                  isActive ? 'text-accent' : isCompleted ? 'text-accent/70' : 'text-text-secondary'
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StepIndicator;
