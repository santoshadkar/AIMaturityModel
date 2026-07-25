"use client";

import { useState } from "react";
import { updateRecommendationContent } from "@/lib/actions/recommendations";
import type { RoadmapContent, RoadmapItem } from "@/lib/recommendations/types";

interface RoadmapCardProps {
  recommendationId: string;
  initialContent: RoadmapContent;
}

const HORIZONS: { key: keyof RoadmapContent; label: string }[] = [
  { key: "now", label: "Now (0-3 months)" },
  { key: "next", label: "Next (3-6 months)" },
  { key: "twelveMonths", label: "12 Months" },
];

export function RoadmapCard({ recommendationId, initialContent }: RoadmapCardProps) {
  const [content, setContent] = useState(initialContent);
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<RoadmapContent>(initialContent);
  const [isSaving, setIsSaving] = useState(false);

  function startEdit() {
    setDraft(JSON.parse(JSON.stringify(content)));
    setIsEditing(true);
  }

  function updateItem(horizon: keyof RoadmapContent, index: number, field: keyof RoadmapItem, value: string) {
    setDraft((d) => {
      const items = [...d[horizon]];
      items[index] = { ...items[index], [field]: value };
      return { ...d, [horizon]: items };
    });
  }

  function addItem(horizon: keyof RoadmapContent) {
    setDraft((d) => ({ ...d, [horizon]: [...d[horizon], { title: "", description: "" }] }));
  }

  function removeItem(horizon: keyof RoadmapContent, index: number) {
    setDraft((d) => ({ ...d, [horizon]: d[horizon].filter((_, i) => i !== index) }));
  }

  async function handleSave() {
    setIsSaving(true);
    const cleaned: RoadmapContent = {
      now: draft.now.filter((i) => i.title.trim() || i.description.trim()),
      next: draft.next.filter((i) => i.title.trim() || i.description.trim()),
      twelveMonths: draft.twelveMonths.filter((i) => i.title.trim() || i.description.trim()),
    };
    try {
      await updateRecommendationContent(recommendationId, "ROADMAP", cleaned);
      setContent(cleaned);
      setIsEditing(false);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-semibold text-slate-900">AI Transformation Roadmap</h3>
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

      <div className="grid gap-4 sm:grid-cols-3">
        {HORIZONS.map(({ key, label }) => (
          <div key={key}>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-indigo-600">{label}</p>
            {isEditing ? (
              <div className="flex flex-col gap-3">
                {draft[key].map((item, i) => (
                  <div key={i} className="rounded-lg border border-slate-200 p-2">
                    <input
                      value={item.title}
                      onChange={(e) => updateItem(key, i, "title", e.target.value)}
                      placeholder="Title"
                      className="mb-1 w-full rounded border border-slate-200 px-2 py-1 text-sm font-medium"
                    />
                    <textarea
                      value={item.description}
                      onChange={(e) => updateItem(key, i, "description", e.target.value)}
                      placeholder="Description"
                      rows={2}
                      className="w-full rounded border border-slate-200 px-2 py-1 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => removeItem(key, i)}
                      className="mt-1 text-xs text-red-500 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addItem(key)}
                  className="text-xs font-medium text-indigo-600 hover:text-indigo-800"
                >
                  + Add item
                </button>
              </div>
            ) : (
              <ul className="flex flex-col gap-3">
                {content[key].map((item, i) => (
                  <li key={i} className="rounded-lg bg-slate-50 p-3">
                    <p className="text-sm font-medium text-slate-900">{item.title}</p>
                    <p className="mt-0.5 text-xs text-slate-600">{item.description}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      {isEditing && (
        <div className="mt-4 flex justify-end gap-2">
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
      )}
    </div>
  );
}
