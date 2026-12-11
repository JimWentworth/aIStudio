export const YOUTUBE_WATCH_URL = 'https://youtu.be/iAr-TnKGom0?si=nCZxJzFMcNkqPkkV';
export const YOUTUBE_EMBED_URL = 'https://www.youtube.com/embed/iAr-TnKGom0?rel=0';

export interface ScaleTier {
  id: 'legacy' | 'cloud' | 'hyperscale' | 'gigawatt';
  label: string;
  capacityMw: number;
  rackPowerKw: string;
  cityComparison: string;
  homesEquivalent: number;
  summary: string;
}

export const SCALE_TIERS: ScaleTier[] = [
  {
    id: 'legacy',
    label: 'Enterprise Facility',
    capacityMw: 15,
    rackPowerKw: '5–10 kW / rack',
    cityComparison: 'Comparable to a large regional hospital or university campus.',
    homesEquivalent: 12000,
    summary:
      'Traditional web hosting and enterprise server rooms draw relatively modest power and often rely on local municipal infrastructure with minor grid upgrades.',
  },
  {
    id: 'cloud',
    label: 'Regional Cloud Campus',
    capacityMw: 80,
    rackPowerKw: '15–30 kW / rack',
    cityComparison: 'Comparable to a mid-sized town of roughly 65,000 households.',
    homesEquivalent: 65000,
    summary:
      'Standard cloud computing campuses began clustering in rural counties near fiber corridors and tax incentives, requiring dedicated utility substations.',
  },
  {
    id: 'hyperscale',
    label: 'AI Training Cluster',
    capacityMw: 350,
    rackPowerKw: '60–120+ kW / rack',
    cityComparison: 'Matches the continuous electrical draw of a small city (~285,000 homes).',
    homesEquivalent: 285000,
    summary:
      'Generative AI training and inference pack dense GPU clusters into tight footprints, driving steep localized jumps in both baseload electricity and heat rejection.',
  },
  {
    id: 'gigawatt',
    label: 'Gigawatt AI Campus',
    capacityMw: 1000,
    rackPowerKw: '120+ kW liquid-cooled',
    cityComparison: 'Approaches the output of an entire nuclear reactor or a major metro core.',
    homesEquivalent: 820000,
    summary:
      'Proposed 1 GW+ campuses rival entire metropolitan grids, forcing utilities to rethink transmission lines, fossil plant retirements, and regional water rights.',
  },
];

export interface CoreThesisItem {
  id: string;
  label: string;
  title: string;
  summary: string;
}

export const CORE_THESIS_ITEMS: CoreThesisItem[] = [
  {
    id: 'baseload',
    label: 'Grid Reality',
    title: '24/7 Flat Demand Meets Seasonal Peaks',
    summary:
      'Unlike residential neighborhoods that dip overnight, AI compute runs near full capacity around the clock—requiring firm generation even when solar or wind lulls.',
  },
  {
    id: 'water',
    label: 'Water vs. Power Trade-Off',
    title: 'Cooling Shifts Pressure Between Aquifers & Grids',
    summary:
      'Evaporative cooling cuts electricity overhead but consumes millions of gallons of local groundwater; dry air-chilled cooling saves water while demanding more peak electricity.',
  },
  {
    id: 'ratepayers',
    label: 'Ratepayer & Policy Stakes',
    title: 'Who Pays for Substation & Generation Upgrades?',
    summary:
      'Without dedicated tariff rules and disclosure laws—like local moratorium reviews or state clean-grid acts—households can end up subsidizing industrial infrastructure.',
  },
];

export type CoolingArchitectureId = 'evaporative' | 'hybrid' | 'closed-loop';

export interface CoolingArchitecture {
  id: CoolingArchitectureId;
  name: string;
  shortLabel: string;
  pue: number;
  waterGalPerMwh: number;
  peakElectricityMultiplier: number;
  watershedRisk: string;
  gridRisk: string;
  description: string;
}

export const COOLING_ARCHITECTURES: CoolingArchitecture[] = [
  {
    id: 'evaporative',
    name: 'Open Evaporative Cooling Towers',
    shortLabel: 'Evaporative',
    pue: 1.18,
    waterGalPerMwh: 480,
    peakElectricityMultiplier: 1.0,
    watershedRisk: 'High consumptive loss — 75–85% of intake water evaporates and never returns to local rivers or aquifers.',
    gridRisk: 'Lowest cooling electrical draw, keeping facility Power Usage Effectiveness (PUE) tight.',
    description:
      'Sprays water across heat exchangers so evaporation carries waste heat away. Cheap to operate in summer, but creates heavy freshwater demand right when municipal aquifers face drought stress.',
  },
  {
    id: 'hybrid',
    name: 'Hybrid Adiabatic + Mechanical Chiller',
    shortLabel: 'Hybrid Cooling',
    pue: 1.26,
    waterGalPerMwh: 190,
    peakElectricityMultiplier: 1.07,
    watershedRisk: 'Moderate seasonal draw — uses air cooling during cool months and water spray only on hot summer afternoons.',
    gridRisk: 'Moderate electrical penalty during heatwaves when both air conditioning and chillers peak together.',
    description:
      'Balances local water scarcity against electrical load by switching between dry heat rejection in winter and mist-assisted cooling during peak summer temperatures.',
  },
  {
    id: 'closed-loop',
    name: 'Zero-Evaporation Closed-Loop Chiller',
    shortLabel: 'Closed-Loop',
    pue: 1.38,
    waterGalPerMwh: 12,
    peakElectricityMultiplier: 1.17,
    watershedRisk: 'Minimal ongoing water loss — recirculates coolant internally after initial fill, protecting local aquifers.',
    gridRisk: 'Highest electrical load — mechanical compressors and fans add substantial peak megawatts on hot days.',
    description:
      'Recirculates sealed liquid or refrigerant through dry chillers and liquid-to-chip plates. Protects groundwater supplies like Illinois aquifers, at the cost of higher electricity consumption.',
  },
];

