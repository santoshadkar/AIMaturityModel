import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { ensureRecommendations } from "@/lib/actions/recommendations";
import { FIELD_SPECS } from "@/lib/recommendations/field-specs";
import { RECOMMENDATION_ORDER, RECOMMENDATION_TITLES, type RecommendationTypeKey } from "@/lib/recommendations/types";
import type { RoadmapContent } from "@/lib/recommendations/types";
import { EditableFieldCard } from "@/components/recommendations/EditableFieldCard";
import { RoadmapCard } from "@/components/recommendations/RoadmapCard";

export default async function RecommendationsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  const assessment = await prisma.assessment.findUnique({ where: { id } });
  if (!assessment || assessment.orgId !== session.user.orgId) {
    notFound();
  }

  await ensureRecommendations(id);

  const recommendations = await prisma.recommendation.findMany({ where: { assessmentId: id } });
  const sorted = [...recommendations].sort(
    (a, b) =>
      RECOMMENDATION_ORDER.indexOf(a.type as RecommendationTypeKey) -
      RECOMMENDATION_ORDER.indexOf(b.type as RecommendationTypeKey)
  );

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6">
      <Link href={`/assessment/${id}`} className="text-sm font-medium text-indigo-600 hover:text-indigo-800">
        &larr; Back to results
      </Link>
      <div className="mt-4 mb-6">
        <h1 className="text-xl font-semibold text-slate-900">AI Transformation Recommendations</h1>
        <p className="mt-1 text-sm text-slate-500">
          Scaled to your organization&apos;s current maturity level. Every section is editable.
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {sorted.map((rec) => {
          const type = rec.type as RecommendationTypeKey;

          if (type === "ROADMAP") {
            return (
              <RoadmapCard
                key={rec.id}
                recommendationId={rec.id}
                initialContent={rec.content as unknown as RoadmapContent}
              />
            );
          }

          const fields = FIELD_SPECS[type];
          if (!fields) return null;

          return (
            <EditableFieldCard
              key={rec.id}
              recommendationId={rec.id}
              type={type}
              title={RECOMMENDATION_TITLES[type]}
              fields={fields}
              initialContent={rec.content as Record<string, unknown>}
            />
          );
        })}
      </div>
    </div>
  );
}
