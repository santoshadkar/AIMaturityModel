import { DIMENSIONS } from "@/config/maturity-model";

interface ProgressBarProps {
  currentStep: number;
}

export function ProgressBar({ currentStep }: ProgressBarProps) {
  const totalSteps = DIMENSIONS.length;

  return (
    <div className="w-full">
      <div className="flex items-center justify-between text-xs font-medium text-slate-500">
        <span>
          Step {Math.min(currentStep + 1, totalSteps)} of {totalSteps}
        </span>
        <span>{Math.round(((currentStep) / totalSteps) * 100)}% complete</span>
      </div>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-indigo-600 transition-all duration-300"
          style={{ width: `${(currentStep / totalSteps) * 100}%` }}
        />
      </div>
      <div className="mt-3 hidden gap-1 sm:flex">
        {DIMENSIONS.map((dimension, index) => (
          <div
            key={dimension.key}
            className={`flex-1 truncate rounded px-2 py-1 text-center text-[11px] font-medium ${
              index === currentStep
                ? "bg-indigo-600 text-white"
                : index < currentStep
                  ? "bg-indigo-100 text-indigo-700"
                  : "bg-slate-100 text-slate-400"
            }`}
          >
            {dimension.name}
          </div>
        ))}
      </div>
    </div>
  );
}
