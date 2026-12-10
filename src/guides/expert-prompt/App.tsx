import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { ParadoxVisualizer } from './ParadoxVisualizer';
import { PipelineDiagram } from './PipelineDiagram';
import { DomainSimulator } from './DomainSimulator';
import { PromptAnatomyComposer } from './PromptAnatomyComposer';
import { buildComposedPrompt } from './data';

const DEFAULT_DOMAIN = 'UI & Visual Design';
const DEFAULT_GOAL =
  'Redesign an onboarding dashboard where new users keep dropping off';

export default function App() {
  const [domainInput, setDomainInput] = useState<string>(DEFAULT_DOMAIN);
  const [goalInput, setGoalInput] = useState<string>(DEFAULT_GOAL);
  const [headerCopied, setHeaderCopied] = useState<boolean>(false);

  const handleSendToComposer = (domain: string, goal: string) => {
    setDomainInput(domain);
    setGoalInput(goal);
    const el = document.getElementById('composer');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleHeaderCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildComposedPrompt(domainInput, goalInput));
      setHeaderCopied(true);
      window.setTimeout(() => setHeaderCopied(false), 2000);
    } catch {
      setHeaderCopied(false);
    }
  };

  const handleReset = () => {
    setDomainInput(DEFAULT_DOMAIN);
    setGoalInput(DEFAULT_GOAL);
  };

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-zinc-900 flex flex-col">
      <header className="sticky top-0 z-30 bg-[#F7F6F2]/95 backdrop-blur-xs border-b border-zinc-200/80">
        <div className="max-w-6xl mx-auto px-6 py-3.5 flex items-center justify-between gap-8">
          <a
            href="#paradox"
            className="font-serif text-lg font-semibold tracking-tight text-zinc-900 whitespace-nowrap shrink-0"
          >
            The 2026 Expert Prompt
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-600" aria-label="Primary sections">
            <a href="#paradox" className="hover:text-zinc-900 transition-colors whitespace-nowrap shrink-0">
              The Paradox
            </a>
            <a href="#pipeline" className="hover:text-zinc-900 transition-colors whitespace-nowrap shrink-0">
              Pipeline Shift
            </a>
            <a href="#domains" className="hover:text-zinc-900 transition-colors whitespace-nowrap shrink-0">
              Domain Examples
            </a>
            <a href="#composer" className="hover:text-zinc-900 transition-colors whitespace-nowrap shrink-0">
              Prompt Builder
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={handleHeaderCopy}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-zinc-900 text-white rounded-lg hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {headerCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  <span>Prompt Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy 2026 Prompt</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <ParadoxVisualizer />
        <PipelineDiagram />
        <DomainSimulator onSendToComposer={handleSendToComposer} />
        <PromptAnatomyComposer
          domainInput={domainInput}
          goalInput={goalInput}
          onDomainChange={setDomainInput}
          onGoalChange={setGoalInput}
          onReset={handleReset}
        />
      </main>

      <footer className="border-t border-zinc-200/80 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            Visual guide to the concepts presented by{' '}
            <span className="text-zinc-800 font-medium">@nate.b.jones</span> · “AI Hack: The Expert Prompt, Upgraded For 2026”
          </p>
          <div className="flex items-center gap-5 shrink-0">
            <a href="../" className="text-zinc-700 hover:text-zinc-900 transition-colors whitespace-nowrap">
              ← All Guides
            </a>
            <a href="#paradox" className="text-zinc-700 hover:text-zinc-900 transition-colors whitespace-nowrap">
              Back to top
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
