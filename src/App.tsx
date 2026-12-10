import { ArrowUpRight } from 'lucide-react';
import { GUIDE_REGISTRY } from './guides/registry';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F7F6F2] text-zinc-900 flex flex-col">
      <main className="flex-1 max-w-3xl w-full mx-auto px-6 py-16 sm:py-24">
        <header className="pb-8 border-b border-zinc-200">
          <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
            Directory Index
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-zinc-900">
            Interactive Visual Guides
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 mt-2 leading-relaxed">
            Each talk and concept guide lives in its own standalone directory.
          </p>
        </header>

        <ol className="divide-y divide-zinc-200/80 border-b border-zinc-200/80">
          {GUIDE_REGISTRY.map((guide, index) => (
            <li key={guide.directory}>
              <a
                href={`./${guide.directory}/`}
                className="group py-6 flex items-baseline justify-between gap-6 hover:bg-white/60 -mx-4 px-4 rounded-lg transition-colors"
              >
                <div className="flex items-baseline gap-4 min-w-0">
                  <span className="font-mono text-xs text-zinc-400 tabular-nums shrink-0">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-serif text-xl font-medium text-zinc-900 group-hover:text-[#1D4ED8] transition-colors">
                      {guide.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-zinc-500 mt-1">
                      {guide.speaker} · {guide.topic} ·{' '}
                      <span className="font-mono text-zinc-400">/{guide.directory}/</span>
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-600 group-hover:text-[#1D4ED8] whitespace-nowrap shrink-0">
                  <span>Open</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </a>
            </li>
          ))}
        </ol>

        <aside className="mt-10 pt-6 text-sm text-zinc-600 leading-relaxed max-w-2xl">
          <p className="font-serif italic text-zinc-800 mb-1.5">
            A note of gratitude to the original authors and speakers
          </p>
          <p>
            All core ideas belong to the speakers, writers, and educators credited above. Thank you for sharing your thinking so openly—and sincere apologies for any nuance lost, compressed, or imperfectly translated in turning your talks into interactive visuals.
          </p>
        </aside>
      </main>
    </div>
  );
}
