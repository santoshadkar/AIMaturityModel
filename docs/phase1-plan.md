# AI Maturity & Transformation Navigator — Phase 1 Plan

## 1. Maturity Model

### 1.1 Dimensions & Weights

| # | Dimension | Weight | What it measures |
|---|---|---|---|
| 1 | Strategy & Vision | 20% | Alignment of AI to business strategy, investment prioritization, exec engagement |
| 2 | Data & Infrastructure | 18% | Data quality/access, compute/MLOps maturity, integration with core systems |
| 3 | Governance & Risk | 17% | Governance structures, responsible AI practices, regulatory readiness |
| 4 | Talent & Culture | 15% | AI literacy, culture toward AI-driven change, talent strategy |
| 5 | Technology & Tooling | 15% | Tooling standardization, GenAI/LLM adoption, model lifecycle management |
| 6 | Value Realization | 15% | Value measurement, pilot-to-production scaling, AI FinOps |

Weights sum to 100%. Strategy and Governance are weighted slightly higher since they're the biggest differentiators between organizations that stall at "pilot purgatory" vs. scale AI successfully.

### 1.2 Five-Level Scale (applies to every dimension)

| Level | Label | General description |
|---|---|---|
| 1 | Ad hoc | Reactive, undocumented, individual-driven |
| 2 | Emerging | Awareness exists; efforts are informal and inconsistent |
| 3 | Defined | Documented processes/ownership exist for key activities |
| 4 | Managed | Standardized, measured, and actively governed across the org |
| 5 | Optimized | Continuously improved, embedded in how the org operates, a source of advantage |

### 1.3 Question Set (18 questions — 3 per dimension, ~8–10 min to complete)

Each question is answered by selecting the level description (1–5) that best matches the org today — executives pick a description, not a raw number, to keep answers grounded and comparable.

**Strategy & Vision (20%)**
1. *How clearly is AI strategy linked to overall business strategy?*
   1. No formal AI strategy exists; initiatives are opportunistic and disconnected from business goals.
   2. Awareness of AI's potential exists, but strategy is informal and undocumented.
   3. A written AI strategy exists, sponsored by a senior leader, aligned to 1–2 business priorities.
   4. AI strategy is embedded in corporate strategy, with clear multi-year objectives and executive sponsorship.
   5. AI strategy is a core driver of business strategy, revisited regularly, and shapes competitive positioning.
2. *How are AI investment decisions prioritized?*
   1. Ad hoc requests approved case-by-case with no shared criteria.
   2. Some informal criteria exist but are inconsistently applied.
   3. A defined business-case process (ROI/impact) is used for major AI investments.
   4. A portfolio approach balances quick wins and strategic bets, reviewed quarterly.
   5. AI investment is dynamically rebalanced against a value framework tied to enterprise OKRs.
3. *How aware and engaged is executive leadership in AI initiatives?*
   1. Executives delegate AI entirely to IT/individual teams with little visibility.
   2. A few executives are personally interested but there's no formal engagement mechanism.
   3. Executive sponsor(s) receive periodic updates on flagship AI initiatives.
   4. The executive committee reviews AI progress regularly against defined goals.
   5. The board and C-suite treat AI as a standing strategic agenda item with active oversight.

**Data & Infrastructure (18%)**
4. *What is the state of data quality and accessibility for AI use cases?*
   1. Data is siloed, inconsistent, and hard to access; no data catalog.
   2. Some datasets are cleaned for specific projects; access is manual and slow.
   3. Core datasets are documented and accessible via defined processes for select teams.
   4. Enterprise data platform provides governed, self-service access to most business units.
   5. Data is treated as a product with SLAs, quality monitoring, and real-time accessibility enterprise-wide.
5. *How mature is your compute/infrastructure for building and running AI/ML workloads?*
   1. No dedicated AI infrastructure; experiments run on individual laptops.
   2. Ad hoc cloud resources are used per project, unmanaged.
   3. A defined cloud environment supports model development with basic MLOps tooling.
   4. Standardized, scalable infrastructure with CI/CD for models is available across teams.
   5. Elastic, optimized infrastructure with automated MLOps pipelines supports enterprise-scale AI.
6. *How integrated is AI/data infrastructure with core business systems (ERP, CRM, etc.)?*
   1. AI tools operate in isolation from core systems.
   2. Manual/batch integrations exist for a few use cases.
   3. Defined APIs connect AI systems to a subset of core business systems.
   4. Most core systems are integrated via a common data/AI platform.
   5. AI is natively embedded in core business systems and workflows enterprise-wide.

**Governance & Risk (17%)**
7. *What formal AI governance structures exist?*
   1. None; no one is accountable for AI risk or policy.
   2. Informal oversight by IT/legal on an as-needed basis.
   3. A designated owner or committee reviews AI initiatives periodically.
   4. A formal AI governance body with charter, cadence, and cross-functional membership operates.
   5. Governance is embedded enterprise-wide, board-level, with continuous policy evolution.
