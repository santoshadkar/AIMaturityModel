"use client";

import { useState } from "react";
import { updateRecommendationContent } from "@/lib/actions/recommendations";
import type { FieldSpec } from "@/lib/recommendations/field-specs";
import type { RecommendationTypeKey } from "@/lib/recommendations/types";

interface EditableFieldCardProps {
  recommendationId: string;
  type: RecommendationTypeKey;
  title: string;
  fields: FieldSpec[];
  initialContent: Record<string, unknown>;
}

export function EditableFieldCard({ recommendationId, type, title, fields, initialContent }: EditableFieldCardProps) {
  const [content, setContent] = useState(initialContent);
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<Record<string, string>>({});
  const [isSaving, setIsSaving] = useState(false);

  function startEdit() {
    const initialDraft: Record<string, string> = {};
    for (const field of fields) {
      const value = content[field.key];
      initialDraft[field.key] = field.kind === "list" && Array.isArray(value) ? value.join("\n") : String(value ?? "");
    }
    setDraft(initialDraft);
    setIsEditing(true);
  }

  async function handleSave() {
    setIsSaving(true);
    const newContent: Record<string, unknown> = { ...content };
    for (const field of fields) {
      if (field.kind === "list") {
        newContent[field.key] = (draft[field.key] ?? "")
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean);
      } else {
        newContent[field.key] = (draft[field.key] ?? "").trim();
      }
    }
    try {
      await updateRecommendationContent(recommendationId, type, newContent);
      setContent(newContent);
      setIsEditing(false);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-semibold text-slate-900">{title}</h3>
        {!isEditing && (
          <button
            type="button"
            onClick={startEdit}
            className="text-xs font-medium text-indigo-600 hover:text-indigo-800"
          >
            Edit
          </button>
        )}
      </div>

      {isEditing ? (
        <div className="flex flex-col gap-4">
          {fields.map((field) => (
            <label key={field.key} className="flex flex-col gap-1 text-sm font-medium text-slate-700">
              {field.label}
              <textarea
                value={draft[field.key] ?? ""}
                onChange={(e) => setDraft((d) => ({ ...d, [field.key]: e.target.value }))}
                rows={field.kind === "list" ? 4 : 2}
                placeholder={field.kind === "list" ? "One item per line" : undefined}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              />
            </label>
          ))}
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              disabled={isSaving}
              className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={isSaving}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              {isSaving ? "Saving..." : "Save"}
            </button>
          </div>
        </div>
      ) : (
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
      )}
    </div>
  );
}
