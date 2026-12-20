// src/app/services/components/Stepper.tsx
import React from 'react';

interface StepperProps {
  currentStep: number;
}

const Stepper: React.FC<StepperProps> = ({ currentStep }) => {
  const steps = ['Service Details', 'Select Provider', 'Schedule & Details', 'Payment', 'Confirmation'];
  return (
    <div className="flex justify-between items-center mb-8">
      {steps.map((label, index) => (
        <React.Fragment key={index}>
          <div className={`flex flex-col items-center min-w-0 flex-1`}>
            <div
              className={`
                w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium border-2 mx-auto mb-2
                ${index < currentStep ? 'bg-green-500 text-white border-green-500' : index + 1 === currentStep ? 'bg-blue-500 text-white border-blue-500' : 'bg-gray-100 text-gray-500 border-gray-300'}
              `}
            >
              {index + 1}
            </div>
            <span className={`text-xs ${index < currentStep ? 'text-green-500' : index + 1 === currentStep ? 'text-blue-500' : 'text-gray-400'}`}>
              {label}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div
              className={`
                flex-1 h-1 mx-4 rounded-full
                ${index < currentStep - 1 ? 'bg-green-500' : 'bg-gray-300'}
              `}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default Stepper;