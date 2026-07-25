import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { computeScores } from "@/lib/scoring";
import { ensureRecommendations } from "@/lib/actions/recommendations";
import {
  RECOMMENDATION_ORDER,
  RECOMMENDATION_TITLES,
  type RecommendationTypeKey,
  type RoadmapContent,
} from "@/lib/recommendations/types";
import { FIELD_SPECS } from "@/lib/recommendations/field-specs";
import { ResultsSummary } from "@/components/results/ResultsSummary";
import { RecommendationFieldsReadOnly } from "@/components/recommendations/RecommendationFieldsReadOnly";
import { RoadmapReadOnly } from "@/components/recommendations/RoadmapReadOnly";
import { PrintButton } from "@/components/export/PrintButton";

export default async function ExportPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  const assessment = await prisma.assessment.findUnique({
    where: { id },
    include: { responses: true },
  });

  if (!assessment || assessment.orgId !== session.user.orgId) {
    notFound();
  }

  const org = await prisma.org.findUnique({ where: { id: assessment.orgId } });

  await ensureRecommendations(id);
  const recommendations = await prisma.recommendation.findMany({ where: { assessmentId: id } });
  const sorted = [...recommendations].sort(
    (a, b) =>
      RECOMMENDATION_ORDER.indexOf(a.type as RecommendationTypeKey) -
      RECOMMENDATION_ORDER.indexOf(b.type as RecommendationTypeKey)
  );

  const answers: Record<string, number> = {};
  for (const response of assessment.responses) {
    answers[response.questionKey] = response.score;
  }
  const result = computeScores(answers);

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 print:max-w-none print:px-0 print:py-0">
      <div className="flex items-center justify-between print:hidden">
        <Link href={`/assessment/${id}`} className="text-sm font-medium text-indigo-600 hover:text-indigo-800">
          &larr; Back to results
        </Link>
        <PrintButton />
      </div>

      <div className="mt-6 mb-8 print:mt-0 print:mb-6">
        <p className="text-sm font-medium text-indigo-600">{org?.name}</p>
        <h1 className="text-2xl font-bold text-slate-900">AI Maturity &amp; Transformation Report</h1>
        <p className="text-sm text-slate-500">
          {assessment.completedAt?.toLocaleDateString(undefined, {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      <ResultsSummary result={result} showUnsavedNotice={false} />

      <div className="mt-8 flex flex-col gap-6 print:mt-6 print:gap-4">
        <h2 className="text-lg font-semibold text-slate-900 print:break-before-page">Recommendations</h2>
        {sorted.map((rec) => {
          const type = rec.type as RecommendationTypeKey;
          const fields = FIELD_SPECS[type];

          return (
            <div
              key={rec.id}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm print:break-inside-avoid print:shadow-none"
            >
              <h3 className="mb-4 text-base font-semibold text-slate-900">{RECOMMENDATION_TITLES[type]}</h3>
              {type === "ROADMAP" ? (
                <RoadmapReadOnly content={rec.content as unknown as RoadmapContent} />
              ) : (
                fields && <RecommendationFieldsReadOnly fields={fields} content={rec.content as Record<string, unknown>} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
