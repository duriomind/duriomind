export interface ProcessStep {
  step: string;
  phase: string;
  title: string;
  description: string;
  outcome: string;
}

export interface ClientStage {
  stage: string;
  timing: string;
  title: string;
  description: string;
  guarantee: string;
}

export const clientStagesData: ClientStage[] = [
  {
    stage: "STAGE 01",
    timing: "BEFORE BUILD",
    title: "Agree the Scope",
    description:
      "We document requirements, deliverables, exclusions, fees and milestones before development starts.",
    guarantee: "No unexpected billing shifts.",
  },
  {
    stage: "STAGE 02",
    timing: "DURING BUILD",
    title: "Keep Progress Visible",
    description:
      "We share focused reviews, collect consolidated feedback and record approved changes before expanding scope.",
    guarantee: "Milestones verified jointly.",
  },
  {
    stage: "STAGE 03",
    timing: "AT HANDOVER",
    title: "Close the Loop",
    description:
      "We test the agreed functionality, confirm acceptance and hand over the deliverables covered by the agreement.",
    guarantee: "Clean code ownership & assets.",
  },
];

export const processStepsData: ProcessStep[] = [
  {
    step: "STEP 01",
    phase: "DISCOVER",
    title: "Understand the Need",
    description:
      "We discuss your goals, users, current process, constraints and what success should look like.",
    outcome: "Target Outcome Defined",
  },
  {
    step: "STEP 02",
    phase: "DEFINE",
    title: "Agree the Scope",
    description:
      "We document features, exclusions, milestones, timelines and the investment before work begins.",
    outcome: "Written Specifications",
  },
  {
    step: "STEP 03",
    phase: "BUILD",
    title: "Design and Develop",
    description:
      "We build in focused stages, share progress and test the agreed functionality with you.",
    outcome: "Structured Reviews",
  },
  {
    step: "STEP 04",
    phase: "LAUNCH",
    title: "Review and Hand Over",
    description:
      "We complete acceptance checks, prepare deployment and hand over the agreed deliverables.",
    outcome: "Deployment & Handover",
  },
];

export const techStackPills = [
  "TypeScript",
  "React / Next.js",
  "Node.js",
  "PostgreSQL",
  "Redis",
  "Cloud Infrastructure",
];

