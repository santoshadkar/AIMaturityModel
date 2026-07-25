import { DIMENSIONS, Level } from "@/config/maturity-model";

export type AnswerMap = Record<string, number>;

export interface DimensionScore {
  key: string;
  name: string;
  weight: number;
  score: number;
  level: Level;
  isGap: boolean;
}

export interface ScoringResult {
  overallScore: number;
  overallLevel: Level;
  dimensionScores: DimensionScore[];
}

export function scoreToLevel(score: number): Level {
  if (score <= 1.8) return 1;
  if (score <= 2.6) return 2;
  if (score <= 3.4) return 3;
  if (score <= 4.2) return 4;
  return 5;
}

export function computeScores(answers: AnswerMap): ScoringResult {
  const rawDimensionScores = DIMENSIONS.map((dimension) => {
    const questionScores = dimension.questions.map((q) => answers[q.key]);
    const sum = questionScores.reduce((total, s) => total + (s ?? 0), 0);
    const score = sum / dimension.questions.length;
    return { key: dimension.key, name: dimension.name, weight: dimension.weight, score };
  });

  const overallScore = rawDimensionScores.reduce((total, d) => total + d.score * d.weight, 0);

  const dimensionScores: DimensionScore[] = rawDimensionScores.map((d) => ({
    ...d,
    level: scoreToLevel(d.score),
    isGap: overallScore - d.score >= 0.5,
  }));

  return {
    overallScore,
    overallLevel: scoreToLevel(overallScore),
    dimensionScores,
  };
}

export function isAssessmentComplete(answers: AnswerMap): boolean {
  return DIMENSIONS.every((d) => d.questions.every((q) => answers[q.key] != null));
}
