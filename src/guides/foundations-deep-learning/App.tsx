import { PerceptronHero } from './PerceptronHero';
import { ActivationBoundary } from './ActivationBoundary';
import { GradientDescentLab } from './GradientDescentLab';
import { BackpropAndOverfitting } from './BackpropAndOverfitting';
import { YOUTUBE_WATCH_URL } from './deepLearningData';

export default function App() {
  const scrollToLecture = () => {
    const el = document.getElementById('lecture-video');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-zinc-900 flex flex-col">
      <header className="sticky top-0 z-30 bg-[#F7F6F2]/95 backdrop-blur-xs border-b border-zinc-200/80">
        <div className="max-w-6xl mx-auto px-6 py-3.5 flex items-center justify-between gap-8">
          <a
            href="#perceptron"
            className="font-serif text-lg font-semibold tracking-tight text-zinc-900 whitespace-nowrap shrink-0"
          >
            MIT 6.S191 · Deep Learning
          </a>

          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-600"
            aria-label="Primary sections"
          >
            <a href="#perceptron" className="hover:text-zinc-900 transition-colors whitespace-nowrap shrink-0">
              Perceptron
            </a>
            <a href="#activations" className="hover:text-zinc-900 transition-colors whitespace-nowrap shrink-0">
              Activations
            </a>
            <a href="#gradient-descent" className="hover:text-zinc-900 transition-colors whitespace-nowrap shrink-0">
              Gradient Descent
            </a>
            <a href="#backprop" className="hover:text-zinc-900 transition-colors whitespace-nowrap shrink-0">
              Backpropagation
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={scrollToLecture}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-zinc-900 text-white rounded-lg hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Watch Lecture
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <PerceptronHero />
        <ActivationBoundary />
        <GradientDescentLab />
        <BackpropAndOverfitting />
      </main>

      <footer className="border-t border-zinc-200/80 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            Interactive visual guide to{' '}
            <a
              href={YOUTUBE_WATCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-800 font-medium hover:underline"
            >
              MIT Introduction to Deep Learning | 6.S191
            </a>{' '}
            · Alexander Amini
          </p>
          <div className="flex items-center gap-5 shrink-0">
            <a href="../" className="text-zinc-700 hover:text-zinc-900 transition-colors whitespace-nowrap">
              ← All Guides
            </a>
            <a href="#perceptron" className="text-zinc-700 hover:text-zinc-900 transition-colors whitespace-nowrap">
              Back to top
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
