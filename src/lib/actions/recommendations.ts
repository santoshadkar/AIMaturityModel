"use server";

import { revalidatePath } from "next/cache";
import type { Prisma } from "@prisma/client";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { computeScores } from "@/lib/scoring";
import { generateRecommendations } from "@/lib/recommendations/generate";
import { RECOMMENDATION_ORDER, type RecommendationTypeKey } from "@/lib/recommendations/types";

export async function ensureRecommendations(assessmentId: string) {
  const session = await auth();
  if (!session?.user) {
    throw new Error("You must be signed in.");
  }

  const assessment = await prisma.assessment.findUnique({
    where: { id: assessmentId },
    include: { responses: true, recommendations: true },
  });

  if (!assessment || assessment.orgId !== session.user.orgId) {
    throw new Error("Assessment not found.");
  }

  if (assessment.recommendations.length > 0) {
    return;
  }

  const answers: Record<string, number> = {};
  for (const response of assessment.responses) {
    answers[response.questionKey] = response.score;
  }
  const result = computeScores(answers);
  const recommendations = generateRecommendations(result);

  await prisma.recommendation.createMany({
    data: RECOMMENDATION_ORDER.map((type) => ({
      assessmentId,
      type,
      content: recommendations[type] as unknown as Prisma.InputJsonValue,
    })),
  });
}

export async function updateRecommendationContent(
  recommendationId: string,
  type: RecommendationTypeKey,
  content: unknown
) {
  const session = await auth();
  if (!session?.user) {
    throw new Error("You must be signed in.");
  }

  const recommendation = await prisma.recommendation.findUnique({
    where: { id: recommendationId },
    include: { assessment: true },
  });

  if (!recommendation || recommendation.assessment.orgId !== session.user.orgId) {
    throw new Error("Recommendation not found.");
  }

  if (recommendation.type !== type) {
    throw new Error("Recommendation type mismatch.");
  }

  await prisma.recommendation.update({
    where: { id: recommendationId },
    data: { content: content as Prisma.InputJsonValue },
  });

  revalidatePath(`/assessment/${recommendation.assessmentId}/recommendations`);
}
