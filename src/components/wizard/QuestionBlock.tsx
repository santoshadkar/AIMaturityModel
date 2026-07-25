import type { UseFormRegister } from "react-hook-form";
import type { Question } from "@/config/maturity-model";
import type { AnswersFormValues } from "@/lib/validation";

interface QuestionBlockProps {
  question: Question;
  index: number;
  register: UseFormRegister<AnswersFormValues>;
  hasError: boolean;
}

export function QuestionBlock({ question, index, register, hasError }: QuestionBlockProps) {
  return (
    <fieldset className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <legend className="mb-4 text-base font-semibold text-slate-900">
        {index}. {question.prompt}
      </legend>
      <div className="flex flex-col gap-2">
        {question.options.map((option) => (
          <label
            key={option.level}
            className="group flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 p-3 text-sm transition-colors has-[:checked]:border-indigo-400 has-[:checked]:bg-indigo-50 hover:border-slate-300"
          >
            <input
              type="radio"
              value={option.level}
              className="mt-0.5 h-4 w-4 shrink-0 accent-indigo-600"
              {...register(question.key as keyof AnswersFormValues)}
            />
            <span className="text-slate-700">{option.description}</span>
          </label>
        ))}
      </div>
      {hasError && (
        <p className="mt-2 text-sm text-red-600">Please select the description that best fits your organization.</p>
      )}
    </fieldset>
  );
}
