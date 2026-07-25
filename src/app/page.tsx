import Link from "next/link";

const dimensions = [
  "Strategy & Vision",
  "Data & Infrastructure",
  "Governance & Risk",
  "Talent & Culture",
  "Technology & Tooling",
  "Value Realization",
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-slate-50">
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-6 py-24 text-center">
        <span className="rounded-full bg-indigo-100 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-700">
          AI Maturity &amp; Transformation Navigator
        </span>
        <h1 className="mt-6 max-w-2xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Know your organization&apos;s AI maturity. Get a transformation plan built for it.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-slate-600">
          A 10-minute executive assessment across six dimensions of AI maturity, followed by a tailored
          governance, roadmap, and value plan your leadership team can act on.
        </p>
        <Link
          href="/assessment/new"
          className="mt-8 rounded-lg bg-indigo-600 px-8 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
        >
          Start Your Assessment
        </Link>

        <div className="mt-16 grid w-full grid-cols-2 gap-3 sm:grid-cols-3">
          {dimensions.map((name) => (
            <div
              key={name}
              className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-600"
            >
              {name}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
