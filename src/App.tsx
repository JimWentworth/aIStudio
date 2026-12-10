import { useState } from 'react';
import { ConstellationHero } from './components/ConstellationHero';
import { SixEssentialsSandbox } from './components/SixEssentialsSandbox';
import { BridgeExplorer } from './components/BridgeExplorer';
import { MathTwoVisualizer } from './components/MathTwoVisualizer';
import { PillarId, YOUTUBE_WATCH_URL } from './data/sixMathData';

export default function App() {
  const [selectedPillar, setSelectedPillar] = useState<PillarId>('numbers');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenInSandbox = (id: PillarId) => {
    setSelectedPillar(id);
    scrollToSection('sandbox');
  };

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-zinc-900 flex flex-col">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-[#F7F6F2]/95 backdrop-blur-xs border-b border-zinc-200/80">
        <div className="max-w-6xl mx-auto px-6 py-3.5 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#pillars"
            className="font-serif text-lg font-semibold tracking-tight text-zinc-900 whitespace-nowrap shrink-0"
          >
            Six Math Essentials
          </a>

          {/* Zone 2: 4 single-line nav links */}
          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-600"
            aria-label="Primary sections"
          >
            <a
              href="#pillars"
              className="hover:text-zinc-900 transition-colors whitespace-nowrap shrink-0"
            >
              Constellation
            </a>
            <a
              href="#sandbox"
              className="hover:text-zinc-900 transition-colors whitespace-nowrap shrink-0"
            >
              Math Sandbox
            </a>
            <a
              href="#interconnections"
              className="hover:text-zinc-900 transition-colors whitespace-nowrap shrink-0"
            >
              Interconnections
            </a>
            <a
              href="#math-two"
              className="hover:text-zinc-900 transition-colors whitespace-nowrap shrink-0"
            >
              Math 2.0
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('talk-video')}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-zinc-900 text-white rounded-lg hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Watch Talk
            </button>
          </div>
        </div>
      </header>

      {/* Main Interactive Visual Guide */}
      <main className="flex-1">
        <ConstellationHero
          selectedPillar={selectedPillar}
          onSelectPillar={setSelectedPillar}
          onOpenInSandbox={handleOpenInSandbox}
        />
        <SixEssentialsSandbox
          selectedPillar={selectedPillar}
          onSelectPillar={setSelectedPillar}
        />
        <BridgeExplorer onJumpToPillar={handleOpenInSandbox} />
        <MathTwoVisualizer />
      </main>

      {/* Quiet Archival Footer */}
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
              Terence Tao, Six Math Essentials
            </a>{' '}
            · Harvard Science Book Talks and Research Lectures
          </p>
          <a
            href="#pillars"
            className="text-zinc-700 hover:text-zinc-900 transition-colors whitespace-nowrap shrink-0"
          >
            Back to top
          </a>
        </div>
      </footer>
    </div>
  );
}
