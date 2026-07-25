import type { Level } from "@/config/maturity-model";
import type { ScoringResult } from "@/lib/scoring";
import type {
  RecommendationSet,
  RoadmapItem,
} from "./types";

function levelBucket(level: Level): "low" | "mid" | "high" | "top" {
  if (level <= 2) return "low";
  if (level === 3) return "mid";
  if (level === 4) return "high";
  return "top";
}

const GOVERNANCE_BY_BUCKET: Record<ReturnType<typeof levelBucket>, RecommendationSet["GOVERNANCE_STRUCTURE"]> = {
  low: {
    model: "Executive Sponsor Model",
    reportingLine: "A single senior sponsor (e.g., CIO or COO) is accountable for AI and reports informally to the leadership team.",
    decisionRights: [
      "Approve which AI pilots get started",
      "Allocate initial (small) discretionary budget",
      "Escalate blockers to the leadership team as needed",
    ],
    rationale: "At this maturity stage, a lightweight single-owner model avoids process overhead while establishing clear accountability.",
  },
  mid: {
    model: "Cross-Functional Governance Committee",
    reportingLine: "The committee is chaired by the executive sponsor and reports monthly to the leadership team.",
    decisionRights: [
      "Approve funding for new AI initiatives above a defined threshold",
      "Set enterprise AI priorities and resolve cross-team conflicts",
      "Own responsible-AI guidelines for active use cases",
    ],
    rationale: "With core processes now defined, a small cross-functional committee keeps decisions coordinated without slowing delivery.",
  },
  high: {
    model: "Formal AI Governance Board",
    reportingLine: "The board has a written charter, meets monthly, and reports quarterly to the executive committee.",
    decisionRights: [
      "Own enterprise AI policy and risk appetite",
      "Approve the AI investment portfolio",
      "Set and enforce responsible-AI standards across the organization",
    ],
    rationale: "Managed maturity warrants a formal board with clear authority to keep pace with the scale of AI activity.",
  },
  top: {
    model: "Board-Level AI Governance",
    reportingLine: "AI risk and value are reported at the board level, typically via a dedicated board committee or subcommittee.",
    decisionRights: [
      "Set enterprise-wide AI risk appetite as part of enterprise risk management",
      "Approve strategic AI investments and major partnerships",
      "Hold executive leadership accountable for AI value delivery",
    ],
    rationale: "At optimized maturity, AI is material enough to the business to warrant direct board-level oversight.",
  },
};

const STEERING_COMMITTEE_BY_BUCKET: Record<ReturnType<typeof levelBucket>, RecommendationSet["STEERING_COMMITTEE"]> = {
  low: {
    charter: "An informal steering group to vet and coordinate early AI pilots.",
    membership: ["Executive Sponsor (chair)", "IT/Technology Lead", "One Business Unit Lead"],
    cadence: "Ad hoc, roughly monthly",
    decisionAuthority: ["Approve pilots under a defined budget threshold", "Prioritize which pilots to run next"],
  },
  mid: {
    charter: "A steering committee that prioritizes the AI roadmap and unblocks cross-team initiatives.",
    membership: [
      "Executive Sponsor (chair)",
      "CIO / CTO",
      "Data & Analytics Lead",
      "Two Business Unit Leads",
      "Legal / Risk representative",
    ],
    cadence: "Monthly",
    decisionAuthority: [
      "Approve initiative funding",
      "Prioritize the AI roadmap",
      "Resolve cross-team blockers",
    ],
  },
  high: {
    charter: "An expanded steering committee accountable for enterprise AI budget, policy, and prioritization.",
    membership: [
      "Executive Sponsor (chair)",
      "CIO / CTO",
      "CFO",
      "CHRO",
      "Chief Risk / Compliance Officer",
      "Business Unit Leads (rotating)",
    ],
    cadence: "Bi-weekly, with monthly full reviews",
    decisionAuthority: [
      "Approve the enterprise AI budget",
      "Set AI policy",
      "Escalate material risks to the governance board",
    ],
  },
  top: {
    charter: "An enterprise AI steering committee with full C-suite representation, informing board-level strategy.",
    membership: [
      "CEO or designated Executive Sponsor (chair)",
      "Full C-suite representation",
      "Business Unit Leads",
      "External advisor(s) as needed",
    ],
    cadence: "Monthly, with quarterly board readouts",
    decisionAuthority: [
      "Allocate strategic AI investment",
      "Approve AI-related partnerships and M&A input",
      "Set enterprise AI risk appetite",
    ],
  },
};

