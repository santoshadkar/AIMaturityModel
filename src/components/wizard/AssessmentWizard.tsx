"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { DIMENSIONS } from "@/config/maturity-model";
import { answersSchema, type AnswersFormValues } from "@/lib/validation";
import { computeScores, type ScoringResult } from "@/lib/scoring";
import { saveAssessment } from "@/lib/actions/save-assessment";
import { ProgressBar } from "./ProgressBar";
import { QuestionBlock } from "./QuestionBlock";
import { ResultsSummary } from "../results/ResultsSummary";

export function AssessmentWizard() {
  const { status } = useSession();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [result, setResult] = useState<ScoringResult | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const {
    register,
    trigger,
    getValues,
    formState: { errors },
  } = useForm<AnswersFormValues>({
    resolver: zodResolver(answersSchema),
    mode: "onSubmit",
  });

  const dimension = DIMENSIONS[step];
  const isLastDimension = step === DIMENSIONS.length - 1;

  const questionOffset = useMemo(
    () => DIMENSIONS.slice(0, step).reduce((total, d) => total + d.questions.length, 0),
    [step]
  );

  async function handleNext() {
    const fieldNames = dimension.questions.map((q) => q.key) as (keyof AnswersFormValues)[];
    const valid = await trigger(fieldNames);
    if (!valid) return;

    if (isLastDimension) {
      const values = answersSchema.parse(getValues());

      if (status === "authenticated") {
        setIsSaving(true);
        setSaveError(null);
        try {
          const id = await saveAssessment(values);
          router.push(`/assessment/${id}`);
          return;
        } catch {
          setSaveError("Couldn't save your assessment. Showing your results below instead.");
          setIsSaving(false);
        }
      }

      setResult(computeScores(values));
    } else {
      setStep((s) => s + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handleBack() {
    setStep((s) => Math.max(0, s - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleRestart() {
    setResult(null);
    setStep(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (result) {
    return (
      <div className="flex flex-col gap-6">
        {status !== "authenticated" && (
          <p className="rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-3 text-center text-sm text-indigo-800">
            This result isn&apos;t saved.{" "}
            <a href="/signup" className="font-semibold underline">
              Create an account
            </a>{" "}
            to save assessments and track maturity over time.
          </p>
        )}
        <ResultsSummary result={result} />
        <button
          type="button"
          onClick={handleRestart}
          className="mx-auto text-sm font-medium text-indigo-600 hover:text-indigo-800"
        >
          Start a new assessment
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <ProgressBar currentStep={step} />

      <div>
        <h2 className="text-xl font-semibold text-slate-900">{dimension.name}</h2>
        <p className="mt-1 text-sm text-slate-500">{dimension.description}</p>
      </div>

      <div className="flex flex-col gap-4">
        {dimension.questions.map((question, i) => (
          <QuestionBlock
            key={question.key}
            question={question}
            index={questionOffset + i + 1}
            register={register}
            hasError={Boolean(errors[question.key as keyof AnswersFormValues])}
          />
        ))}
      </div>

      {saveError && <p className="text-center text-sm text-red-600">{saveError}</p>}

      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={handleBack}
          disabled={step === 0 || isSaving}
          className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 disabled:opacity-0"
        >
          Back
        </button>
        <button
          type="button"
          onClick={handleNext}
          disabled={isSaving}
          className="rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 disabled:opacity-60"
        >
          {isSaving ? "Saving..." : isLastDimension ? "See my results" : "Next"}
        </button>
      </div>
    </div>
  );
}
