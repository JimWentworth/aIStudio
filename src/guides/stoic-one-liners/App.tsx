import { useState } from 'react';
import { StoicHero } from './StoicHero';
import { MindFilterLab } from './MindFilterLab';
import { ChoiceAndListeningLab } from './ChoiceAndListeningLab';
import { StoicReframePractice } from './StoicReframePractice';
import { StoicId } from './stoicData';

export default function App() {
  const [selectedId, setSelectedId] = useState<StoicId>('epictetus');

  const scrollToPractice = () => {
    const el = document.getElementById('practice');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-zinc-900 flex flex-col">
      <header className="sticky top-0 z-30 bg-[#F7F6F2]/95 backdrop-blur-xs border-b border-zinc-200/80">
        <div className="max-w-6xl mx-auto px-6 py-3.5 flex items-center justify-between gap-8">
          <a
            href="#compass"
            className="font-serif text-lg font-semibold tracking-tight text-zinc-900 whitespace-nowrap shrink-0"
          >
            Five Stoic One-Liners
          </a>

          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-600"
            aria-label="Primary sections"
          >
            <a href="#compass" className="hover:text-zinc-900 transition-colors whitespace-nowrap shrink-0">
              Compass
            </a>
            <a href="#mind-filter" className="hover:text-zinc-900 transition-colors whitespace-nowrap shrink-0">
              Mind Filter
            </a>
            <a href="#choices" className="hover:text-zinc-900 transition-colors whitespace-nowrap shrink-0">
              Daily Ratios
            </a>
            <a href="#practice" className="hover:text-zinc-900 transition-colors whitespace-nowrap shrink-0">
              Practice
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={scrollToPractice}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-zinc-900 text-white rounded-lg hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Daily Reframe
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <StoicHero selectedId={selectedId} onSelectId={setSelectedId} />
        <MindFilterLab />
        <ChoiceAndListeningLab />
        <StoicReframePractice selectedId={selectedId} onSelectId={setSelectedId} />
      </main>

      <footer className="border-t border-zinc-200/80 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            Visual guide to the concepts shared by{' '}
            <span className="text-zinc-800 font-medium">@dailystoic</span> · Five All-Time One-Liners from the Ancient Stoics
          </p>
          <div className="flex items-center gap-5 shrink-0">
            <a href="../" className="text-zinc-700 hover:text-zinc-900 transition-colors whitespace-nowrap">
              ← All Guides
            </a>
            <a href="#compass" className="text-zinc-700 hover:text-zinc-900 transition-colors whitespace-nowrap">
              Back to top
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
