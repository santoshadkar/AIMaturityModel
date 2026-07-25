import { LEVEL_LABELS, type Level } from "@/config/maturity-model";
import type { ScoringResult } from "@/lib/scoring";

const LEVEL_FRAMING: Record<Level, string> = {
  1: "AI efforts are largely reactive and disconnected from a clear strategy; foundational work is needed across most dimensions before scaling further.",
  2: "Early awareness and pockets of activity exist, but processes remain informal; the priority now is establishing consistent practices.",
  3: "Core processes and ownership are in place for AI initiatives; the focus should shift to standardizing and scaling what's working.",
  4: "AI is actively governed and measured across most of the organization; the opportunity now is to optimize and extend leading practices enterprise-wide.",
  5: "AI is a well-governed, continuously improving capability that is shaping competitive positioning; the focus is sustaining this advantage.",
};

export function generateNarrative(result: ScoringResult): string[] {
  const sorted = [...result.dimensionScores].sort((a, b) => b.score - a.score);
  const strengths = sorted.slice(0, 2);
  const gaps = result.dimensionScores.filter((d) => d.isGap).sort((a, b) => a.score - b.score);

  const overviewParagraph =
    `Your organization scores ${result.overallScore.toFixed(1)} out of 5.0 overall, placing it at ` +
    `Level ${result.overallLevel} — ${LEVEL_LABELS[result.overallLevel]} maturity in AI adoption. ` +
    LEVEL_FRAMING[result.overallLevel];

  const strengthsParagraph =
    strengths.length > 0
      ? `Strongest performance is in ${strengths
          .map((d) => `${d.name} (${d.score.toFixed(1)})`)
          .join(" and ")}, indicating these areas are ahead of the rest of the organization and can be drawn on to accelerate progress elsewhere.`
      : "";

  const gapsParagraph =
    gaps.length > 0
      ? `The most significant gap${gaps.length > 1 ? "s are" : " is"} in ${gaps
          .map((d) => `${d.name} (${d.score.toFixed(1)})`)
          .join(" and ")}, which ${gaps.length > 1 ? "are" : "is"} dragging down overall maturity and should be prioritized in the transformation roadmap.`
      : "No dimension lags significantly behind the others — maturity is broadly balanced across the organization.";

  return [overviewParagraph, strengthsParagraph, gapsParagraph].filter(Boolean);
}
