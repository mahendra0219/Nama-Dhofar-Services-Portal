import { cn } from "@/lib/utils";

interface Step {
  id: number;
  name: string;
  description?: string;
}

interface StepWizardProps {
  steps: Step[];
  currentStep: number;
  onStepClick?: (stepId: number) => void;
  className?: string;
}

export function StepWizard({
  steps,
  currentStep,
  onStepClick,
  className,
}: StepWizardProps) {
  return (
    <div className={cn("flex w-[40%] overflow-hidden rounded-sm", className)}>
      {steps.map((step, index) => {
        const isCompleted = step.id < currentStep;
        const isCurrent = step.id === currentStep;

        return (
          <div
            key={step.id}
            onClick={() => onStepClick?.(step.id)}
            className={cn(
              "group relative flex-1 cursor-pointer z-10 hover:z-20",
              index !== steps.length - 1 && "-mr-[14px]",
            )}
          >
            {/* Main Shape */}
            <div
              className={cn(
                `
                relative h-[72px]
                flex flex-col justify-center
                px-4
                text-sm
                transition-all duration-300

                [clip-path:polygon(0_0,calc(100%-20px)_0,100%_50%,calc(100%-20px)_100%,0_100%,20px_50%)]
                `,

                // First item no left arrow cut
                index === 0 &&
                  "[clip-path:polygon(0_0,calc(100%-20px)_0,100%_50%,calc(100%-20px)_100%,0_100%)]",

                // Colors
                isCurrent && "bg-primary text-white shadow-md",

                isCompleted && "bg-gray-500 text-white",

                !isCompleted && !isCurrent && "bg-gray-100 text-gray-400",
              )}
            >
              {/* Step Title */}
              <span className="text-[14px] font-medium pl-4">
                Step {step.id}:
              </span>

              {/* Step Name */}
              <span className="text-[15px] truncate pl-4">{step.name}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
