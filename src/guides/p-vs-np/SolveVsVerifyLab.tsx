import React, { useMemo, useState } from 'react';
import { CheckCircle2, Play, RotateCcw, Search } from 'lucide-react';

const NUMBERS = [3, 7, 11, 18, 25, 31];
const TARGET_SUM = 50; // Unique valid subset here: 7 + 18 + 25 = 50 (also 11+18+... wait: 11+8? no: 3+11+36? 18+31=49, 7+18+25=50, 3+11+18+... = 32, 3+7+11+31=52)

export const SolveVsVerifyLab: React.FC = () => {
  const [selectedIndices, setSelectedIndices] = useState<number[]>([1, 3, 4]); // 7 + 18 + 25 = 50
  const [searchStep, setSearchStep] = useState<number>(0);
  const [verifyChecked, setVerifyChecked] = useState<boolean>(false);

  // Build deterministic list of non-empty subsets (total 2^6 - 1 = 63)
  const allSubsets = useMemo(() => {
    const list: Array<{ indices: number[]; sum: number }> = [];
    const total = Math.pow(2, NUMBERS.length);
    for (let mask = 1; mask < total; mask++) {
      const indices: number[] = [];
      let sum = 0;
      for (let i = 0; i < NUMBERS.length; i++) {
        if ((mask & (1 << i)) !== 0) {
          indices.push(i);
          sum += NUMBERS[i];
        }
      }
      list.push({ indices, sum });
    }
    return list;
  }, []);

  const currentCandidateSum = selectedIndices.reduce(
    (acc, idx) => acc + NUMBERS[idx],
    0
  );
  const isCandidateValid = currentCandidateSum === TARGET_SUM;

  const toggleNumber = (idx: number) => {
    setVerifyChecked(false);
    setSelectedIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const stepSearch = () => {
    setSearchStep((prev) => {
      const next = Math.min(allSubsets.length, prev + 1);
      if (next > 0) {
        const sub = allSubsets[next - 1];
        if (sub.sum === TARGET_SUM) {
          setSelectedIndices(sub.indices);
        }
      }
      return next;
    });
  };

  const runUntilSolved = () => {
    const hitIdx = allSubsets.findIndex((s) => s.sum === TARGET_SUM);
    if (hitIdx >= 0) {
      setSearchStep(hitIdx + 1);
      setSelectedIndices(allSubsets[hitIdx].indices);
    }
  };

  const resetSearch = () => {
    setSearchStep(0);
  };

  const testedSlice = allSubsets.slice(0, searchStep);
  const foundMatch = testedSlice.find((s) => s.sum === TARGET_SUM);

  return (
    <section id="solve-verify" className="py-16 border-b border-zinc-200/80">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-mono tracking-wider uppercase text-zinc-500 mb-2">
            Hands-On NP-Complete Experiment · Subset Sum
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-zinc-900">
            02. Experience the Solve vs. Verify Asymmetry
          </h2>
          <p className="text-base text-zinc-600 mt-2 leading-relaxed">
            Can a subset of <span className="font-mono text-zinc-900">{`{3, 7, 11, 18, 25, 31}`}</span> sum to exactly <span className="font-mono text-zinc-900">50</span>? Notice how fast checking an answer is compared to searching from scratch.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* LEFT: Instant Polynomial Verifier */}
          <div className="lg:col-span-6 bg-white border border-zinc-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-zinc-100">
                <div>
                  <span className="font-mono text-xs text-[#1D4ED8] uppercase">
                    Verifier · O(n) Polynomial
                  </span>
                  <h3 className="font-serif text-xl font-medium text-zinc-900 mt-0.5">
                    Verify Any Candidate Subset in 1 Check
                  </h3>
                </div>
                <span className="font-mono text-xs text-zinc-500 tabular-nums shrink-0">
                  Target = {TARGET_SUM}
                </span>
              </div>

              <p className="text-xs text-zinc-500 mt-4 mb-3">
                Toggle numbers below to build a candidate certificate, then verify it:
              </p>

              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                {NUMBERS.map((num, idx) => {
                  const chosen = selectedIndices.includes(idx);
                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => toggleNumber(idx)}
                      className={`py-3 rounded-lg border font-mono text-sm font-semibold tabular-nums transition-colors cursor-pointer ${
                        chosen
                          ? 'bg-[#1D4ED8] text-white border-[#1E40AF]'
                          : 'bg-zinc-50 text-zinc-800 border-zinc-200 hover:border-zinc-300'
                      }`}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <div className="font-mono text-sm text-zinc-800 tabular-nums">
                  {selectedIndices.length > 0
                    ? `${selectedIndices.map((i) => NUMBERS[i]).join(' + ')} = ${currentCandidateSum}`
                    : 'No numbers selected (sum = 0)'}
                </div>

                <button
                  type="button"
                  onClick={() => setVerifyChecked(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-zinc-900 text-white rounded-lg hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Verify in O(n)</span>
                </button>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-100">
              {verifyChecked ? (
                <div
                  className={`p-3.5 rounded-lg border text-sm ${
                    isCandidateValid
                      ? 'bg-[#F2FAF9] border-[#0F766E] text-[#0F766E]'
                      : 'bg-[#FAF7F5] border-[#C2410C] text-[#C2410C]'
                  }`}
                >
                  {isCandidateValid
                    ? `Verified YES in ${Math.max(1, selectedIndices.length)} additions: sum equals ${TARGET_SUM}.`
                    : `Verified NO in ${Math.max(1, selectedIndices.length)} additions: sum is ${currentCandidateSum}, not ${TARGET_SUM}.`}
                </div>
              ) : (
                <p className="text-xs text-zinc-500">
                  Even with 1,000 numbers, adding a candidate certificate takes at most 1,000 simple additions.
                </p>
              )}
            </div>
          </div>

          {/* RIGHT: Brute-Force Exponential Search */}
          <div className="lg:col-span-6 bg-white border border-zinc-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-zinc-100">
                <div>
                  <span className="font-mono text-xs text-[#C2410C] uppercase">
                    Solver · O(2ⁿ) Exponential Search
                  </span>
                  <h3 className="font-serif text-xl font-medium text-zinc-900 mt-0.5">
                    Finding a Solution Without a Hint
                  </h3>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={stepSearch}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium border border-zinc-200 rounded-md hover:bg-zinc-50 whitespace-nowrap cursor-pointer"
                  >
                    <Search className="w-3 h-3" aria-hidden="true" />
                    <span>Next Subset</span>
                  </button>
                  <button
                    type="button"
                    onClick={runUntilSolved}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-[#C2410C] text-white rounded-md hover:opacity-90 whitespace-nowrap cursor-pointer"
                  >
                    <Play className="w-3 h-3" aria-hidden="true" />
                    <span>Search Until Match</span>
                  </button>
                  <button
                    type="button"
                    onClick={resetSearch}
                    aria-label="Reset search"
                    className="p-1.5 border border-zinc-200 rounded-md text-zinc-600 hover:text-zinc-900 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex justify-between text-xs text-zinc-600 mb-2">
                  <span>Subsets tested from 63 possibilities (2⁶ − 1)</span>
                  <span className="font-mono tabular-nums font-medium">
                    {searchStep} / 63 checked
                  </span>
                </div>

                {/* Visual grid of 63 candidate subsets */}
                <div className="grid grid-cols-9 gap-1.5">
                  {allSubsets.map((sub, idx) => {
                    const checked = idx < searchStep;
                    const isMatch = checked && sub.sum === TARGET_SUM;
                    return (
                      <div
                        key={idx}
                        title={`{${sub.indices.map((i) => NUMBERS[i]).join(', ')}} = ${sub.sum}`}
                        className={`h-6 rounded-sm flex items-center justify-center font-mono text-[10px] tabular-nums border ${
                          isMatch
                            ? 'bg-[#0F766E] text-white border-[#0F766E] font-semibold'
                            : checked
                              ? 'bg-[#FAF7F5] text-zinc-600 border-orange-200'
                              : 'bg-zinc-50 text-zinc-300 border-zinc-200/60'
                        }`}
                      >
                        {checked ? sub.sum : '·'}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-zinc-100 text-xs text-zinc-600">
              {foundMatch ? (
                <span className="text-[#0F766E] font-medium">
                  Match found at subset #{searchStep}:{' '}
                  {foundMatch.indices.map((i) => NUMBERS[i]).join(' + ')} = {TARGET_SUM}.
                </span>
              ) : (
                <span>
                  With just 6 numbers, there are 63 subsets. With 60 numbers, brute force exceeds a quintillion checks—while verification still takes 60 additions.
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
