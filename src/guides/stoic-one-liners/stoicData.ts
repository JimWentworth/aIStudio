export type StoicId =
  | 'epictetus'
  | 'seneca'
  | 'marcus-opinions'
  | 'marcus-no-opinion'
  | 'zeno';

export interface StoicMaxime {
  id: StoicId;
  index: string;
  philosopher: string;
  timestamp: string;
  timeSeconds: number;
  domain: string;
  quote: string;
  elaboration: string;
  practiceQuestion: string;
  // Compass coordinates in 520x340 SVG
  cx: number;
  cy: number;
}

export interface JudgmentTrigger {
  id: string;
  title: string;
  rawEvent: string;
  addedOpinion: string;
  emotionalCost: string;
  objectiveView: string;
}

export interface ChoicePair {
  id: string;
  easyLabel: string;
  easyDetail: string;
  beautifulLabel: string;
  beautifulDetail: string;
}

export const VIDEO_SRC = '../assets/aistudio/five_stoic_one_liners_b29322b6.MP4';

export const STOIC_MAXIMS: StoicMaxime[] = [
  {
    id: 'epictetus',
    index: '01',
    philosopher: 'Epictetus',
    timestamp: '00:04',
    timeSeconds: 4,
    domain: 'Character & Choice',
    quote: '“If you want to be beautiful, make beautiful choices.”',
    elaboration:
      'Pick the hard thing, not the easy thing. Pick kindness instead of responding in kind. Delay gratification and choose decency—beauty is built through daily action.',
    practiceQuestion:
      'In this moment, what is the harder, kinder, more decent choice available to me?',
    cx: 260,
    cy: 58,
  },
  {
    id: 'seneca',
    index: '02',
    philosopher: 'Seneca',
    timestamp: '00:18',
    timeSeconds: 18,
    domain: 'Anticipatory Dread',
    quote: '“We suffer more in imagination than we do in reality.”',
    elaboration:
      'Catastrophizing is a misuse of creativity. We suffer before it is necessary—and therefore suffer far more than reality actually demands.',
    practiceQuestion:
      'Am I reacting to a present fact right in front of me, or rehearsing a future story?',
    cx: 416,
    cy: 144,
  },
  {
    id: 'marcus-opinions',
    index: '03',
    philosopher: 'Marcus Aurelius',
    timestamp: '00:34',
    timeSeconds: 34,
    domain: 'Self-Trust vs. Crowd',
    quote:
      '“We all love ourselves more than other people, yet care more about their opinion than our own.”',
    elaboration:
      'You live inside your own mind. You know what you value, what you enjoy, and what matters—why let outside approval dictate the quality of your life?',
    practiceQuestion:
      'Would I still want this path if nobody else could applaud or criticize it?',
    cx: 356,
    cy: 282,
  },
  {
    id: 'marcus-no-opinion',
    index: '04',
    philosopher: 'Marcus Aurelius',
    timestamp: '00:52',
    timeSeconds: 52,
    domain: 'Non-Judgment',
    quote: '“You always have the power to have no opinion.”',
    elaboration:
      'Things are not asking to be judged by you. See an event as objective, outside you, and simply what it is—without forcing yourself to get worked up.',
    practiceQuestion:
      'If I strip away my emotional label, what are the bare objective facts here?',
    cx: 164,
    cy: 282,
  },
  {
    id: 'zeno',
    index: '05',
    philosopher: 'Zeno',
    timestamp: '01:10',
    timeSeconds: 70,
    domain: 'Attention & Listening',
    quote: '“We have two ears and one mouth for a reason.”',
    elaboration:
      'Nature built an asymmetric ratio into how we engage with the world: we could all use to talk less and listen more.',
    practiceQuestion:
      'Am I listening to understand what is actually being said, or waiting for my turn to speak?',
    cx: 104,
    cy: 144,
  },
];

export const JUDGMENT_TRIGGERS: JudgmentTrigger[] = [
  {
    id: 'criticism',
    title: 'Sharp Criticism at Work',
    rawEvent: 'A colleague left blunt notes questioning part of your proposal.',
    addedOpinion: '“They don’t respect me, and everyone will think I’m incompetent.”',
    emotionalCost: 'Defensive spike, rumination, reactive reply.',
    objectiveView:
      'Text on a screen highlights two unclear assumptions—which can be fixed or clarified in 10 minutes.',
  },
  {
    id: 'delay',
    title: 'Unexpected Travel Delay',
    rawEvent: 'Your flight departure moved back by 90 minutes.',
    addedOpinion: '“My whole day is ruined; why does this always happen to me?”',
    emotionalCost: 'Agitation, pacing, wasted energy on an unchangeable schedule.',
    objectiveView:
      'Departure is now 90 minutes later than printed. You just gained 90 uninterrupted minutes to read or rest.',
  },
  {
    id: 'silence',
    title: 'Unanswered Message',
    rawEvent: 'Someone has not replied to a message sent yesterday.',
    addedOpinion: '“They must be upset with me or intentionally ignoring me.”',
    emotionalCost: 'Imaginary conflict, checking phone repeatedly.',
    objectiveView:
      'No reply has arrived yet. Their schedule and inbox are outside your visibility and control.',
  },
];

export const CHOICE_PAIRS: ChoicePair[] = [
  {
    id: 'effort',
    easyLabel: 'Take the effortless shortcut',
    easyDetail: 'Avoids immediate friction, leaves character untrained.',
    beautifulLabel: 'Pick the hard, principled thing',
    beautifulDetail: 'Builds resilience and quiet self-respect.',
  },
  {
    id: 'kindness',
    easyLabel: 'Respond in kind when provoked',
    easyDetail: 'Mirrors someone else’s worst impulse.',
    beautifulLabel: 'Pick kindness and restraint',
    beautifulDetail: 'Breaks escalation and keeps your standards intact.',
  },
  {
    id: 'gratification',
    easyLabel: 'Chase instant gratification',
    easyDetail: 'Trades long-term peace for fleeting comfort.',
    beautifulLabel: 'Delay gratification & stay decent',
    beautifulDetail: 'Compounds trust with yourself over time.',
  },
];
