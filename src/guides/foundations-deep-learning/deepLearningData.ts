export type ActivationId = 'sigmoid' | 'tanh' | 'relu';

export interface ActivationSpec {
  id: ActivationId;
  name: string;
  formula: string;
  range: string;
  strength: string;
  caution: string;
  fn: (z: number) => number;
}

export interface LectureArc {
  id: string;
  label: string;
  title: string;
  summary: string;
}

export interface BackpropStage {
  id: string;
  label: string;
  forwardExpr: string;
  backwardExpr: string;
  forwardMeaning: string;
  backwardMeaning: string;
}

export const YOUTUBE_EMBED_URL = 'https://www.youtube.com/embed/II4giR4vOOo?rel=0';
export const YOUTUBE_WATCH_URL = 'https://youtu.be/II4giR4vOOo?si=qr8-mFgPFRhVIDBj';

export const LECTURE_ARCS: LectureArc[] = [
  {
    id: 'perceptron',
    label: '01 · Building Block',
    title: 'The Perceptron & Non-Linearity',
    summary:
      'A single artificial neuron multiplies inputs by weights, adds a bias, and passes the sum through a non-linear activation function.',
  },
  {
    id: 'optimization',
    label: '02 · Learning Signal',
    title: 'Loss Functions & Gradient Descent',
    summary:
      'Training quantifies prediction error via a loss function and iteratively steps weights downhill along the negative gradient.',
  },
  {
    id: 'backprop',
    label: '03 · Credit Assignment',
    title: 'Backpropagation & Regularization',
    summary:
      'The chain rule propagates error backward to every weight, while dropout and early stopping prevent memorizing noise.',
  },
];

export const ACTIVATIONS: ActivationSpec[] = [
  {
    id: 'sigmoid',
    name: 'Sigmoid',
    formula: 'σ(z) = 1 / (1 + e⁻ᶻ)',
    range: '(0, 1)',
    strength: 'Smoothly maps any real score into a probability-like output.',
    caution: 'Gradients flatten near 0 and 1, causing vanishing gradients in deep layers.',
    fn: (z) => 1 / (1 + Math.exp(-z)),
  },
  {
    id: 'tanh',
    name: 'Tanh',
    formula: 'tanh(z) = (eᶻ − e⁻ᶻ) / (eᶻ + e⁻ᶻ)',
    range: '(−1, +1)',
    strength: 'Zero-centered outputs make hidden-layer optimization cleaner than sigmoid.',
    caution: 'Still saturates at large magnitudes where derivatives approach zero.',
    fn: (z) => Math.tanh(z),
  },
  {
    id: 'relu',
    name: 'ReLU',
    formula: 'ReLU(z) = max(0, z)',
    range: '[0, ∞)',
    strength: 'Simple piecewise-linear curve keeps gradients strong for positive activations.',
    caution: 'Neurons stuck below zero output zero gradient ("dead ReLU").',
    fn: (z) => Math.max(0, z),
  },
];

export const BACKPROP_STAGES: BackpropStage[] = [
  {
    id: 'input-hidden',
    label: 'Layer 1 (w₁)',
    forwardExpr: 'h = g(w₁ · x + b₁)',
    backwardExpr: '∂L/∂w₁ = (∂L/∂ŷ) · (∂ŷ/∂h) · (∂h/∂w₁)',
    forwardMeaning: 'Transforms raw input features into a hidden representation.',
    backwardMeaning: 'Receives scaled error through the chain rule across downstream layers.',
  },
  {
    id: 'hidden-out',
    label: 'Output Layer (w₂)',
    forwardExpr: 'ŷ = g(w₂ · h + b₂)',
    backwardExpr: '∂L/∂w₂ = (∂L/∂ŷ) · (∂ŷ/∂w₂)',
    forwardMeaning: 'Combines hidden features into the network prediction ŷ.',
    backwardMeaning: 'Computes immediate weight adjustment from prediction error.',
  },
  {
    id: 'loss',
    label: 'Loss L(ŷ, y)',
    forwardExpr: 'L = ½(ŷ − y)²',
    backwardExpr: '∂L/∂ŷ = (ŷ − y)',
    forwardMeaning: 'Measures how far the prediction landed from ground truth y.',
    backwardMeaning: 'Generates the initial error gradient that starts backpropagation.',
  },
];
