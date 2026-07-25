"use client";

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import type { DimensionScore } from "@/lib/scoring";

interface MaturityRadarChartProps {
  dimensionScores: DimensionScore[];
}

const SHORT_NAMES: Record<string, string> = {
  strategy_vision: "Strategy",
  data_infrastructure: "Data & Infra",
  governance_risk: "Governance",
  talent_culture: "Talent",
  technology_tooling: "Tech & Tooling",
  value_realization: "Value",
};

export function MaturityRadarChart({ dimensionScores }: MaturityRadarChartProps) {
  const data = dimensionScores.map((d) => ({
    dimension: SHORT_NAMES[d.key] ?? d.name,
    score: Number(d.score.toFixed(2)),
  }));

  return (
    <div className="h-80 w-full sm:h-96 print:h-64">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="70%">
          <PolarGrid stroke="#e2e8f0" />
          <PolarAngleAxis dataKey="dimension" tick={{ fontSize: 11, fill: "#475569" }} />
          <PolarRadiusAxis angle={90} domain={[0, 5]} tickCount={6} tick={{ fontSize: 10, fill: "#94a3b8" }} />
          <Radar name="Maturity" dataKey="score" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.35} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