const COE_BY_BUCKET: Record<ReturnType<typeof levelBucket>, RecommendationSet["CENTER_OF_EXCELLENCE"]> = {
  low: {
    operatingModel: "None yet (pre-CoE)",
    whenToStandUp: "Defer a formal CoE. Assign a part-time AI lead within IT until 2-3 pilots have shown results.",
    coreFunctions: ["Vet and coordinate pilot projects", "Maintain a lightweight AI use-case inventory"],
    staffingRoles: ["Part-time AI Lead (borrowed from IT/Data team)"],
  },
  mid: {
    operatingModel: "Hub-and-Spoke",
    whenToStandUp: "Formalize the CoE now with dedicated headcount.",
    coreFunctions: [
      "Standardize tooling and best practices",
      "Provide training and enablement",
      "Review and approve new use cases",
      "Track value delivered",
    ],
    staffingRoles: ["CoE Lead", "1-2 ML/Data Engineers", "Business unit AI champions (spoke)"],
  },
  high: {
    operatingModel: "Federated",
    whenToStandUp: "The CoE is established; shift toward federating capability into business units while the central team sets standards.",
    coreFunctions: [
      "Set enterprise AI standards and governance guardrails",
      "Own the shared AI/ML platform and tooling",
      "Facilitate cross-business-unit knowledge sharing",
      "Track AI spend and value centrally",
    ],
    staffingRoles: [
      "Head of AI CoE",
      "ML Engineers & Data Scientists (central)",
      "Embedded AI leads in each business unit",
      "MLOps / Platform Engineer",
    ],
  },
  top: {
    operatingModel: "Centralized platform, federated delivery",
    whenToStandUp: "The CoE is mature; focus shifts to scaling impact and continuous optimization.",
    coreFunctions: [
      "Own the enterprise AI platform and reusable components",
      "Provide advanced responsible-AI oversight",
      "Scout emerging AI capabilities for competitive advantage",
      "Report enterprise-wide AI value and cost",
    ],
    staffingRoles: [
      "VP / Head of AI",
      "Platform & MLOps team",
      "Embedded AI leads across all business units",
      "Responsible AI / Ethics Lead",
    ],
  },
};

const VALUE_FRAMEWORK_BY_BUCKET: Record<ReturnType<typeof levelBucket>, RecommendationSet["VALUE_FRAMEWORK"]> = {
  low: {
    kpiCategories: ["Efficiency (time/cost saved)", "Qualitative feedback from pilot users"],
    trackingTemplateColumns: ["Use Case", "Owner", "Baseline", "Current Result", "Notes"],
    reviewCadence: "Ad hoc — reviewed when a pilot concludes",
  },
  mid: {
    kpiCategories: [
      "Efficiency (time/cost saved)",
      "Revenue impact",
      "Quality / risk improvement",
      "Employee or customer experience",
    ],
    trackingTemplateColumns: ["Use Case", "Owner", "Baseline Metric", "Target", "Current Value", "Status"],
    reviewCadence: "Monthly by initiative owners; quarterly rollup to the steering committee",
  },
  high: {
    kpiCategories: [
      "Efficiency (time/cost saved)",
      "Revenue impact",
      "Quality / risk improvement",
      "Employee or customer experience",
      "Portfolio-level ROI",
    ],
    trackingTemplateColumns: ["Use Case", "Owner", "Baseline", "Target", "Current Value", "ROI", "Status"],
    reviewCadence: "Monthly review by the CoE; quarterly business review with the executive committee",
  },
  top: {
    kpiCategories: [
      "Efficiency (time/cost saved)",
      "Revenue impact",
      "Quality / risk improvement",
      "Employee or customer experience",
      "Portfolio-level ROI",
      "Strategic/competitive impact",
    ],
    trackingTemplateColumns: ["Use Case", "Owner", "Baseline", "Target", "Current Value", "ROI", "Strategic Impact", "Status"],
    reviewCadence: "Continuous via live dashboards; quarterly board-level value review",
  },
};

