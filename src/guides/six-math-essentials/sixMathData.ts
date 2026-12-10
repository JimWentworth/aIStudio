export type PillarId =
  | 'numbers'
  | 'algebra'
  | 'geometry'
  | 'probability'
  | 'analysis'
  | 'dynamics';

export interface MathPillar {
  id: PillarId;
  index: string;
  name: string;
  tagline: string;
  coreIdea: string;
  intuitionGap: string;
  mathReveal: string;
  formulaLabel: string;
  connectedTo: PillarId[];
  bridgeNote: string;
  // Constellation coordinates inside 520x360 SVG
  cx: number;
  cy: number;
}

export interface TalkHighlight {
  id: string;
  label: string;
  title: string;
  summary: string;
}

export interface BridgeScenario {
  id: string;
  title: string;
  context: string;
  pillarsUsed: PillarId[];
  contributions: Record<string, string>;
  synthesisOutcome: string;
}

export interface MathEraShift {
  dimension: string;
  math1: string;
  math2: string;
}

export const YOUTUBE_EMBED_URL = 'https://www.youtube.com/embed/uJ9DCl6gAgE?rel=0';
export const YOUTUBE_WATCH_URL = 'https://youtu.be/uJ9DCl6gAgE?si=MieHFzXjLadBsCDG';

export const TALK_HIGHLIGHTS: TalkHighlight[] = [
  {
    id: 'demystify',
    label: 'Core Thesis',
    title: 'Math Beyond Formulas',
    summary:
      'Mathematics is not rote symbol manipulation—it is a creative, interconnected toolkit for reasoning beyond direct human senses.',
  },
  {
    id: 'six-pillars',
    label: 'The Framework',
    title: 'Six Interlocking Essentials',
    summary:
      'Numbers, Algebra, Geometry, Probability, Analysis, and Dynamics form a single cognitive architecture from ancient counting to modern research.',
  },
  {
    id: 'math-two',
    label: 'AI & Future',
    title: 'From Proof Scarcity to Math 2.0',
    summary:
      'In conversation with Lauren K. Williams, Tao explains how AI turns rare proofs into abundant candidates—shifting mathematicians toward framing and verification.',
  },
];

export const MATH_PILLARS: MathPillar[] = [
  {
    id: 'numbers',
    index: '01',
    name: 'Numbers',
    tagline: 'Gateway to quantitative thinking',
    coreIdea:
      'Numbers turn vague impressions of size into exact measurement, ratios, and orders of magnitude that scale across vastly different worlds.',
    intuitionGap:
      'Human intuition perceives differences additively, easily misjudging exponential leaps and orders of magnitude.',
    mathReveal:
      'Logarithmic and proportional scaling reveals hidden structure across 12+ orders of magnitude.',
    formulaLabel: 'Scale = 10^k · Multiplicative steps',
    connectedTo: ['algebra', 'probability', 'analysis'],
    bridgeNote:
      'Numbers supply the raw magnitudes that Algebra abstracts and Probability weights.',
    cx: 260,
    cy: 56,
  },
  {
    id: 'algebra',
    index: '02',
    name: 'Algebra',
    tagline: 'Gateway to abstraction & symmetry',
    coreIdea:
      'By replacing concrete numbers with symbols, algebra isolates pure relationships and symmetries so one insight solves countless problems at once.',
    intuitionGap:
      'Arithmetic solves one fixed case at a time without exposing what stays invariant when inputs change.',
    mathReveal:
      'Symbolic structure exposes conserved quantities, balance, and transformation symmetries.',
    formulaLabel: 'f(x + Δ) ↔ Structural invariant',
    connectedTo: ['numbers', 'geometry', 'dynamics'],
    bridgeNote:
      'Algebra encodes Geometry into coordinates and writes the rules that drive Dynamics.',
    cx: 432,
    cy: 122,
  },
  {
    id: 'geometry',
    index: '03',
    name: 'Geometry',
    tagline: 'Calculating beyond what we can see',
    coreIdea:
      'Geometry lets us deduce unreachable distances, hidden curvature, and higher-dimensional spaces using angles, triangles, and spatial invariants.',
    intuitionGap:
      'Direct sight fails beyond our horizon, in microscopic realms, or in spaces above three dimensions.',
    mathReveal:
      'Angular ratios and metric invariants measure the Earth, stars, and abstract data spaces from afar.',
    formulaLabel: 'd = b · tan(θ) · Indirect sight',
    connectedTo: ['algebra', 'analysis', 'dynamics'],
    bridgeNote:
      'Geometry anchors Analysis in tangent slopes and gives Dynamics a visual phase space.',
    cx: 432,
    cy: 248,
  },
  {
    id: 'probability',
    index: '04',
    name: 'Probability',
    tagline: 'Navigating uncertainty rigorously',
    coreIdea:
      'Rather than guessing in the dark, probability assigns exact structure to randomness—distinguishing signal from noise as samples accumulate.',
    intuitionGap:
      'Small samples trigger false patterns; human intuition overreacts to short streaks of luck.',
    mathReveal:
      'As independent trials grow, empirical frequency converges reliably toward underlying truth.',
    formulaLabel: 'P̄ₙ → p as n → ∞',
    connectedTo: ['numbers', 'analysis'],
    bridgeNote:
      'Probability combines quantitative counting with Analysis limits to tame randomness.',
    cx: 260,
    cy: 314,
  },
  {
    id: 'analysis',
    index: '05',
    name: 'Analysis',
    tagline: 'Taming the infinitely large or small',
    coreIdea:
      'Analysis gives rigorous footing to limits, continuity, and infinite sums—turning smooth curves into countable sequences of fine approximations.',
    intuitionGap:
      'Infinity breeds paradoxes when treated casually, as in Zeno’s endless subdivisions.',
    mathReveal:
      'Controlled error bounds prove when infinite refinements converge to an exact, finite value.',
    formulaLabel: 'lim(n→∞) Pₙ = 2πr',
    connectedTo: ['numbers', 'geometry', 'probability', 'dynamics'],
    bridgeNote:
      'Analysis is the rigor engine linking discrete Geometry, Probability convergence, and continuous Dynamics.',
    cx: 88,
    cy: 248,
  },
  {
    id: 'dynamics',
    index: '06',
    name: 'Dynamics',
    tagline: 'The mathematics of change',
    coreIdea:
      'Dynamics studies how states evolve step by step or continuously—explaining orbits, equilibria, feedback loops, and tipping points into chaos.',
    intuitionGap:
      'Static snapshots hide whether a system settles peacefully, oscillates forever, or diverges wildly.',
    mathReveal:
      'Simple iterative rules generate rich trajectories governed by attractors and bifurcation thresholds.',
    formulaLabel: 'xₜ₊₁ = r · xₜ · (1 − xₜ)',
    connectedTo: ['algebra', 'geometry', 'analysis'],
    bridgeNote:
      'Dynamics synthesizes Algebraic rules, Geometric trajectories, and Analytic limits over time.',
    cx: 88,
    cy: 122,
  },
];

