import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { STOIC_MAXIMS, StoicId } from './stoicData';

interface StoicReframePracticeProps {
  selectedId: StoicId;
  onSelectId: (id: StoicId) => void;
}

export const StoicReframePractice: React.FC<StoicReframePracticeProps> = ({
  selectedId,
  onSelectId,
}) => {
  const [situation, setSituation] = useState<string>(
    'Worrying tonight about a tough conversation tomorrow morning'
  );
  const [copied, setCopied] = useState<boolean>(false);

  const active =
    STOIC_MAXIMS.find((m) => m.id === selectedId) || STOIC_MAXIMS[0];

  const cardText = `Situation: ${situation.trim() || 'Present challenge'}
Stoic Anchor (${active.philosopher}): ${active.quote}
Question to ask now: ${active.practiceQuestion}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cardText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="practice" className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-mono tracking-wider uppercase text-zinc-500 mb-2">
            Applied Pocket Practice
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-zinc-900">
            04. Apply a One-Liner to Right Now
          </h2>
          <p className="text-base text-zinc-600 mt-2 leading-relaxed">
            Pick whichever Stoic lens fits what is weighing on you today to generate a calm reframing prompt.
          </p>
        </div>

        <div className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <label
                htmlFor="stoic-situation"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                What situation are you facing?
              </label>
              <textarea
                id="stoic-situation"
                rows={2}
                value={situation}
                onChange={(e) => setSituation(e.target.value)}
                placeholder="Describe a friction, worry, or temptation..."
                className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 border border-zinc-200 rounded-lg text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-colors resize-none"
              />
            </div>

            <div>
              <div className="text-xs font-medium text-zinc-700 mb-2">
                Select Stoic Lens
              </div>
              <div className="flex flex-wrap gap-2">
                {STOIC_MAXIMS.map((item) => {
                  const isSelected = item.id === selectedId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectId(item.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? 'bg-zinc-900 text-white border-zinc-900'
                          : 'bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-50'
                      }`}
                    >
                      {item.index}. {item.philosopher}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#FAF7F5] border border-zinc-200/80 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-xs text-[#1D4ED8] uppercase">
                {active.philosopher} · {active.domain}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-zinc-900 text-white rounded-md hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Reminder</span>
                  </>
                )}
              </button>
            </div>

            <blockquote className="font-serif text-xl text-zinc-900 leading-snug">
              {active.quote}
            </blockquote>

            <div className="pt-3 border-t border-zinc-200/80">
              <div className="text-[11px] font-mono uppercase text-zinc-500 mb-1">
                Question to Ask Yourself
              </div>
              <p className="text-sm text-zinc-800 font-medium leading-relaxed">
                {active.practiceQuestion}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
