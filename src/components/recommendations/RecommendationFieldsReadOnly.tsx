import type { FieldSpec } from "@/lib/recommendations/field-specs";

interface RecommendationFieldsReadOnlyProps {
  fields: FieldSpec[];
  content: Record<string, unknown>;
}

export function RecommendationFieldsReadOnly({ fields, content }: RecommendationFieldsReadOnlyProps) {
  return (
    <div className="flex flex-col gap-4">
      {fields.map((field) => {
        const value = content[field.key];
        return (
          <div key={field.key}>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{field.label}</p>
            {field.kind === "list" && Array.isArray(value) ? (
              <ul className="mt-1 list-disc pl-5 text-sm text-slate-700">
                {value.map((item, i) => (
                  <li key={i}>{String(item)}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-1 text-sm text-slate-700">{String(value ?? "")}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
