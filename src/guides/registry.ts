export interface GuideEntry {
  directory: string;
  title: string;
  speaker: string;
  topic: string;
}

export const GUIDE_REGISTRY: GuideEntry[] = [
  {
    directory: 'expert-prompt',
    title: 'AI Hack: The Expert Prompt, Upgraded For 2026',
    speaker: 'Nate B. Jones',
    topic: 'Prompt Architecture & Root-Cause Reframing',
  },
  {
    directory: 'six-math-essentials',
    title: 'Six Math Essentials & Math 2.0',
    speaker: 'Terence Tao (Harvard Science Book Talk)',
    topic: 'Six Mathematical Pillars & AI Proof Abundance',
  },
];
