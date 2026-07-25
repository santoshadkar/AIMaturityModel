import type { RecommendationTypeKey } from "./types";

export interface FieldSpec {
  key: string;
  label: string;
  kind: "text" | "list";
}

export const FIELD_SPECS: Partial<Record<RecommendationTypeKey, FieldSpec[]>> = {
  GOVERNANCE_STRUCTURE: [
    { key: "model", label: "Governance Model", kind: "text" },
    { key: "reportingLine", label: "Reporting Line", kind: "text" },
    { key: "decisionRights", label: "Decision Rights", kind: "list" },
    { key: "rationale", label: "Rationale", kind: "text" },
  ],
  STEERING_COMMITTEE: [
    { key: "charter", label: "Charter", kind: "text" },
    { key: "membership", label: "Membership (roles)", kind: "list" },
    { key: "cadence", label: "Cadence", kind: "text" },
    { key: "decisionAuthority", label: "Decision Authority", kind: "list" },
  ],
  CENTER_OF_EXCELLENCE: [
    { key: "operatingModel", label: "Operating Model", kind: "text" },
    { key: "whenToStandUp", label: "When to Stand Up", kind: "text" },
    { key: "coreFunctions", label: "Core Functions", kind: "list" },
    { key: "staffingRoles", label: "Staffing Roles", kind: "list" },
  ],
  VALUE_FRAMEWORK: [
    { key: "kpiCategories", label: "KPI Categories", kind: "list" },
    { key: "trackingTemplateColumns", label: "Value Tracking Template Columns", kind: "list" },
    { key: "reviewCadence", label: "Review Cadence", kind: "text" },
  ],
  FINOPS: [
    { key: "budgetingApproach", label: "Budgeting Approach", kind: "text" },
    { key: "chargebackModel", label: "Chargeback / Showback Model", kind: "text" },
    { key: "costTrackingCategories", label: "Cost Tracking Categories", kind: "list" },
    { key: "guardrails", label: "Guardrails", kind: "list" },
  ],
};