export const BRIDGE_SCENARIOS: BridgeScenario[] = [
  {
    id: 'cosmic-distance',
    title: 'Measuring the Distance to Stars',
    context: 'We cannot stretch a tape measure across light-years—math bridges the gap.',
    pillarsUsed: ['numbers', 'geometry', 'analysis'],
    contributions: {
      numbers: 'Provides scientific notation and astronomical baseline units (AU, parsecs).',
      geometry: 'Uses Earth’s orbital diameter and parallax angles to triangulate distant targets.',
      analysis: 'Bounds tiny angular measurement errors when angles approach zero.',
    },
    synthesisOutcome:
      'Parallax turns a 2-AU orbital shift into an exact cosmic ruler.',
  },
  {
    id: 'ai-training',
    title: 'Training a Modern AI Model',
    context: 'Large models blend optimization, high-dimensional space, and statistical sampling.',
    pillarsUsed: ['algebra', 'geometry', 'probability', 'analysis'],
    contributions: {
      algebra: 'Encodes billions of weights and attention matrices cleanly.',
      geometry: 'Treats meanings and loss landscapes as vectors and curved surfaces.',
      probability: 'Models token distributions, uncertainty, and stochastic sampling.',
      analysis: 'Drives gradient descent via smooth derivatives and convergence rates.',
    },
    synthesisOutcome:
      'Four essentials operate together inside every single training step.',
  },
  {
    id: 'climate-epidemic',
    title: 'Forecasting Complex Systems',
    context: 'Weather, ecosystems, and epidemics evolve through noisy feedback loops.',
    pillarsUsed: ['probability', 'analysis', 'dynamics'],
    contributions: {
      probability: 'Quantifies ensemble forecast uncertainty instead of false single-point certainty.',
      analysis: 'Discretizes continuous differential equations into computable time steps.',
      dynamics: 'Identifies tipping points, attractors, and exponential sensitivity to initial conditions.',
    },
    synthesisOutcome:
      'Reveals both what can be predicted reliably and where horizons break down.',
  },
];

export const MATH_ERA_SHIFTS: MathEraShift[] = [
  {
    dimension: 'Core Constraint',
    math1: 'Proof Scarcity — finding any valid solution requires immense manual effort.',
    math2: 'Proof Abundance — AI generates candidate arguments faster than humans can read them.',
  },
  {
    dimension: 'Primary Human Role',
    math1: 'Solo problem-solver grinding out algebraic derivations and lemma chains.',
    math2: 'Question-framer, interpreter, and orchestrator turning raw results into insight.',
  },
  {
    dimension: 'Trust & Verification',
    math1: 'Peer-review intuition and line-by-line human checking of journal manuscripts.',
    math2: 'Formal proof assistants (such as Lean) acting as an incorruptible logic compiler.',
  },
  {
    dimension: 'Measure of Progress',
    math1: 'Counting individual papers and isolated theorem proofs.',
    math2: 'Building shared, verified knowledge graphs and human-readable narratives.',
  },
];
