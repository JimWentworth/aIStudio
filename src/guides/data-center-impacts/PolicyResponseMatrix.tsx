import React, { useState } from 'react';
import { CheckCircle2, ShieldAlert } from 'lucide-react';
import { POLICY_LEVERS } from './dataCenterData';

export const PolicyResponseMatrix: React.FC = () => {
  const [enabledIds, setEnabledIds] = useState<string[]>(['moratorium', 'power-act-tariff']);

  const toggleLever = (id: string) => {
    setEnabledIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeLevers = POLICY_LEVERS.filter((l) => enabledIds.includes(l.id));
  const gridCovered = activeLevers.filter((l) => l.protectsGrid).length;
  const waterCovered = activeLevers.filter((l) => l.protectsWater).length;
  const ratepayerCovered = activeLevers.filter((l) => l.protectsRatepayers).length;

  const pillars = [
    {
      label: 'Grid & Climate Transition',
      count: gridCovered,
      needed: 2,
      activeText: 'Clean energy additionality and retirement guardrails reduce fossil lock-in.',
      gapText: 'Unchecked load growth risks delaying scheduled coal and gas plant retirements.',
    },
    {
      label: 'Aquifers & Local Watersheds',
      count: waterCovered,
      needed: 2,
      activeText: 'Zoning reviews, metering transparency, and cooling caps shield local groundwater.',
      gapText: 'Outdated rural zoning allows heavy evaporative drawdown during summer droughts.',
    },
    {
      label: 'Residential Ratepayers',
      count: ratepayerCovered,
      needed: 2,
      activeText: 'Dedicated large-load tariffs keep substation buildout costs off household bills.',
      gapText: 'Utility customers risk absorbing stranded transmission and capacity auction hikes.',
    },
  ];

  return (
    <section id="policy-responses" className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-8">
          <h2 className="font-serif text-3xl font-medium tracking-tight text-zinc-900">
            04. Local Zoning &amp; State Policy Safeguards
          </h2>
          <p className="text-zinc-600 mt-2 leading-relaxed">
            Andrew Rehn outlines a two-tier response: local communities pausing permits to update land and water rules—such as Champaign County&apos;s moratorium and task force—paired with state standards like the proposed Illinois POWER Act.
          </p>
        </div>

        {/* Coverage Readout Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {pillars.map((pillar) => {
            const fullyProtected = pillar.count >= pillar.needed;
            const partial = pillar.count === 1;
            return (
              <div
                key={pillar.label}
                className="bg-white border border-zinc-200 rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-mono uppercase tracking-wide text-zinc-500">
                      {pillar.label}
                    </span>
                    <span className="font-mono text-xs font-semibold text-zinc-900 tabular-nums">
                      {pillar.count}/{pillar.needed} active
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-900">
                    {fullyProtected ? (
                      <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                    ) : (
                      <ShieldAlert
                        className={`w-4 h-4 shrink-0 ${partial ? 'text-[#1D4ED8]' : 'text-[#C2410C]'}`}
                        aria-hidden="true"
                      />
                    )}
                    <span>
                      {fullyProtected
                        ? 'Strong Safeguards'
                        : partial
                        ? 'Partial Protection'
                        : 'Exposed Risk'}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-zinc-600 mt-2 leading-relaxed">
                  {pillar.count > 0 ? pillar.activeText : pillar.gapText}
                </p>
              </div>
            );
          })}
        </div>

        {/* Toggleable Policy Levers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {POLICY_LEVERS.map((lever) => {
            const enabled = enabledIds.includes(lever.id);
            return (
              <button
                key={lever.id}
                type="button"
                onClick={() => toggleLever(lever.id)}
                aria-pressed={enabled}
                className={`text-left p-6 rounded-xl border transition-colors cursor-pointer flex flex-col justify-between ${
                  enabled
                    ? 'bg-white border-zinc-900'
                    : 'bg-[#FAF7F5] border-zinc-200 opacity-85 hover:opacity-100'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                      {lever.level} · {lever.exampleName}
                    </span>
                    <span
                      className={`font-mono text-xs font-medium whitespace-nowrap shrink-0 ${
                        enabled ? 'text-[#0F766E]' : 'text-zinc-500'
                      }`}
                    >
                      {enabled ? 'Enabled ✓' : 'Disabled'}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-medium text-zinc-900">
                    {lever.title}
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1">
                    <strong className="font-medium text-zinc-700">Addresses:</strong> {lever.targetRisk}
                  </p>
                </div>

                <p className="text-sm text-zinc-700 mt-3 pt-3 border-t border-zinc-100 leading-relaxed">
                  {lever.mechanism}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