export interface GridOutcomeRow {
  id: string;
  scenario: string;
  fossilRetention: string;
  transmissionBuild: string;
  householdImpact: string;
  policyCondition: string;
}

export const GRID_SCENARIO_DETAILS: Record<'unmanaged' | 'guarded', GridOutcomeRow> = {
  unmanaged: {
    id: 'unmanaged',
    scenario: 'Rapid Interconnection Without Guardrails',
    fossilRetention:
      'Utilities extend the life of aging coal and gas plants—or build new gas peakers—to meet sudden 24/7 capacity shortfalls.',
    transmissionBuild:
      'Multi-billion-dollar high-voltage lines and substations are socialized across the regional utility service territory.',
    householdImpact:
      'Monthly residential electricity bills absorb higher capacity auction prices and shared grid upgrade amortization.',
    policyCondition: 'Standard industrial tariff; limited public disclosure of water or load forecasts.',
  },
  guarded: {
    id: 'guarded',
    scenario: 'Clean-Additionality & Cost-Protection Guardrails',
    fossilRetention:
      'Large loads are paired with new hourly clean generation, grid-scale battery storage, and flexible compute curtailment during peaks.',
    transmissionBuild:
      'Dedicated large-load tariff structures assign substation and transmission upgrade costs directly to the facility developer.',
    householdImpact:
      'Residential ratepayers are ring-fenced from speculative infrastructure costs if projects scale back or relocate.',
    policyCondition: 'Mandatory resource reporting, clean energy additionality, and enforceable tariff deposits.',
  },
};

export interface PolicyLever {
  id: string;
  level: 'Local Governance' | 'State Legislation';
  title: string;
  exampleName: string;
  targetRisk: string;
  mechanism: string;
  protectsGrid: boolean;
  protectsWater: boolean;
  protectsRatepayers: boolean;
}

export const POLICY_LEVERS: PolicyLever[] = [
  {
    id: 'moratorium',
    level: 'Local Governance',
    title: 'Temporary Zoning Moratorium & Task Force Review',
    exampleName: 'Champaign County 12-Month Moratorium & Task Force',
    targetRisk: 'Outdated rural zoning codes written before 300+ MW AI campuses existed',
    mechanism:
      'Pauses new approvals temporarily so county planners, hydrogeologists, and residents can set setback, noise, and water-study rules before irrevocable permits are issued.',
    protectsGrid: false,
    protectsWater: true,
    protectsRatepayers: false,
  },
  {
    id: 'aquifer-disclosure',
    level: 'Local Governance',
    title: 'Mandatory Hydrogeological & Closed-Loop Permits',
    exampleName: 'Watershed & Aquifer Protection Ordinances',
    targetRisk: 'Peak summer groundwater drawdown competing with agriculture and municipal wells',
    mechanism:
      'Requires binding maximum daily water caps, real-time metering disclosure, or closed-loop dry cooling as a condition of local land-use approval.',
    protectsGrid: false,
    protectsWater: true,
    protectsRatepayers: false,
  },
  {
    id: 'power-act-tariff',
    level: 'State Legislation',
    title: 'Large-Load Utility Tariff Ring-Fencing',
    exampleName: 'Illinois POWER Act — Ratepayer Protection',
    targetRisk: 'Residential customers paying higher bills for substations built for one hyperscale tenant',
    mechanism:
      'Creates a dedicated utility rate class requiring data center operators to underwrite transmission, substation, and capacity additions with upfront financial collateral.',
    protectsGrid: true,
    protectsWater: false,
    protectsRatepayers: true,
  },
  {
    id: 'clean-matching',
    level: 'State Legislation',
    title: 'New Clean Energy Additionality & Retirement Guardrails',
    exampleName: 'Illinois POWER Act — Grid Decarbonization Rules',
    targetRisk: 'Data centers keeping coal or gas plants online past scheduled closure dates',
    mechanism:
      'Requires hyperscale facilities to contract genuinely new zero-carbon power and storage—rather than buying paper credits from existing clean plants—plus annual public emissions & water audits.',
    protectsGrid: true,
    protectsWater: true,
    protectsRatepayers: true,
  },
];
