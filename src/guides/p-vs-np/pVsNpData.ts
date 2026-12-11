export type ComplexityClassId = 'p' | 'np' | 'np-complete' | 'np-hard';

export interface ComplexityClassSpec {
  id: ComplexityClassId;
  label: string;
  formalName: string;
  summary: string;
  examples: string[];
  timeBehavior: string;
}

export interface CoreThesisCard {
  id: string;
  label: string;
  title: string;
  summary: string;
}

export interface ImpactDomain {
  id: string;
  title: string;
  todayStatus: string;
  ifPEqualsNP: string;
}

export const YOUTUBE_EMBED_URL = 'https://www.youtube.com/embed/bUfPsBLylOw?rel=0';
export const YOUTUBE_WATCH_URL = 'https://youtu.be/bUfPsBLylOw?si=VAt_xIB_BMTOW-qL';

export const COMPLEXITY_CLASSES: ComplexityClassSpec[] = [
  {
    id: 'p',
    label: 'P',
    formalName: 'Polynomial Time',
    summary:
      'Problems that can be solved efficiently from scratch—scaling gently (n, n², n³) as input size grows.',
    examples: [
      'Sorting a list of names',
      'Finding the shortest driving route (Dijkstra)',
      'Multiplying large matrices',
    ],
    timeBehavior: 'Fast to solve · Fast to verify',
  },
  {
    id: 'np',
    label: 'NP',
    formalName: 'Nondeterministic Polynomial Time',
    summary:
      'Problems where, once someone hands you a candidate solution, you can verify it is right in polynomial time—even if finding it took far longer.',
    examples: [
      'Every problem already in P',
      'Checking a completed Sudoku grid',
      'Verifying factor pairs multiply to N',
    ],
    timeBehavior: 'Fast to verify · Unknown if always fast to solve',
  },
  {
    id: 'np-complete',
    label: 'NP-Complete',
    formalName: 'Hardest Problems Inside NP',
    summary:
      'The universal bottleneck of NP. Any problem in NP can be translated into an NP-Complete problem in polynomial time—solve one fast, and you solve them all.',
    examples: [
      'Boolean Satisfiability (SAT)',
      'Traveling Salesperson (decision form)',
      'Subset Sum & Graph 3-Coloring',
    ],
    timeBehavior: 'Verifiable in polynomial time · Best known solvers scale exponentially',
  },
  {
    id: 'np-hard',
    label: 'NP-Hard',
    formalName: 'At Least as Hard as NP-Complete',
    summary:
      'Problems at least as hard as anything in NP—including problems so difficult that even verifying a claimed answer is not guaranteed to be fast.',
    examples: [
      'All NP-Complete problems',
      'Optimal Chess / Go on n×n boards',
      'The Halting Problem (undecidable)',
    ],
    timeBehavior: 'May not even be quickly verifiable',
  },
];

export const CORE_THESIS_CARDS: CoreThesisCard[] = [
  {
    id: 'asymmetry',
    label: '01 · The Central Question',
    title: 'Checking vs. Creating',
    summary:
      'Is finding a valid solution inherently harder than recognizing one when shown—or is there always a hidden shortcut?',
  },
  {
    id: 'scaling',
    label: '02 · The Explosion',
    title: 'Why Polynomial vs. Exponential Matters',
    summary:
      'Adding one variable barely nudges n², but doubles 2ⁿ—turning tractable puzzles into multi-century searches.',
  },
  {
    id: 'reductions',
    label: '03 · Linked Fate',
    title: 'All NP-Complete Problems Stand or Fall Together',
    summary:
      'Because NP problems reduce to one another, a fast solver for a single NP-Complete puzzle collapses the entire hierarchy.',
  },
];

export const IMPACT_DOMAINS: ImpactDomain[] = [
  {
    id: 'crypto',
    title: 'Public-Key Cryptography & Digital Trust',
    todayStatus:
      'Security relies on one-way asymmetry: multiplying primes or verifying signatures is effortless, while reversing them appears intractable.',
    ifPEqualsNP:
      'If P = NP with a low-degree practical algorithm, breaking keys becomes roughly as easy as verifying them—undermining classical asymmetric encryption.',
  },
  {
    id: 'optimization',
    title: 'Logistics, Scheduling & Protein Folding',
    todayStatus:
      'Airlines, chip designers, and drug researchers settle for clever heuristics and "good enough" approximations on huge search spaces.',
    ifPEqualsNP:
      'Exact optimal routing, circuit layout, and molecular folding structures could be computed directly instead of approximated.',
  },
  {
    id: 'math',
    title: 'Automated Mathematical Discovery',
    todayStatus:
      'Checking whether a formal proof is valid step-by-step is mechanical (in P), while discovering the proof requires deep human creativity.',
    ifPEqualsNP:
      'Finding a short proof of any theorem would become no harder than verifying one—automating discovery across mathematics.',
  },
];
