export interface VideoChapter {
  id: string;
  timeSeconds: number;
  timestamp: string;
  title: string;
  summary: string;
  quote: string;
}

export interface PipelineStep {
  id: string;
  stepNumber: string;
  title: string;
  shortLabel: string;
  role: string;
  description: string;
  videoQuote: string;
  timestamp: string;
  naiveContrast: string;
}

export interface DomainExample {
  id: 'design' | 'product' | 'real-estate' | 'exercise';
  label: string;
  nonExpertRole: string;
  naiveUserPrompt: string;
  framingTrapTitle: string;
  naiveAiResponse: string;
  evaluationDilemma: string;
  rootCauseDiagnosis: string;
  simplestSolution: string;
  toolsAndSkills: string[];
  fullProposalSummary: string;
  customGoalSeed: string;
}

export interface PromptClause {
  id: string;
  index: string;
  label: string;
  clauseText: string;
  cognitiveShift: string;
  preventsFailure: string;
  accentColor: 'cobalt' | 'teal' | 'amber' | 'ink';
}

export const VIDEO_SRC = '../assets/aistudio/v15044gf0000dbcktmfog65hav67hmj0_a1d07996.mp4';

export const VIDEO_CHAPTERS: VideoChapter[] = [
  {
    id: 'paradox',
    timeSeconds: 0,
    timestamp: '00:00',
    title: 'The Expertise Catch-22',
    summary:
      'We ask AI to do work we do not understand—yet AI needs us to be expert enough to frame the ask properly.',
    quote:
      '“The problem with that is not that AI can’t do it. It’s that AI needs us to be expert enough to ask it correctly.”',
  },
  {
    id: 'domains',
    timeSeconds: 25,
    timestamp: '00:25',
    title: 'Outside Your Skill Set',
    summary:
      'Applies anywhere you lack domain fluency—design, product strategy, real estate listings, or fitness.',
    quote:
      '“It’ll propose a solution and you’ll be like, I don’t know how to evaluate this. Is this good or not?”',
  },
  {
    id: 'prompt-hack',
    timeSeconds: 48,
    timestamp: '00:48',
    title: 'The 2026 Expert Prompt',
    summary:
      'Instruct AI to trace root causes, find the simplest solution, and specify minimal required tools and skills.',
    quote:
      '“Go back to root causes. Fully identify the problem, even if I haven’t expressed it correctly.”',
  },
  {
    id: 'unlock',
    timeSeconds: 94,
    timestamp: '01:34',
    title: 'Breaking the Framing Lock',
    summary:
      'Explicitly tell the model not to lock onto your wording—unlocking deep training priors instead of surface persona.',
    quote:
      '“Don’t get locked into what I said, ‘cause I’m not the expert… go back and look and see what a proper expert would do.”',
  },
];

export const PIPELINE_STEPS: PipelineStep[] = [
  {
    id: 'decouple',
    stepNumber: '01',
    title: 'Break the Framing Lock',
    shortLabel: 'Decouple',
    role: 'Permission to Override',
    description:
      'Standard prompts treat your wording as a fixed constraint. Step 1 gives the AI explicit permission to discard your novice framing and anchor on expert domain priors instead.',
    videoQuote: '“Don’t get locked into what I said, ‘cause I’m not the expert.”',
    timestamp: '01:36',
    naiveContrast:
      '2023 AI accepts your flawed premise verbatim and optimizes inside the wrong box.',
  },
  {
    id: 'root-cause',
    stepNumber: '02',
    title: 'Trace Back to Root Causes',
    shortLabel: 'Root Cause',
    role: 'Problem Redefinition',
    description:
      'Before proposing fixes, the model diagnoses the underlying problem—even if you described symptoms inaccurately or missed the true bottleneck.',
    videoQuote:
      '“Go back to root causes. Fully identify the problem, even if I haven’t expressed it correctly.”',
    timestamp: '00:55',
    naiveContrast:
      '2023 AI puts on an "expert voice" while solving the superficial symptom you typed.',
  },
  {
    id: 'simplest',
    stepNumber: '03',
    title: 'Find the Simplest Possible Solution',
    shortLabel: 'Simplest Path',
    role: 'Unconstrained Search',
    description:
      'Instead of building an elaborate answer around the concepts you happened to mention, the AI scans its training knowledge for the cleanest, lowest-complexity solution.',
    videoQuote:
      '“Come back with the simplest possible solution, whether or not I’ve mentioned it before.”',
    timestamp: '01:06',
    naiveContrast:
      '2023 AI over-engineers a complex answer to justify the buzzwords in your prompt.',
  },
  {
    id: 'tools-skills',
    stepNumber: '04',
    title: 'Configure Minimal Tools & Skills',
    shortLabel: 'Tools & Skills',
    role: 'Capability Audit',
    description:
      'Non-experts rarely know which tools, datasets, or workflows are actually needed. The AI specifies the leanest stack of skills and tools you need to supply or enable.',
    videoQuote:
      '“Find the simplest, clearest possible configuration of skills and tools and say, ‘This is what I need to solve this problem for you.’”',
    timestamp: '01:19',
    naiveContrast:
      '2023 AI guesses silently or hallucinates capability without telling you what inputs matter.',
  },
  {
    id: 'proposal',
    stepNumber: '05',
    title: 'Deliver a Full Solution Proposal',
    shortLabel: 'Proposal',
    role: 'Verifiable Plan',
    description:
      'Finally, the AI synthesizes the root diagnosis, simple architecture, and clear tool requirements into a transparent proposal you can actually evaluate.',
    videoQuote: '“And then come back with a full solution proposal.”',
    timestamp: '01:27',
    naiveContrast:
      '2023 AI dumps raw output with no evaluation rubric—leaving you unsure if it is good or not.',
  },
];

