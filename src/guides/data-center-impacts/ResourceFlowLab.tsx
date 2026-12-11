import React, { useState } from 'react';
import { AlertTriangle, Droplets, Zap } from 'lucide-react';
import {
  COOLING_ARCHITECTURES,
  CoolingArchitectureId,
} from './dataCenterData';

export const ResourceFlowLab: React.FC = () => {
  const [itCapacityMw, setItCapacityMw] = useState<number>(300);
  const [coolingId, setCoolingId] = useState<CoolingArchitectureId>('evaporative');

  const activeCooling =
    COOLING_ARCHITECTURES.find((c) => c.id === coolingId) || COOLING_ARCHITECTURES[0];

  // Derived physical resource metrics (using standard PUE and cooling water factors)
  const totalFacilityMw = Math.round(itCapacityMw * activeCooling.pue);
  const coolingOverheadMw = totalFacilityMw - itCapacityMw;
  const annualGwh = Math.round((totalFacilityMw * 24 * 365 * 0.92) / 1000);
  const dailyWaterMillionGal = Number(
    ((itCapacityMw * 24 * activeCooling.waterGalPerMwh) / 1_000_000).toFixed(2)
  );
  const annualWaterMillionGal = Math.round(dailyWaterMillionGal * 365);

  const waterBarPct = Math.min(100, Math.round((dailyWaterMillionGal / 12) * 100));
  const powerBarPct = Math.min(100, Math.round((totalFacilityMw / 1400) * 100));

  const highWaterStress = dailyWaterMillionGal >= 2.5;
  const highGridOverhead = activeCooling.pue >= 1.3;

  return (
    <section id="water-energy" className="py-16 border-b border-zinc-200/80">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-8">
          <h2 className="font-serif text-3xl font-medium tracking-tight text-zinc-900">
            02. The Water–Energy Cooling Trade-Off
          </h2>
          <p className="text-zinc-600 mt-2 leading-relaxed">
            Every watt consumed by AI chips turns directly into heat. Operators choose between evaporating local freshwater to keep power bills lower, or running closed-loop dry chillers that protect aquifers while adding peak electrical load.
          </p>
        </div>

        <div className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* CONTROLS */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="flex items-center justify-between gap-4 mb-2">
                  <label
                    htmlFor="it-capacity-slider"
                    className="text-sm font-medium text-zinc-900"
                  >
                    Campus IT Compute Load
                  </label>
                  <span className="font-mono text-sm font-semibold text-[#1D4ED8] tabular-nums">
                    {itCapacityMw} MW
                  </span>
                </div>
                <input
                  id="it-capacity-slider"
                  type="range"
                  min={50}
                  max={1000}
                  step={25}
                  value={itCapacityMw}
                  onChange={(e) => setItCapacityMw(Number(e.target.value))}
                  className="precision-slider"
                />
                <div className="flex justify-between text-[11px] font-mono text-zinc-400 mt-1.5">
                  <span>50 MW</span>
                  <span>500 MW</span>
                  <span>1,000 MW</span>
                </div>
              </div>

              <div>
                <div className="text-sm font-medium text-zinc-900 mb-2">
                  Cooling Architecture
                </div>
                <div className="space-y-2">
                  {COOLING_ARCHITECTURES.map((arch) => {
                    const active = arch.id === coolingId;
                    return (
                      <button
                        key={arch.id}
                        type="button"
                        onClick={() => setCoolingId(arch.id)}
                        className={`w-full text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#FAF7F5] border-zinc-900'
                            : 'bg-white border-zinc-200 hover:border-zinc-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-zinc-900">
                            {arch.name}
                          </span>
                          <span className="font-mono text-xs text-zinc-500 tabular-nums shrink-0">
                            PUE {arch.pue.toFixed(2)}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                          {arch.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* LIVE FLOW & STRESS OUTPUT */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-6 border-b border-zinc-100">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wide text-zinc-400">
                    Total Grid Draw
                  </div>
                  <div className="font-mono text-2xl font-semibold text-zinc-900 tabular-nums mt-1">
                    {totalFacilityMw.toLocaleString()} MW
                  </div>
                  <div className="text-xs text-zinc-500 mt-0.5 tabular-nums">
                    +{coolingOverheadMw} MW cooling overhead
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wide text-zinc-400">
                    Consumptive Water
                  </div>
                  <div className="font-mono text-2xl font-semibold text-[#0F766E] tabular-nums mt-1">
                    {dailyWaterMillionGal.toFixed(2)} MGD
                  </div>
                  <div className="text-xs text-zinc-500 mt-0.5 tabular-nums">
                    ~{annualWaterMillionGal.toLocaleString()}M gal / yr
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wide text-zinc-400">
                    Annual Electricity
                  </div>
                  <div className="font-mono text-2xl font-semibold text-[#C2410C] tabular-nums mt-1">
                    {annualGwh.toLocaleString()} GWh
                  </div>
                  <div className="text-xs text-zinc-500 mt-0.5">
                    At 92% annual load factor
                  </div>
                </div>
              </div>

              {/* Dual Horizontal Comparison Bars */}
              <div className="space-y-5">
                <div>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="inline-flex items-center gap-1.5 font-medium text-zinc-800">
                      <Zap className="w-3.5 h-3.5 text-[#C2410C]" aria-hidden="true" />
                      <span>Electrical Grid Demand (IT + Chiller Overhead)</span>
                    </span>
                    <span className="font-mono font-medium text-zinc-900 tabular-nums">
                      {totalFacilityMw} MW ({highGridOverhead ? 'Elevated Cooling Draw' : 'Lower Cooling Draw'})
                    </span>
                  </div>
                  <div className="w-full h-4 bg-zinc-100 rounded-md overflow-hidden flex">
                    <div
                      className="h-full bg-[#1D4ED8] transition-all duration-300"
                      style={{ width: `${Math.round((itCapacityMw / 1400) * 100)}%` }}
                      title={`IT Load: ${itCapacityMw} MW`}
                    />
                    <div
                      className="h-full bg-[#C2410C] transition-all duration-300"
                      style={{ width: `${Math.max(1, powerBarPct - Math.round((itCapacityMw / 1400) * 100))}%` }}
                      title={`Cooling Overhead: ${coolingOverheadMw} MW`}
                    />
                  </div>
                  <div className="flex items-center gap-4 text-[11px] text-zinc-500 mt-1.5">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 bg-[#1D4ED8] rounded-xs inline-block" aria-hidden="true" />
                      <span>Server Compute ({itCapacityMw} MW)</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 bg-[#C2410C] rounded-xs inline-block" aria-hidden="true" />
                      <span>Cooling Equipment (+{coolingOverheadMw} MW)</span>
                    </span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="inline-flex items-center gap-1.5 font-medium text-zinc-800">
                      <Droplets className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                      <span>Evaporative Water Depletion (Million Gallons / Day)</span>
                    </span>
                    <span className="font-mono font-medium text-zinc-900 tabular-nums">
                      {dailyWaterMillionGal.toFixed(2)} MGD ({highWaterStress ? 'High Aquifer Draw' : 'Low Aquifer Draw'})
                    </span>
                  </div>
                  <div className="w-full h-4 bg-zinc-100 rounded-md overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${
                        highWaterStress ? 'bg-[#0F766E]' : 'bg-[#1D4ED8]'
                      }`}
                      style={{ width: `${Math.max(2, waterBarPct)}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Dual-Coded Trade-off Verdict */}
              <div className="pt-5 border-t border-zinc-100 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900">
                    {highWaterStress ? (
                      <AlertTriangle className="w-3.5 h-3.5 text-[#C2410C]" aria-hidden="true" />
                    ) : (
                      <Droplets className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                    )}
                    <span>Watershed Impact: {highWaterStress ? 'High Consumptive Loss' : 'Aquifer Protected'}</span>
                  </div>
                  <p className="text-xs text-zinc-600 mt-1.5 leading-relaxed">
                    {activeCooling.watershedRisk}
                  </p>
                </div>

                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900">
                    {highGridOverhead ? (
                      <AlertTriangle className="w-3.5 h-3.5 text-[#C2410C]" aria-hidden="true" />
                    ) : (
                      <Zap className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
                    )}
                    <span>Grid Overhead: {highGridOverhead ? 'Higher Summer Peak' : 'Tighter PUE Efficiency'}</span>
                  </div>
                  <p className="text-xs text-zinc-600 mt-1.5 leading-relaxed">
                    {activeCooling.gridRisk}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
