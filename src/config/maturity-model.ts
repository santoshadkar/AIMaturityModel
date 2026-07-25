export type Level = 1 | 2 | 3 | 4 | 5;

export const LEVEL_LABELS: Record<Level, string> = {
  1: "Ad hoc",
  2: "Emerging",
  3: "Defined",
  4: "Managed",
  5: "Optimized",
};

export interface QuestionOption {
  level: Level;
  description: string;
}

export interface Question {
  key: string;
  prompt: string;
  options: QuestionOption[];
}

export interface Dimension {
  key: string;
  name: string;
  weight: number;
  description: string;
  questions: Question[];
}

export const DIMENSIONS: Dimension[] = [
  {
    key: "strategy_vision",
    name: "Strategy & Vision",
    weight: 0.2,
    description: "Alignment of AI to business strategy, investment prioritization, executive engagement.",
    questions: [
      {
        key: "strategy_vision_q1",
        prompt: "How clearly is AI strategy linked to overall business strategy?",
        options: [
          { level: 1, description: "No formal AI strategy exists; initiatives are opportunistic and disconnected from business goals." },
          { level: 2, description: "Awareness of AI's potential exists, but strategy is informal and undocumented." },
          { level: 3, description: "A written AI strategy exists, sponsored by a senior leader, aligned to 1-2 business priorities." },
          { level: 4, description: "AI strategy is embedded in corporate strategy, with clear multi-year objectives and executive sponsorship." },
          { level: 5, description: "AI strategy is a core driver of business strategy, revisited regularly, and shapes competitive positioning." },
        ],
      },
      {
        key: "strategy_vision_q2",
        prompt: "How are AI investment decisions prioritized?",
        options: [
          { level: 1, description: "Ad hoc requests approved case-by-case with no shared criteria." },
          { level: 2, description: "Some informal criteria exist but are inconsistently applied." },
          { level: 3, description: "A defined business-case process (ROI/impact) is used for major AI investments." },
          { level: 4, description: "A portfolio approach balances quick wins and strategic bets, reviewed quarterly." },
          { level: 5, description: "AI investment is dynamically rebalanced against a value framework tied to enterprise OKRs." },
        ],
      },
      {
        key: "strategy_vision_q3",
        prompt: "How aware and engaged is executive leadership in AI initiatives?",
        options: [
          { level: 1, description: "Executives delegate AI entirely to IT/individual teams with little visibility." },
          { level: 2, description: "A few executives are personally interested but there's no formal engagement mechanism." },
          { level: 3, description: "Executive sponsor(s) receive periodic updates on flagship AI initiatives." },
          { level: 4, description: "The executive committee reviews AI progress regularly against defined goals." },
          { level: 5, description: "The board and C-suite treat AI as a standing strategic agenda item with active oversight." },
        ],
      },
    ],
  },
  {
    key: "data_infrastructure",
    name: "Data & Infrastructure",
    weight: 0.18,
    description: "Data quality/access, compute/MLOps maturity, integration with core systems.",
    questions: [
      {
        key: "data_infrastructure_q1",
        prompt: "What is the state of data quality and accessibility for AI use cases?",
        options: [
          { level: 1, description: "Data is siloed, inconsistent, and hard to access; no data catalog." },
          { level: 2, description: "Some datasets are cleaned for specific projects; access is manual and slow." },
          { level: 3, description: "Core datasets are documented and accessible via defined processes for select teams." },
          { level: 4, description: "Enterprise data platform provides governed, self-service access to most business units." },
          { level: 5, description: "Data is treated as a product with SLAs, quality monitoring, and real-time accessibility enterprise-wide." },
        ],
      },
      {
        key: "data_infrastructure_q2",
        prompt: "How mature is your compute/infrastructure for building and running AI/ML workloads?",
        options: [
          { level: 1, description: "No dedicated AI infrastructure; experiments run on individual laptops." },
          { level: 2, description: "Ad hoc cloud resources are used per project, unmanaged." },
          { level: 3, description: "A defined cloud environment supports model development with basic MLOps tooling." },
          { level: 4, description: "Standardized, scalable infrastructure with CI/CD for models is available across teams." },
          { level: 5, description: "Elastic, optimized infrastructure with automated MLOps pipelines supports enterprise-scale AI." },
        ],
      },
      {
        key: "data_infrastructure_q3",
        prompt: "How integrated is AI/data infrastructure with core business systems (ERP, CRM, etc.)?",
        options: [
          { level: 1, description: "AI tools operate in isolation from core systems." },
          { level: 2, description: "Manual/batch integrations exist for a few use cases." },
          { level: 3, description: "Defined APIs connect AI systems to a subset of core business systems." },
          { level: 4, description: "Most core systems are integrated via a common data/AI platform." },
          { level: 5, description: "AI is natively embedded in core business systems and workflows enterprise-wide." },
        ],
      },
    ],
  },
  {
    key: "governance_risk",
    name: "Governance & Risk",
    weight: 0.17,
    description: "Governance structures, responsible AI practices, regulatory readiness.",
    questions: [
      {
        key: "governance_risk_q1",
        prompt: "What formal AI governance structures exist?",
        options: [
          { level: 1, description: "None; no one is accountable for AI risk or policy." },
          { level: 2, description: "Informal oversight by IT/legal on an as-needed basis." },
          { level: 3, description: "A designated owner or committee reviews AI initiatives periodically." },
          { level: 4, description: "A formal AI governance body with charter, cadence, and cross-functional membership operates." },
          { level: 5, description: "Governance is embedded enterprise-wide, board-level, with continuous policy evolution." },
        ],
      },
      {
        key: "governance_risk_q2",
        prompt: "How mature are your responsible AI practices (bias, fairness, explainability, safety)?",
        options: [
          { level: 1, description: "Not addressed; no awareness of responsible AI risks." },
          { level: 2, description: "Awareness exists but no formal practices or reviews." },
          { level: 3, description: "Defined guidelines exist and are applied to high-risk use cases." },
          { level: 4, description: "Responsible AI reviews are a standard gate for all AI deployments." },
          { level: 5, description: "Responsible AI is a competitive differentiator, independently audited and continuously improved." },
        ],
      },
      {
        key: "governance_risk_q3",
        prompt: "How mature is your regulatory/compliance readiness for AI (e.g., EU AI Act, sector rules)?",
        options: [
          { level: 1, description: "No awareness of applicable AI regulations." },
          { level: 2, description: "Some awareness but no compliance process in place." },
          { level: 3, description: "Compliance requirements are identified and tracked for key use cases." },
          { level: 4, description: "A formal compliance program actively manages AI regulatory risk across the portfolio." },
          { level: 5, description: "Compliance is proactive and audit-ready, informing product and strategy decisions ahead of regulation." },
        ],
      },
    ],
  },
  {
    key: "talent_culture",
    name: "Talent & Culture",
    weight: 0.15,
    description: "AI literacy, culture toward AI-driven change, talent strategy.",
    questions: [
      {
        key: "talent_culture_q1",
        prompt: "What is the level of AI literacy across the organization?",
        options: [
          { level: 1, description: "Minimal awareness of AI concepts outside a small technical team." },
          { level: 2, description: "Pockets of enthusiasm; no formal training exists." },
          { level: 3, description: "Structured AI literacy training is available and taken by some staff." },
          { level: 4, description: "AI literacy is part of standard onboarding/L&D for most functions." },
          { level: 5, description: "AI fluency is an org-wide expectation, reinforced through career paths and incentives." },
        ],
      },
      {
        key: "talent_culture_q2",
        prompt: "How would you characterize the organization's culture toward AI-driven change?",
        options: [
          { level: 1, description: "Skepticism or fear of AI is common; resistance to adoption." },
          { level: 2, description: "Curiosity exists but change is slow and driven by a few champions." },
          { level: 3, description: "Teams are generally open to AI pilots, with visible early wins encouraging adoption." },
          { level: 4, description: "Experimentation and iteration with AI are normalized and rewarded." },
          { level: 5, description: "AI-driven innovation is core to organizational identity, with psychological safety to fail fast and learn." },
        ],
      },
      {
        key: "talent_culture_q3",
        prompt: "How mature is your talent strategy for AI roles (data scientists, ML engineers, prompt engineers, etc.)?",
        options: [
          { level: 1, description: "No dedicated AI roles; work is outsourced or done informally." },
          { level: 2, description: "A few AI specialists hired reactively per project." },
          { level: 3, description: "Defined AI role structure with a hiring plan tied to roadmap needs." },
          { level: 4, description: "Competitive talent strategy (hire/build/partner) with clear career paths for AI roles." },
          { level: 5, description: "AI talent strategy is a differentiator, with strong retention, upskilling, and external reputation." },
        ],
      },
    ],
  },
  {
    key: "technology_tooling",
    name: "Technology & Tooling",
    weight: 0.15,
    description: "Tooling standardization, GenAI/LLM adoption, model lifecycle management.",
    questions: [
      {
        key: "technology_tooling_q1",
        prompt: "How standardized is your AI/ML tooling stack?",
        options: [
          { level: 1, description: "Tools vary team-by-team with no standards; mostly manual processes." },
          { level: 2, description: "Some common tools are used informally, without governance." },
          { level: 3, description: "A recommended toolset exists for common AI/ML tasks." },
          { level: 4, description: "An enterprise-approved platform standardizes tooling across most teams, with support." },
          { level: 5, description: "A fully governed, continuously modernized AI platform is the default for all AI work." },
        ],
      },
      {
        key: "technology_tooling_q2",
        prompt: "How mature is your approach to generative AI / LLM adoption (copilots, chatbots, agents)?",
        options: [
          { level: 1, description: "No formal GenAI use; any usage is unsanctioned \"shadow AI.\"" },
          { level: 2, description: "A few pilots exist, largely unmonitored and inconsistent." },
          { level: 3, description: "Approved GenAI tools are rolled out to specific teams with basic guidelines." },
          { level: 4, description: "GenAI is embedded in defined workflows with usage monitoring and feedback loops." },
          { level: 5, description: "GenAI/agentic systems are core to how work gets done, continuously optimized and scaled." },
        ],
      },
      {
        key: "technology_tooling_q3",
        prompt: "How mature are your model monitoring, evaluation, and lifecycle management practices?",
        options: [
          { level: 1, description: "No monitoring; models are deployed and forgotten." },
          { level: 2, description: "Manual, sporadic checks on model performance." },
          { level: 3, description: "Defined process for periodic model evaluation and retraining." },
          { level: 4, description: "Automated monitoring/alerting for drift, performance, and cost across most models." },
          { level: 5, description: "Full lifecycle management (versioning, automated retraining, rollback) is standard practice." },
        ],
      },
    ],
  },
  {
    key: "value_realization",
    name: "Value Realization",
    weight: 0.15,
    description: "Value measurement, pilot-to-production scaling, AI FinOps.",
    questions: [
      {
        key: "value_realization_q1",
        prompt: "How is AI value (ROI, impact) measured and tracked?",
        options: [
          { level: 1, description: "AI value is not measured; success is anecdotal." },
          { level: 2, description: "Some projects track basic metrics informally, inconsistently." },
          { level: 3, description: "Defined KPIs exist for major AI initiatives, reviewed periodically." },
          { level: 4, description: "A standardized value framework tracks AI ROI across the portfolio, reviewed regularly." },
          { level: 5, description: "Real-time value tracking informs continuous reallocation of AI investment enterprise-wide." },
        ],
      },
      {
        key: "value_realization_q2",
        prompt: "What percentage of AI pilots successfully scale to production and deliver sustained value?",
        options: [
          { level: 1, description: "Few or no pilots have reached production." },
          { level: 2, description: "A handful of pilots have scaled, mostly by chance." },
          { level: 3, description: "A defined pilot-to-production process exists, with moderate success rates." },
          { level: 4, description: "Most pilots follow a structured scaling process with a good success rate." },
          { level: 5, description: "Scaling is systematized and predictable, with a high, consistently measured success rate." },
        ],
      },
      {
        key: "value_realization_q3",
        prompt: "How well are AI costs tracked and tied to business outcomes (FinOps for AI)?",
        options: [
          { level: 1, description: "AI costs are not tracked separately from general IT spend." },
          { level: 2, description: "Costs are tracked at a high level but not tied to outcomes." },
          { level: 3, description: "Cost tracking exists per major initiative with basic chargeback/showback." },
          { level: 4, description: "A defined AI FinOps process ties cost to value across most initiatives." },
          { level: 5, description: "AI cost governance is mature, automated, and directly informs investment decisions." },
        ],
      },
    ],
  },
];

export const ALL_QUESTION_KEYS: string[] = DIMENSIONS.flatMap((d) => d.questions.map((q) => q.key));

export const TOTAL_WEIGHT = DIMENSIONS.reduce((sum, d) => sum + d.weight, 0);
