import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { computeScores } from "@/lib/scoring";
import { ResultsSummary } from "@/components/results/ResultsSummary";

export default async function AssessmentResultsPage({ params }: { params: Promise<{ id: string }> }) {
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

  const answers: Record<string, number> = {};
  for (const response of assessment.responses) {
    answers[response.questionKey] = response.score;
  }
  const result = computeScores(answers);

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <Link href="/dashboard" className="text-sm font-medium text-indigo-600 hover:text-indigo-800">
        &larr; Back to dashboard
      </Link>
      <div className="mt-4 mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-xl font-semibold text-slate-900">
          Assessment from{" "}
          {assessment.completedAt?.toLocaleDateString(undefined, {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </h1>
        <div className="flex shrink-0 gap-2">
          <Link
            href={`/assessment/${id}/export`}
            className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Export / Print
          </Link>
          <Link
            href={`/assessment/${id}/recommendations`}
            className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
          >
            View Recommendations
          </Link>
        </div>
      </div>
      <ResultsSummary result={result} showUnsavedNotice={false} />
    </div>
  );
}
