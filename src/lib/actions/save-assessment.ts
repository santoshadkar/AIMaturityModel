"use server";

import type { Prisma } from "@prisma/client";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { computeScores } from "@/lib/scoring";
import { answersSchema } from "@/lib/validation";
import { generateRecommendations } from "@/lib/recommendations/generate";
import { RECOMMENDATION_ORDER } from "@/lib/recommendations/types";

export async function saveAssessment(rawAnswers: Record<string, number>): Promise<string> {
  const session = await auth();
  if (!session?.user) {
    throw new Error("You must be signed in to save an assessment.");
  }

  const answers = answersSchema.parse(rawAnswers);
  const result = computeScores(answers);
  const recommendations = generateRecommendations(result);

  const assessment = await prisma.assessment.create({
    data: {
      orgId: session.user.orgId,
      createdByUserId: session.user.id,
      status: "COMPLETED",
      overallScore: result.overallScore,
      overallLevel: result.overallLevel,
      completedAt: new Date(),
      responses: {
        create: Object.entries(answers).map(([questionKey, score]) => ({
          dimensionKey: questionKey.replace(/_q\d+$/, ""),
          questionKey,
          score,
        })),
      },
      recommendations: {
        create: RECOMMENDATION_ORDER.map((type) => ({
          type,
          content: recommendations[type] as unknown as Prisma.InputJsonValue,
        })),
      },
    },
  });

  return assessment.id;
}
