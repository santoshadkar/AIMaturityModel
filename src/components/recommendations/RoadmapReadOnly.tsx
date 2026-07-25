import type { RoadmapContent } from "@/lib/recommendations/types";

const HORIZONS: { key: keyof RoadmapContent; label: string }[] = [
  { key: "now", label: "Now (0-3 months)" },
  { key: "next", label: "Next (3-6 months)" },
  { key: "twelveMonths", label: "12 Months" },
];

export function RoadmapReadOnly({ content }: { content: RoadmapContent }) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {HORIZONS.map(({ key, label }) => (
        <div key={key}>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-indigo-600">{label}</p>
          <ul className="flex flex-col gap-3">
            {content[key].map((item, i) => (
              <li key={i} className="rounded-lg bg-slate-50 p-3 print:border print:border-slate-200 print:bg-white">
                <p className="text-sm font-medium text-slate-900">{item.title}</p>
                <p className="mt-0.5 text-xs text-slate-600">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