export const DOMAIN_EXAMPLES: DomainExample[] = [
  {
    id: 'design',
    label: 'UI & Visual Design',
    nonExpertRole: 'Founder / Developer without design training',
    naiveUserPrompt:
      '“Act as an expert designer. Make my SaaS dashboard look modern with glowing cards, 6 KPI badges, and a dark neon gradient.”',
    framingTrapTitle: 'Locked into surface aesthetics instead of hierarchy',
    naiveAiResponse:
      'Generates ornate neon glassmorphism cards packed with decorative badges and rainbow charts that look flashy in a screenshot but bury the user’s primary workflow.',
    evaluationDilemma:
      '“It looks shiny, so maybe it’s good? Why do users still look confused when they open it?”',
    rootCauseDiagnosis:
      'The real problem isn’t lack of visual decoration—it is cognitive overload and unclear visual hierarchy. Users need to spot anomalies and act within 3 seconds.',
    simplestSolution:
      'Replace decorative cards with a single focal data table, 1 dominant status metric, and calm neutral surfaces with one restrained accent color for actions.',
    toolsAndSkills: [
      'Typography scale + contrast checker (WCAG AA)',
      '1–2 user task screenshots or workflow goal',
      'Plain HTML/CSS layout prototype before styling',
    ],
    fullProposalSummary:
      'Proposes a 2-zone editorial layout stripping away 70% of chrome, establishes a clear focal anchor, and includes a readability rubric so you can verify why it works.',
    customGoalSeed: 'Redesign an onboarding dashboard where new users keep dropping off',
  },
  {
    id: 'product',
    label: 'Product Management',
    nonExpertRole: 'Engineer or operator stepping into product strategy',
    naiveUserPrompt:
      '“You’re a senior PM. Write a 12-feature roadmap and PRDs for our Q3 AI assistant tab so we catch up to competitors.”',
    framingTrapTitle: 'Locked into feature parity instead of user retention',
    naiveAiResponse:
      'Produces a sprawling 12-item roadmap complete with epics, story points, and generic PRDs—optimizing execution speed toward features users never asked for.',
    evaluationDilemma:
      '“This PRD is super thorough and well-formatted… but is building any of this actually going to move retention?”',
    rootCauseDiagnosis:
      'Jumping straight to a 12-feature roadmap assumes the bottleneck is feature quantity. In reality, users aren’t adopting the core workflow because activation fails in step 2.',
    simplestSolution:
      'Pause all 12 new features. Run 5 structured churn/activation interviews and ship one friction-removing fix to the existing onboarding path.',
    toolsAndSkills: [
      'Last 30 days of funnel drop-off numbers (CSV)',
      '5 raw customer support transcripts or call notes',
      '1-page problem-solution hypothesis template',
    ],
    fullProposalSummary:
      'Delivers a focused diagnostic plan: what metric actually predicts retention, the 3 questions to validate with users this week, and a lean single-bet roadmap.',
    customGoalSeed: 'Decide what to prioritize next quarter for a B2B workflow app with flat retention',
  },
  {
    id: 'real-estate',
    label: 'Real Estate Buying',
    nonExpertRole: 'First-time homebuyer scanning listings',
    naiveUserPrompt:
      '“Act as a real estate expert. Look at this listing description and tell me if $540k is a good deal for a 3-bedroom house.”',
    framingTrapTitle: 'Locked into asking price instead of total risk & comps',
    naiveAiResponse:
      'Praises the renovated kitchen and neighborhood charm from the seller’s marketing copy, concluding the price “seems competitive for the area.”',
    evaluationDilemma:
      '“The AI agreed it sounds nice, but how do I know I’m not overpaying for hidden roof or HOA issues?”',
    rootCauseDiagnosis:
      'Listing copy is curated marketing, not valuation evidence. True house evaluation hinges on price-per-square-foot comps, days-on-market leverage, and deferred capex risk.',
    simplestSolution:
      'Ignore the listing adjectives entirely. Evaluate using 3 objective anchors: recently sold comps within 0.5 miles, age of roof/HVAC/foundation, and tax/HOA carrying cost.',
    toolsAndSkills: [
      '3–5 recently SOLD listings (not active) nearby',
      'Seller disclosure PDF + property tax history',
      'Simple monthly carrying-cost & capex checklist',
    ],
    fullProposalSummary:
      'Outputs a step-by-step buyer inspection scorecard, the exact 4 documents to request from the agent before touring, and a fair-offer range formula.',
    customGoalSeed: 'Evaluate whether a 1978 house listing is fairly priced or hides costly repairs',
  },
  {
    id: 'exercise',
    label: 'Exercise & Fitness',
    nonExpertRole: 'Busy beginner trying to build strength & energy',
    naiveUserPrompt:
      '“Act as a personal trainer. Build me a 6-day push/pull/legs split with supersets and macros so I can get fit fast.”',
    framingTrapTitle: 'Locked into advanced volume instead of adherence',
    naiveAiResponse:
      'Outputs an intense 6-day bodybuilding routine with 24 sets per session and strict macro spreadsheets—designed for an elite athlete, not a beginner.',
    evaluationDilemma:
      '“It looks like a pro workout, so I guess I have to do all 6 days… what happens when I burn out in week two?”',
    rootCauseDiagnosis:
      'The limiting factor for an untrained schedule isn’t exercise variety—it is recovery capacity and weekly consistency. A 6-day split virtually guarantees burnout.',
    simplestSolution:
      'Start with 3 full-body sessions per week (45 minutes each, 4 compound movements) plus a daily step floor—maximizing neuromuscular gains with minimal friction.',
    toolsAndSkills: [
      'Your actual weekly schedule & available equipment',
      'Any joint pain or injury constraints',
      'Simple progression log (add 1 rep or 5 lbs weekly)',
    ],
    fullProposalSummary:
      'Presents a sustainable 8-week foundational ramp, clear warm-up cues, and objective progression rules so you always know if the program is working.',
    customGoalSeed: 'Build a realistic strength and stamina routine while working 50 hours a week',
  },
];