8. *How mature are your responsible AI practices (bias, fairness, explainability, safety)?*
   1. Not addressed; no awareness of responsible AI risks.
   2. Awareness exists but no formal practices or reviews.
   3. Defined guidelines exist and are applied to high-risk use cases.
   4. Responsible AI reviews are a standard gate for all AI deployments.
   5. Responsible AI is a competitive differentiator, independently audited and continuously improved.
9. *How mature is your regulatory/compliance readiness for AI (e.g., EU AI Act, sector rules)?*
   1. No awareness of applicable AI regulations.
   2. Some awareness but no compliance process in place.
   3. Compliance requirements are identified and tracked for key use cases.
   4. A formal compliance program actively manages AI regulatory risk across the portfolio.
   5. Compliance is proactive and audit-ready, informing product and strategy decisions ahead of regulation.

**Talent & Culture (15%)**
10. *What is the level of AI literacy across the organization?*
    1. Minimal awareness of AI concepts outside a small technical team.
    2. Pockets of enthusiasm; no formal training exists.
    3. Structured AI literacy training is available and taken by some staff.
    4. AI literacy is part of standard onboarding/L&D for most functions.
    5. AI fluency is an org-wide expectation, reinforced through career paths and incentives.
11. *How would you characterize the organization's culture toward AI-driven change?*
    1. Skepticism or fear of AI is common; resistance to adoption.
    2. Curiosity exists but change is slow and driven by a few champions.
    3. Teams are generally open to AI pilots, with visible early wins encouraging adoption.
    4. Experimentation and iteration with AI are normalized and rewarded.
    5. AI-driven innovation is core to organizational identity, with psychological safety to fail fast and learn.
12. *How mature is your talent strategy for AI roles (data scientists, ML engineers, prompt engineers, etc.)?*
    1. No dedicated AI roles; work is outsourced or done informally.
    2. A few AI specialists hired reactively per project.
    3. Defined AI role structure with a hiring plan tied to roadmap needs.
    4. Competitive talent strategy (hire/build/partner) with clear career paths for AI roles.
    5. AI talent strategy is a differentiator, with strong retention, upskilling, and external reputation.

**Technology & Tooling (15%)**
13. *How standardized is your AI/ML tooling stack?*
    1. Tools vary team-by-team with no standards; mostly manual processes.
    2. Some common tools are used informally, without governance.
    3. A recommended toolset exists for common AI/ML tasks.
    4. An enterprise-approved platform standardizes tooling across most teams, with support.
    5. A fully governed, continuously modernized AI platform is the default for all AI work.
14. *How mature is your approach to generative AI / LLM adoption (copilots, chatbots, agents)?*
    1. No formal GenAI use; any usage is unsanctioned "shadow AI."
    2. A few pilots exist, largely unmonitored and inconsistent.
    3. Approved GenAI tools are rolled out to specific teams with basic guidelines.
    4. GenAI is embedded in defined workflows with usage monitoring and feedback loops.
    5. GenAI/agentic systems are core to how work gets done, continuously optimized and scaled.
15. *How mature are your model monitoring, evaluation, and lifecycle management practices?*
    1. No monitoring; models are deployed and forgotten.
    2. Manual, sporadic checks on model performance.
    3. Defined process for periodic model evaluation and retraining.
    4. Automated monitoring/alerting for drift, performance, and cost across most models.
    5. Full lifecycle management (versioning, automated retraining, rollback) is standard practice.

**Value Realization (15%)**
16. *How is AI value (ROI, impact) measured and tracked?*
    1. AI value is not measured; success is anecdotal.
    2. Some projects track basic metrics informally, inconsistently.
    3. Defined KPIs exist for major AI initiatives, reviewed periodically.
    4. A standardized value framework tracks AI ROI across the portfolio, reviewed regularly.
    5. Real-time value tracking informs continuous reallocation of AI investment enterprise-wide.
17. *What percentage of AI pilots successfully scale to production and deliver sustained value?*
    1. Few or no pilots have reached production.
    2. A handful of pilots have scaled, mostly by chance.
    3. A defined pilot-to-production process exists, with moderate success rates.
    4. Most pilots follow a structured scaling process with a good success rate.
    5. Scaling is systematized and predictable, with a high, consistently measured success rate.
18. *How well are AI costs tracked and tied to business outcomes (FinOps for AI)?*
    1. AI costs are not tracked separately from general IT spend.
    2. Costs are tracked at a high level but not tied to outcomes.
    3. Cost tracking exists per major initiative with basic chargeback/showback.
    4. A defined AI FinOps process ties cost to value across most initiatives.
    5. AI cost governance is mature, automated, and directly informs investment decisions.

### 1.4 Scoring Rubric

1. Each question is scored 1–5 (the level the exec selects).
2. **Dimension score** = simple average of its 3 question scores (1.0–5.0).
3. **Overall maturity score** = weighted sum of the 6 dimension scores using the weights in §1.1 (1.0–5.0 scale).
4. **Overall level** is mapped from the overall score:
   - 1.0–1.8 → Level 1, Ad hoc
   - 1.81–2.6 → Level 2, Emerging
   - 2.61–3.4 → Level 3, Defined
   - 3.41–4.2 → Level 4, Managed
   - 4.21–5.0 → Level 5, Optimized
