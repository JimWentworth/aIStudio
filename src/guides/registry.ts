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
  {
    directory: 'foundations-deep-learning',
    title: 'MIT 6.S191: Foundations of Deep Learning',
    speaker: 'Alexander Amini (MIT)',
    topic: 'Perceptrons, Gradient Descent & Backpropagation',
  },
  {
    directory: 'stoic-one-liners',
    title: 'Five All-Time Stoic One-Liners',
    speaker: 'Ryan Holiday (@dailystoic)',
    topic: 'Epictetus, Seneca, Marcus Aurelius & Zeno',
  },
  {
    directory: 'p-vs-np',
    title: 'P vs NP: Solving vs. Verifying',
    speaker: 'Commingled Bits (@CommingledBits)',
    topic: 'Computational Complexity & NP-Completeness',
  },
  {
    directory: 'data-center-impacts',
    title: 'Environmental Impacts of Data Centers',
    speaker: 'Andrew Rehn (Prairie Rivers Network / CITL)',
    topic: 'AI Energy Demand, Water Cooling, Grid & Policy',
  },
];
