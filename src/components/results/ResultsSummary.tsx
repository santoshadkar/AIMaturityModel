import { LEVEL_LABELS } from "@/config/maturity-model";
import type { ScoringResult } from "@/lib/scoring";
import { generateNarrative } from "@/lib/narrative";
import { MaturityRadarChart } from "./MaturityRadarChart";

interface ResultsSummaryProps {
  result: ScoringResult;
  showUnsavedNotice?: boolean;
}

function levelColor(level: number) {
  if (level <= 2) return "bg-red-500";
  if (level === 3) return "bg-amber-500";
  return "bg-emerald-500";
}

export function ResultsSummary({ result, showUnsavedNotice = true }: ResultsSummaryProps) {
  const narrative = generateNarrative(result);

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm print:break-inside-avoid print:shadow-none">
        <p className="text-sm font-medium uppercase tracking-wide text-slate-500">Overall AI Maturity</p>
        <p className="mt-2 text-5xl font-bold text-slate-900">{result.overallScore.toFixed(1)}</p>
        <p className="text-sm text-slate-500">out of 5.0</p>
        <span className="mt-4 inline-block rounded-full bg-indigo-100 px-4 py-1 text-sm font-semibold text-indigo-700">
          Level {result.overallLevel} — {LEVEL_LABELS[result.overallLevel]}
        </span>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm print:break-inside-avoid print:shadow-none">
        <h3 className="mb-2 text-base font-semibold text-slate-900">Maturity Across Dimensions</h3>
        <MaturityRadarChart dimensionScores={result.dimensionScores} />
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm print:break-inside-avoid print:shadow-none">
        <h3 className="mb-3 text-base font-semibold text-slate-900">Summary</h3>
        <div className="flex flex-col gap-3 text-sm leading-relaxed text-slate-600">
          {narrative.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm print:break-inside-avoid print:shadow-none">
        <h3 className="mb-4 text-base font-semibold text-slate-900">Maturity by Dimension</h3>
        <div className="flex flex-col gap-4">
          {result.dimensionScores.map((d) => (
            <div key={d.key}>
              <div className="mb-1 flex items-center justify-between text-sm">
                <span className="font-medium text-slate-700">
                  {d.name}
                  {d.isGap && (
                    <span className="ml-2 rounded bg-red-50 px-1.5 py-0.5 text-[11px] font-semibold text-red-600">
                      GAP
                    </span>
                  )}
                </span>
                <span className="text-slate-500">
                  {d.score.toFixed(1)} · {LEVEL_LABELS[d.level]}
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full ${levelColor(d.level)}`}
                  style={{ width: `${(d.score / 5) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {showUnsavedNotice && (
        <p className="text-center text-xs text-slate-400">
          This preview is not yet saved. Tailored recommendations arrive in a later phase.
        </p>
      )}
    </div>
  );
}