const FINOPS_BY_BUCKET: Record<ReturnType<typeof levelBucket>, RecommendationSet["FINOPS"]> = {
  low: {
    budgetingApproach: "Centralized discretionary budget held by the executive sponsor, funded pilot-by-pilot.",
    chargebackModel: "None — costs are absorbed centrally by IT.",
    costTrackingCategories: ["Cloud/compute spend", "Software licenses"],
    guardrails: ["Require sponsor approval for any new AI tool or spend"],
  },
  mid: {
    budgetingApproach: "Annual AI budget allocated to the steering committee, approved per-initiative via a business case.",
    chargebackModel: "Showback — costs are reported to business units but not yet charged.",
    costTrackingCategories: [
      "Cloud/compute spend",
      "Software & API licenses",
      "Data acquisition costs",
      "Personnel time (estimated)",
    ],
    guardrails: ["Spend thresholds requiring committee approval", "Monthly cost review against budget"],
  },
  high: {
    budgetingApproach: "Multi-year AI investment plan with portfolio-based budgeting across initiatives.",
    chargebackModel: "Chargeback — business units are billed for their AI consumption.",
    costTrackingCategories: [
      "Cloud/compute spend",
      "Software & API licenses",
      "Data & infrastructure costs",
      "Personnel (fully loaded)",
      "Third-party/vendor costs",
    ],
    guardrails: [
      "Automated budget alerts and anomaly detection",
      "Cost-per-outcome tracked per use case",
      "Quarterly FinOps review with the CFO",
    ],
  },
  top: {
    budgetingApproach: "AI is treated as a core capital investment category with ROI-based capital allocation.",
    chargebackModel: "Full chargeback with automated cost-allocation tooling.",
    costTrackingCategories: [
      "Cloud/compute spend (real-time)",
      "Software & API licenses",
      "Data & infrastructure",
      "Fully-loaded personnel",
      "Vendor/partner costs",
      "Opportunity cost of delayed initiatives",
    ],
    guardrails: [
      "Real-time cost dashboards with automated guardrail enforcement",
      "Unit economics tracked per AI product",
      "Board-level FinOps reporting",
    ],
  },
};

const GAP_REMEDIATION: Record<string, string> = {
  strategy_vision:
    "Facilitate an executive workshop to draft and ratify a written AI strategy aligned to top business priorities.",
  data_infrastructure:
    "Stand up a basic data catalog and clean 2-3 priority datasets needed for near-term AI use cases.",
  governance_risk:
    "Assign an accountable owner for AI risk and draft minimal responsible-AI guidelines for current pilots.",
  talent_culture: "Launch a foundational AI literacy session for leadership and pilot teams.",
  technology_tooling: "Select and approve a standard toolset for the next wave of AI pilots.",
  value_realization: "Define 2-3 baseline KPIs for active AI initiatives and start tracking them monthly.",
};

const GAP_DIMENSION_LABEL: Record<string, string> = {
  strategy_vision: "Strategy & Vision",
  data_infrastructure: "Data & Infrastructure",
  governance_risk: "Governance & Risk",
  talent_culture: "Talent & Culture",
  technology_tooling: "Technology & Tooling",
  value_realization: "Value Realization",
};