5. **Gap dimensions**: any dimension scoring ≥0.5 below the overall score is flagged as a "gap" in the narrative summary and used to weight the Decision Engine's recommendations (e.g., low Governance & Risk score → the governance/steering-committee outputs get more prescriptive, less "you're already doing this").

## 2. Prisma Schema (Postgres via Neon)

```prisma
enum UserRole {
  ADMIN
  CONTRIBUTOR
}

enum AssessmentStatus {
  DRAFT
  COMPLETED
}

enum RecommendationType {
  GOVERNANCE_STRUCTURE
  STEERING_COMMITTEE
  CENTER_OF_EXCELLENCE
  ROADMAP
  VALUE_FRAMEWORK
  FINOPS
}

model Org {
  id          String       @id @default(cuid())
  name        String
  industry    String?
  createdAt   DateTime     @default(now())
  users       User[]
  assessments Assessment[]
}

// Auth.js (NextAuth) Prisma adapter requires User/Account/Session/VerificationToken
// shapes close to this; org fields are additive on top of the adapter's required fields.
model User {
  id            String    @id @default(cuid())
  name          String?
  email         String    @unique
  emailVerified DateTime?
  image         String?
  role          UserRole  @default(CONTRIBUTOR)
  orgId         String
  org           Org       @relation(fields: [orgId], references: [id])
  accounts      Account[]
  sessions      Session[]
  assessments   Assessment[] @relation("CreatedBy")
  createdAt     DateTime  @default(now())
}

model Account {
  // standard Auth.js Prisma adapter fields (provider, providerAccountId, tokens, etc.)
  id                String  @id @default(cuid())
  userId            String
  type              String
  provider          String
  providerAccountId String
  refresh_token     String? @db.Text
  access_token      String? @db.Text
  expires_at        Int?
  token_type        String?
  scope             String?
  id_token          String? @db.Text
  session_state     String?
  user              User    @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([provider, providerAccountId])
}

model Session {
  id           String   @id @default(cuid())
  sessionToken String   @unique
  userId       String
  expires      DateTime
  user         User     @relation(fields: [userId], references: [id], onDelete: Cascade)
}

model VerificationToken {
  identifier String
  token      String   @unique
  expires    DateTime

  @@unique([identifier, token])
}

model Assessment {
  id              String            @id @default(cuid())
  orgId           String
  org             Org               @relation(fields: [orgId], references: [id])
  createdByUserId String
  createdBy       User              @relation("CreatedBy", fields: [createdByUserId], references: [id])
  status          AssessmentStatus  @default(DRAFT)
  overallScore    Float?
  overallLevel    Int?              // 1-5
  responses       Response[]
  recommendations Recommendation[]
  createdAt       DateTime          @default(now())
  completedAt     DateTime?
}

model Response {
  id           String     @id @default(cuid())
  assessmentId String
  assessment   Assessment @relation(fields: [assessmentId], references: [id], onDelete: Cascade)
  dimensionKey String     // e.g. "strategy_vision"
  questionKey  String     // e.g. "strategy_vision_q1"
  score        Int        // 1-5

  @@unique([assessmentId, questionKey])
}

model Recommendation {
  id           String              @id @default(cuid())
  assessmentId String
  assessment   Assessment          @relation(fields: [assessmentId], references: [id], onDelete: Cascade)
  type         RecommendationType
  content      Json                // structured content, editable in UI
  updatedAt    DateTime            @updatedAt
}
```

Notes:
- The 18 questions themselves live in a static TypeScript config (not a DB table) since they're versioned with the app, not user-editable. `dimensionKey`/`questionKey` in `Response` reference that config.
- `Recommendation.content` is `Json` so each of the 6 decision-engine outputs can have its own structured shape while sharing one table; the UI renders each `type` with a dedicated component.
- Multi-user orgs: `Org` has many `User`s; any user in the org can view/create assessments for that org (row-level scoping by `orgId`, enforced in query layer since Neon/Prisma here won't use Postgres RLS).

## 3. Site Map

```
/                                  Marketing/landing page
/login, /signup                   Auth.js sign-in / org sign-up
/dashboard                        Org home: past assessments list + maturity trend over time
/assessment/new                   Multi-step wizard (18 questions)
/assessment/[id]                  Results dashboard: score, radar chart, narrative
/assessment/[id]/recommendations  Decision engine: 6 structured output sections
/assessment/[id]/export           Print-friendly / PDF export view
/settings/org                     Manage org profile, invite users
/api/auth/[...nextauth]           Auth.js route handler
```

## 4. Confirmed Stack Decisions

- Next.js 16.2.11 (App Router), TypeScript, Tailwind CSS 4.3.3 (CSS-first config)
- Postgres via **Neon**, provisioned through Vercel Marketplace
- **Prisma ORM 6.x** with `@prisma/adapter-neon` driver adapter
- **Auth.js v5** (`@auth/prisma-adapter`) — proceeding despite beta tag, per your fixed-stack instruction
- Recharts for radar/bar charts, react-hook-form + zod for the wizard