export const PROMPT_CLAUSES: PromptClause[] = [
  {
    id: 'clause-role',
    index: '01',
    label: 'Expert Anchor & Decouple',
    clauseText:
      'You need to act like an expert in this domain. Do not get locked into the exact solution or framing I mentioned, because I am not an expert here.',
    cognitiveShift: 'Releases the model from sycophantic agreement with novice assumptions.',
    preventsFailure: 'Prevents polishing a flawed premise into a convincing-looking mistake.',
    accentColor: 'cobalt',
  },
  {
    id: 'clause-root',
    index: '02',
    label: 'Root-Cause Redefinition',
    clauseText:
      'Go back to root causes and fully identify the underlying problem—even if I haven’t expressed it correctly. Look at the true root causes inside what I am trying to solve.',
    cognitiveShift: 'Forces backward reasoning from symptoms to first-principles diagnosis.',
    preventsFailure: 'Prevents solving the wrong problem efficiently.',
    accentColor: 'teal',
  },
  {
    id: 'clause-simple',
    index: '03',
    label: 'Simplest Solution Search',
    clauseText:
      'Come back with the simplest possible solution, whether or not I have mentioned that approach before.',
    cognitiveShift: 'Searches deep training priors for the lowest-complexity, highest-leverage path.',
    preventsFailure: 'Prevents bloated, jargon-heavy over-engineering.',
    accentColor: 'amber',
  },
  {
    id: 'clause-tools',
    index: '04',
    label: 'Tools & Skills Audit + Proposal',
    clauseText:
      'If there are tools, context, or skills involved that I need to supply or let you use to get this done, identify the simplest, clearest configuration of skills and tools and tell me: "This is what I need to solve this problem for you." Then come back with a full solution proposal.',
    cognitiveShift: 'Surfaces hidden prerequisites and produces a transparent, verifiable plan.',
    preventsFailure: 'Eliminates the "I don’t know how to evaluate this" blindspot.',
    accentColor: 'ink',
  },
];

export function buildComposedPrompt(domain: string, goal: string): string {
  const cleanDomain = domain.trim() || 'this domain';
  const cleanGoal = goal.trim() || 'solve the problem I am about to describe';

  return `I am working on a challenge in ${cleanDomain}: ${cleanGoal}.

You need to act like a true expert in ${cleanDomain}. Do not get locked into the exact framing or approach I mentioned, because I am not an expert in this space.

To help me effectively:
1. Go back to root causes. Fully identify the underlying problem, even if I haven't expressed it accurately.
2. Come back with the simplest possible solution—whether or not I mentioned it before.
3. If there are tools, information, or skills that I need to supply or enable for you to do this properly, find the simplest, clearest configuration of skills and tools and explicitly tell me: "This is what I need to solve this problem for you."
4. Then come back with a full, clear solution proposal and explain how I can evaluate whether it is working.`;
}
