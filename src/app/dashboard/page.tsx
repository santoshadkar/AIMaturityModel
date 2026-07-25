import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { LEVEL_LABELS, type Level } from "@/config/maturity-model";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  const [org, assessments] = await Promise.all([
    prisma.org.findUnique({ where: { id: session.user.orgId } }),
    prisma.assessment.findMany({
      where: { orgId: session.user.orgId },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{org?.name}</h1>
          <p className="mt-1 text-sm text-slate-500">AI maturity assessment history</p>
        </div>
        <Link
          href="/assessment/new"
          className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
        >
          New Assessment
        </Link>
      </div>

      <div className="mt-8 flex flex-col gap-3">
        {assessments.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="text-sm text-slate-500">No assessments yet. Start your first one to see it here.</p>
          </div>
        ) : (
          assessments.map((a) => (
            <Link
              key={a.id}
              href={`/assessment/${a.id}`}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-indigo-300"
            >
              <div>
                <p className="text-sm font-medium text-slate-900">
                  {a.completedAt?.toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  }) ?? "In progress"}
                </p>
                <p className="text-xs text-slate-500">Assessment</p>
              </div>
              {a.overallScore != null && a.overallLevel != null && (
                <div className="text-right">
                  <p className="text-lg font-bold text-slate-900">{a.overallScore.toFixed(1)}</p>
                  <p className="text-xs font-medium text-indigo-600">
                    Level {a.overallLevel} — {LEVEL_LABELS[a.overallLevel as Level]}
                  </p>
                </div>
              )}
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