const NEXT_HORIZON_BY_BUCKET: Record<ReturnType<typeof levelBucket>, RoadmapItem[]> = {
  low: [
    { title: "Launch priority pilots", description: "Run 2-3 pilot AI use cases in priority business functions." },
    { title: "Create an intake process", description: "Establish a basic process for proposing and vetting new AI use cases." },
    { title: "Identify champions", description: "Identify AI champions in each business unit to support rollout." },
  ],
  mid: [
    { title: "Scale successful pilots", description: "Extend proven pilots to 1-2 additional business units." },
    { title: "Formalize the steering committee", description: "Ratify a written charter for the AI Steering Committee." },
    { title: "Adopt basic MLOps", description: "Implement basic tooling for deploying and monitoring models." },
  ],
  high: [
    { title: "Grow the CoE", description: "Expand CoE staffing to support 3+ concurrent initiatives." },
    { title: "Org-wide AI literacy", description: "Roll out AI literacy training across the organization." },
    { title: "Automate monitoring", description: "Implement automated model monitoring for production models." },
  ],
  top: [
    { title: "Explore advanced AI", description: "Evaluate agentic and advanced AI use cases for competitive differentiation." },
    { title: "Formalize partnerships", description: "Formalize an AI vendor and partner ecosystem strategy." },
    { title: "Board reporting", description: "Publish an enterprise AI value report to the board." },
  ],
};

const TWELVE_MONTH_BY_BUCKET: Record<ReturnType<typeof levelBucket>, RoadmapItem[]> = {
  low: [
    { title: "Stand up a lightweight CoE", description: "Formalize a small AI Center of Excellence." },
    { title: "Establish governance", description: "Stand up an AI governance committee with a written charter." },
    { title: "Set investment criteria", description: "Define enterprise-wide criteria for prioritizing AI investment." },
  ],
  mid: [
    { title: "Extend data platform coverage", description: "Achieve enterprise data platform coverage for the top 5 use cases." },
    { title: "Formalize AI FinOps", description: "Stand up a formal AI cost-tracking process." },
    { title: "Expand governance", description: "Add Legal/Risk representation to the governance board." },
  ],
  high: [
    { title: "Federate AI capability", description: "Embed AI capability into every major business unit." },
    { title: "Enterprise value framework", description: "Implement the AI value framework enterprise-wide with quarterly reviews." },
    { title: "Automate lifecycle management", description: "Achieve automated lifecycle management for 80%+ of production models." },
  ],
  top: [
    { title: "Annual board report", description: "Publish an annual AI transformation report to the board." },
    { title: "External advisory panel", description: "Establish an external AI ethics/advisory panel." },
    { title: "3-year roadmap", description: "Set a 3-year AI capability roadmap tied to enterprise strategy." },
  ],
};

function buildRoadmap(result: ScoringResult): RecommendationSet["ROADMAP"] {
  const bucket = levelBucket(result.overallLevel);
  const gapDimensions = result.dimensionScores.filter((d) => d.isGap);

  const now: RoadmapItem[] =
    gapDimensions.length > 0
      ? gapDimensions.map((d) => ({
          title: `Close the gap in ${GAP_DIMENSION_LABEL[d.key] ?? d.name}`,
          description: GAP_REMEDIATION[d.key] ?? `Prioritize improving ${d.name}.`,
        }))
      : [
          {
            title: "Confirm current priorities",
            description: "Dimensions are broadly balanced — validate the roadmap below still reflects business priorities.",
          },
        ];

  return {
    now,
    next: NEXT_HORIZON_BY_BUCKET[bucket],
    twelveMonths: TWELVE_MONTH_BY_BUCKET[bucket],
  };
}

export function generateRecommendations(result: ScoringResult): RecommendationSet {
  const bucket = levelBucket(result.overallLevel);

  return {
    GOVERNANCE_STRUCTURE: GOVERNANCE_BY_BUCKET[bucket],
    STEERING_COMMITTEE: STEERING_COMMITTEE_BY_BUCKET[bucket],
    CENTER_OF_EXCELLENCE: COE_BY_BUCKET[bucket],
    ROADMAP: buildRoadmap(result),
    VALUE_FRAMEWORK: VALUE_FRAMEWORK_BY_BUCKET[bucket],
    FINOPS: FINOPS_BY_BUCKET[bucket],
  };
}
