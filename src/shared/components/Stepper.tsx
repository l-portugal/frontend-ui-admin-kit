import React from "react";
import { Check } from "lucide-react";
import { cn } from "./ui/utils";

export type StepperStep = { label: string };

export type StepperProps = {
  steps: StepperStep[];
  currentStep: number;
  className?: string;
};

export function Stepper({ steps, currentStep, className }: StepperProps) {
  return (
    <div className={cn("flex items-center gap-2 sm:gap-4", className)}>
      {steps.map((step, index) => {
        const stepNumber = index + 1;
        const isActive = currentStep === stepNumber;
        const isCompleted = currentStep > stepNumber;
        return (
          <React.Fragment key={index}>
            <div
              className={cn(
                "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium",
                isActive &&
                  "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300",
                isCompleted &&
                  "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400",
                !isActive &&
                  !isCompleted &&
                  "bg-gray-50 text-gray-500 dark:bg-gray-800 dark:text-gray-500",
              )}
            >
              {isCompleted ? (
                <Check className="h-4 w-4 shrink-0" aria-hidden />
              ) : (
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-current/20 text-xs">
                  {stepNumber}
                </span>
              )}
              <span>{step.label}</span>
            </div>
            {index < steps.length - 1 && (
              <div
                className="h-px w-4 sm:w-8 flex-shrink-0 bg-gray-200 dark:bg-gray-600"
                aria-hidden
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
