import React, { useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { GRID_SCENARIO_DETAILS } from './dataCenterData';

type GridPathMode = 'unmanaged' | 'guarded';

export const GridAndRatepayerModel: React.FC = () => {
  const [mode, setMode] = useState<GridPathMode>('unmanaged');
  const [newLoadMw, setNewLoadMw] = useState<number>(600);

  const detail = GRID_SCENARIO_DETAILS[mode];

  // Illustrative supply dispatch mix (MW) under unmanaged vs. clean-additionality rules
  const newCleanMw = mode === 'guarded' ? Math.round(newLoadMw * 0.72) : Math.round(newLoadMw * 0.22);
  const batteryAndFlexMw = mode === 'guarded' ? Math.round(newLoadMw * 0.23) : Math.round(newLoadMw * 0.06);
  const extendedFossilMw = Math.max(0, newLoadMw - newCleanMw - batteryAndFlexMw);

  // Illustrative annual substation + transmission capital requirement ($M) and residential share
  const gridUpgradeMillions = Math.round(newLoadMw * 1.45);
  const tenantPaidMillions = mode === 'guarded' ? Math.round(gridUpgradeMillions * 0.92) : Math.round(gridUpgradeMillions * 0.35);
  const socializedMillions = gridUpgradeMillions - tenantPaidMillions;

  return (
    <section id="grid-ratepayers" className="py-16 border-b border-zinc-200/80">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-medium tracking-tight text-zinc-900">
              03. Grid Stress &amp; Ratepayer Cost Shifting
            </h2>
            <p className="text-zinc-600 mt-2 leading-relaxed">
              When utilities race to serve sudden multi-hundred-megawatt clusters, two risks emerge: delaying coal and gas plant retirements, and spreading billion-dollar substation costs across residential electric bills.
            </p>
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 bg-zinc-200/70 rounded-lg"
            role="group"
            aria-label="Grid planning regime"
          >
            <button
              type="button"
              onClick={() => setMode('unmanaged')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'unmanaged'
                  ? 'bg-white text-[#C2410C] shadow-xs'
                  : 'text-zinc-700 hover:text-zinc-900'
              }`}
            >
              Unmanaged Growth
            </button>
            <button
              type="button"
              onClick={() => setMode('guarded')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'guarded'
                  ? 'bg-white text-[#0F766E] shadow-xs'
                  : 'text-zinc-700 hover:text-zinc-900'
              }`}
            >
              With Grid &amp; Tariff Guardrails
            </button>
          </div>
        </div>

        <div className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-8">
          {/* Cluster Load Slider */}
          <div className="pb-6 border-b border-zinc-100">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
              <label htmlFor="regional-cluster-slider" className="text-sm font-medium text-zinc-900">
                Regional Data Center Cluster Additions
              </label>
              <span className="font-mono text-sm font-semibold text-zinc-900 tabular-nums">
                +{newLoadMw} MW new 24/7 utility load
              </span>
            </div>
            <input
              id="regional-cluster-slider"
              type="range"
              min={150}
              max={1500}
              step={50}
              value={newLoadMw}
              onChange={(e) => setNewLoadMw(Number(e.target.value))}
              className="precision-slider"
            />
            <div className="flex justify-between text-[11px] font-mono text-zinc-400 mt-1.5">
              <span>150 MW (1 campus)</span>
              <span>800 MW (regional cluster)</span>
              <span>1,500 MW (metro-scale corridor)</span>
            </div>
          </div>

          {/* Two Visual Allocation Bars */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 py-6 border-b border-zinc-100">
            <div>
              <div className="flex items-center justify-between text-sm font-medium text-zinc-900 mb-2">
                <span>How the +{newLoadMw} MW Load Is Supplied</span>
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  {Math.round((extendedFossilMw / newLoadMw) * 100)}% fossil extension
                </span>
              </div>
              <div className="w-full h-6 bg-zinc-100 rounded-md overflow-hidden flex">
                <div
                  className="h-full bg-[#0F766E] transition-all duration-300"
                  style={{ width: `${(newCleanMw / newLoadMw) * 100}%` }}
                  title={`New Clean Generation: ${newCleanMw} MW`}
                />
                <div
                  className="h-full bg-[#1D4ED8] transition-all duration-300"
                  style={{ width: `${(batteryAndFlexMw / newLoadMw) * 100}%` }}
                  title={`Storage & Peak Flex: ${batteryAndFlexMw} MW`}
                />
                <div
                  className="h-full bg-[#C2410C] transition-all duration-300"
                  style={{ width: `${(extendedFossilMw / newLoadMw) * 100}%` }}
                  title={`Delayed Coal/Gas Retirements: ${extendedFossilMw} MW`}
                />
              </div>
              <div className="grid grid-cols-3 gap-2 mt-3 text-xs">
                <div>
                  <div className="font-mono font-semibold text-[#0F766E] tabular-nums">
                    {newCleanMw} MW
                  </div>
                  <div className="text-zinc-500">New Clean Power</div>
                </div>
                <div>
                  <div className="font-mono font-semibold text-[#1D4ED8] tabular-nums">
                    {batteryAndFlexMw} MW
                  </div>
                  <div className="text-zinc-500">Storage &amp; Flex</div>
                </div>
                <div>
                  <div className="font-mono font-semibold text-[#C2410C] tabular-nums">
                    {extendedFossilMw} MW
                  </div>
                  <div className="text-zinc-500">Extended Fossil</div>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-sm font-medium text-zinc-900 mb-2">
                <span>Who Pays the ~${gridUpgradeMillions.toLocaleString()}M Grid Upgrade Bill</span>
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  {Math.round((socializedMillions / gridUpgradeMillions) * 100)}% shifted to public rates
                </span>
              </div>
              <div className="w-full h-6 bg-zinc-100 rounded-md overflow-hidden flex">
                <div
                  className="h-full bg-zinc-900 transition-all duration-300"
                  style={{ width: `${(tenantPaidMillions / gridUpgradeMillions) * 100}%` }}
                  title={`Paid by Data Center Tariff: $${tenantPaidMillions}M`}
                />
                <div
                  className="h-full bg-[#C2410C] transition-all duration-300"
                  style={{ width: `${(socializedMillions / gridUpgradeMillions) * 100}%` }}
                  title={`Shifted to Utility Ratepayers: $${socializedMillions}M`}
                />
              </div>
              <div className="grid grid-cols-2 gap-2 mt-3 text-xs">
                <div>
                  <div className="font-mono font-semibold text-zinc-900 tabular-nums">
                    ${tenantPaidMillions.toLocaleString()}M
                  </div>
                  <div className="text-zinc-500">Direct Large-Load Tariff Collateral</div>
                </div>
                <div>
                  <div className="font-mono font-semibold text-[#C2410C] tabular-nums">
                    ${socializedMillions.toLocaleString()}M
                  </div>
                  <div className="text-zinc-500">Spread Across Residential &amp; Small Business Bills</div>
                </div>
              </div>
            </div>
          </div>

          {/* 3-Column Scenario Consequence Breakdown */}
          <div className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wide text-zinc-500 mb-1.5">
                {mode === 'guarded' ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-3.5 h-3.5 text-[#C2410C]" aria-hidden="true" />
                )}
                <span>Generation &amp; Climate</span>
              </div>
              <p className="text-sm text-zinc-700 leading-relaxed">{detail.fossilRetention}</p>
            </div>

            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wide text-zinc-500 mb-1.5">
                {mode === 'guarded' ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-3.5 h-3.5 text-[#C2410C]" aria-hidden="true" />
                )}
                <span>Transmission Cost Allocation</span>
              </div>
              <p className="text-sm text-zinc-700 leading-relaxed">{detail.transmissionBuild}</p>
            </div>

            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wide text-zinc-500 mb-1.5">
                {mode === 'guarded' ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-3.5 h-3.5 text-[#C2410C]" aria-hidden="true" />
                )}
                <span>Household Ratepayers</span>
              </div>
              <p className="text-sm text-zinc-700 leading-relaxed">{detail.householdImpact}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
