export interface GovernanceContent {
  model: string;
  reportingLine: string;
  decisionRights: string[];
  rationale: string;
}

export interface SteeringCommitteeContent {
  charter: string;
  membership: string[];
  cadence: string;
  decisionAuthority: string[];
}

export interface CoEContent {
  operatingModel: string;
  whenToStandUp: string;
  coreFunctions: string[];
  staffingRoles: string[];
}

export interface RoadmapItem {
  title: string;
  description: string;
}

export interface RoadmapContent {
  now: RoadmapItem[];
  next: RoadmapItem[];
  twelveMonths: RoadmapItem[];
}

export interface ValueFrameworkContent {
  kpiCategories: string[];
  trackingTemplateColumns: string[];
  reviewCadence: string;
}

export interface FinOpsContent {
  budgetingApproach: string;
  chargebackModel: string;
  costTrackingCategories: string[];
  guardrails: string[];
}

export interface RecommendationSet {
  GOVERNANCE_STRUCTURE: GovernanceContent;
  STEERING_COMMITTEE: SteeringCommitteeContent;
  CENTER_OF_EXCELLENCE: CoEContent;
  ROADMAP: RoadmapContent;
  VALUE_FRAMEWORK: ValueFrameworkContent;
  FINOPS: FinOpsContent;
}

export type RecommendationTypeKey = keyof RecommendationSet;

export const RECOMMENDATION_ORDER: RecommendationTypeKey[] = [
  "GOVERNANCE_STRUCTURE",
  "STEERING_COMMITTEE",
  "CENTER_OF_EXCELLENCE",
  "ROADMAP",
  "VALUE_FRAMEWORK",
  "FINOPS",
];

export const RECOMMENDATION_TITLES: Record<RecommendationTypeKey, string> = {
  GOVERNANCE_STRUCTURE: "Executive Governance Structure",
  STEERING_COMMITTEE: "AI Steering Committee",
  CENTER_OF_EXCELLENCE: "AI Center of Excellence",
  ROADMAP: "AI Transformation Roadmap",
  VALUE_FRAMEWORK: "AI Value Framework",
  FINOPS: "AI FinOps",
};
