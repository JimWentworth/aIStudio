import React, { useMemo, useState } from 'react';
import { Play, RotateCcw, Eye, Compass } from 'lucide-react';
import { MATH_PILLARS, PillarId } from '../data/sixMathData';

interface SixEssentialsSandboxProps {
  selectedPillar: PillarId;
  onSelectPillar: (id: PillarId) => void;
}

const SCALE_LANDMARKS = [
  { exp: 0, label: 'Human stride (1 m)' },
  { exp: 3, label: 'City block / km (10³ m)' },
  { exp: 7, label: 'Earth diameter (10⁷ m)' },
  { exp: 11, label: 'Earth–Sun orbit (10¹¹ m)' },
];

export const SixEssentialsSandbox: React.FC<SixEssentialsSandboxProps> = ({
  selectedPillar,
  onSelectPillar,
}) => {
  // 01. Numbers state
  const [exponent, setExponent] = useState<number>(6);

  // 02. Algebra state: geometric proof of (a + b)^2 = a^2 + 2ab + b^2
  const [algA, setAlgA] = useState<number>(6);
  const [algB, setAlgB] = useState<number>(3);

  // 03. Geometry state: indirect triangulation d = baseline * tan(theta)
  const [baseline, setBaseline] = useState<number>(50);
  const [angleDeg, setAngleDeg] = useState<number>(48);

  // 04. Probability state: Law of Large Numbers simulation
  const [trueProb, setTrueProb] = useState<number>(0.65);
  const [trialSeed, setTrialSeed] = useState<number>(1);
  const [trialCount, setTrialCount] = useState<number>(160);

  // 05. Analysis state: inscribed regular n-gon perimeter converging to 2*pi
  const [sides, setSides] = useState<number>(6);

  // 06. Dynamics state: logistic map x_{t+1} = r * x_t * (1 - x_t)
  const [growthR, setGrowthR] = useState<number>(3.15);
  const [initX, setInitX] = useState<number>(0.35);

  const activePillar =
    MATH_PILLARS.find((p) => p.id === selectedPillar) || MATH_PILLARS[0];

  // Derived values for Probability simulation (deterministic PRNG per seed so sliders stay crisp)
  const probSeries = useMemo(() => {
    let s = trialSeed * 9301 + Math.round(trueProb * 1000) * 49297 + 233;
    const nextRand = () => {
      s = (s * 1664525 + 1013904223) % 4294967296;
      return s / 4294967296;
    };
    let hits = 0;
    const points: Array<{ n: number; avg: number }> = [];
    for (let i = 1; i <= trialCount; i++) {
      if (nextRand() < trueProb) hits++;
      points.push({ n: i, avg: hits / i });
    }
    return {
      points,
      finalAvg: hits / trialCount,
    };
  }, [trueProb, trialSeed, trialCount]);

  // Derived values for Analysis polygon
  const polygonData = useMemo(() => {
    const r = 105;
    const cx = 260;
    const cy = 145;
    const pts: string[] = [];
    for (let i = 0; i < sides; i++) {
      const theta = (2 * Math.PI * i) / sides - Math.PI / 2;
      const x = cx + r * Math.cos(theta);
      const y = cy + r * Math.sin(theta);
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    const unitPerimeter = 2 * sides * Math.sin(Math.PI / sides);
    const exactCircumference = 2 * Math.PI;
    const errorPct =
      ((exactCircumference - unitPerimeter) / exactCircumference) * 100;
    return {
      pointsStr: pts.join(' '),
      unitPerimeter,
      exactCircumference,
      errorPct,
    };
  }, [sides]);

  // Derived values for Dynamics logistic orbit
  const dynamicsSeries = useMemo(() => {
    const steps = 28;
    const values: number[] = [initX];
    let x = initX;
    for (let t = 1; t <= steps; t++) {
      x = growthR * x * (1 - x);
      values.push(x);
    }
    const regime =
      growthR < 3.0
        ? 'Stable Equilibrium'
        : growthR < 3.45
          ? 'Period-2 Oscillation'
          : growthR < 3.57
            ? 'Period-4+ Cascade'
            : 'Chaotic Regime';
    return { values, regime };
  }, [growthR, initX]);

  // Geometry triangulation calculation
  const angleRad = (angleDeg * Math.PI) / 180;
  const targetDistance = baseline * Math.tan(angleRad);

  return (
    <section id="sandbox" className="py-16 border-b border-zinc-200/80">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header + 6 Pillar Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-wider uppercase text-zinc-500 mb-2">
              Hands-On Mathematical Sandbox
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-zinc-900">
              02. Explore Each Essential in Motion
            </h2>
            <p className="text-base text-zinc-600 mt-2 leading-relaxed">
              Manipulate each of the six pillars directly to see how mathematical thinking overcomes raw intuition.
            </p>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-zinc-200/70 rounded-lg shrink-0"
            role="tablist"
            aria-label="Select one of the Six Math Essentials"
          >
            {MATH_PILLARS.map((pillar) => {
              const active = pillar.id === selectedPillar;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectPillar(pillar.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-zinc-900 shadow-xs'
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  {pillar.index}. {pillar.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-Zone Educational Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT STAGE: Live Interactive SVG Canvas + Sliders (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-zinc-100">
                <div>
                  <span className="font-mono text-xs text-[#1D4ED8] tabular-nums">
                    ESSENTIAL {activePillar.index}
                  </span>
                  <h3 className="font-serif text-2xl font-medium text-zinc-900">
                    {activePillar.name}: {activePillar.tagline}
                  </h3>
                </div>
                <span className="font-mono text-xs text-zinc-500 hidden sm:inline tabular-nums">
                  {activePillar.formulaLabel}
                </span>
              </div>

              {/* Dynamic Interactive Stage per Pillar */}
              <div className="mt-5">
                {selectedPillar === 'numbers' && (
                  <div>
                    <svg
                      viewBox="0 0 520 260"
                      className="w-full h-auto select-none"
                      role="img"
                      aria-label="Comparison of linear vs logarithmic number scale"
                    >
                      {/* Top: Linear Scale Collapse */}
                      <text
                        x="24"
                        y="26"
                        className="fill-zinc-500 text-[11px] font-medium"
                      >
                        Linear intuition (0 to 10¹²): small &amp; medium scales crush invisibly near zero
                      </text>
                      <rect
                        x="24"
                        y="38"
                        width="472"
                        height="26"
                        rx="4"
                        fill="#F4F4F5"
                        stroke="#E4E4E7"
                      />
                      <rect
                        x="24"
                        y="38"
                        width={Math.max(3, (Math.pow(10, exponent) / 1e12) * 472)}
                        height="26"
                        rx="4"
                        fill="#C2410C"
                      />
                      <text
                        x="24"
                        y="82"
                        className="fill-[#C2410C] text-[11px] font-mono tabular-nums"
                      >
                        Linear fill: {((Math.pow(10, exponent) / 1e12) * 100).toFixed(exponent < 9 ? 4 : 1)}% of 10¹²
                      </text>

                      {/* Bottom: Logarithmic Ladder */}
                      <text
                        x="24"
                        y="124"
                        className="fill-zinc-700 text-[11px] font-medium"
                      >
                        Multiplicative (Log₁₀) ladder: every equal step multiplies by ×10
                      </text>
                      <line
                        x1="24"
                        y1="168"
                        x2="496"
                        y2="168"
                        stroke="#D4D4D8"
                        strokeWidth="2"
                      />
                      {Array.from({ length: 13 }, (_, k) => {
                        const x = 24 + (k / 12) * 472;
                        const isActive = k === exponent;
                        const landmark = SCALE_LANDMARKS.find((l) => l.exp === k);
                        return (
                          <g key={k}>
                            <line
                              x1={x}
                              y1="160"
                              x2={x}
                              y2="176"
                              stroke={isActive ? '#1D4ED8' : '#A1A1AA'}
                              strokeWidth={isActive ? 2.5 : 1.25}
                            />
                            <text
                              x={x}
                              y="194"
                              textAnchor="middle"
                              className={`text-[10px] font-mono tabular-nums ${
                                isActive
                                  ? 'fill-[#1D4ED8] font-semibold'
                                  : 'fill-zinc-500'
                              }`}
                            >
                              10^{k}
                            </text>
                            {landmark && (
                              <text
                                x={x}
                                y="220"
                                textAnchor={k === 0 ? 'start' : k >= 11 ? 'end' : 'middle'}
                                className="fill-zinc-500 text-[9px]"
                              >
                                {landmark.label}
                              </text>
                            )}
                          </g>
                        );
                      })}
                      {/* Active marker */}
                      <circle
                        cx={24 + (exponent / 12) * 472}
                        cy="168"
                        r="7"
                        fill="#1D4ED8"
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                    </svg>

                    <div className="mt-4 pt-4 border-t border-zinc-100">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <label htmlFor="exp-slider" className="font-medium text-zinc-800">
                          Order of Magnitude (10^k)
                        </label>
                        <span className="font-mono text-zinc-900 tabular-nums">
                          10^{exponent} = {Math.pow(10, exponent).toLocaleString()}×
                        </span>
                      </div>
                      <input
                        id="exp-slider"
                        type="range"
                        min={0}
                        max={12}
                        step={1}
                        value={exponent}
                        onChange={(e) => setExponent(Number(e.target.value))}
                        className="w-full precision-slider"
                      />
                    </div>
                  </div>
                )}

                {selectedPillar === 'algebra' && (
                  <div>
                    <svg
                      viewBox="0 0 520 260"
                      className="w-full h-auto select-none"
                      role="img"
                      aria-label="Geometric visualization of the algebraic identity (a + b) squared"
                    >
                      {(() => {
                        const total = algA + algB;
                        const size = 196;
                        const aPx = (algA / total) * size;
                        const bPx = (algB / total) * size;
                        const ox = 48;
                        const oy = 30;
                        return (
                          <g>
                            {/* a^2 */}
                            <rect
                              x={ox}
                              y={oy}
                              width={aPx}
                              height={aPx}
                              fill="#DBEAFE"
                              stroke="#1D4ED8"
                              strokeWidth="1.5"
                            />
                            <text
                              x={ox + aPx / 2}
                              y={oy + aPx / 2 + 4}
                              textAnchor="middle"
                              className="fill-[#1E40AF] text-xs font-mono font-medium tabular-nums"
                            >
                              a² = {algA * algA}
                            </text>

                            {/* a*b top right */}
                            <rect
                              x={ox + aPx}
                              y={oy}
                              width={bPx}
                              height={aPx}
                              fill="#CCFBF1"
                              stroke="#0F766E"
                              strokeWidth="1.5"
                            />
                            <text
                              x={ox + aPx + bPx / 2}
                              y={oy + aPx / 2 + 4}
                              textAnchor="middle"
                              className="fill-[#0F766E] text-[11px] font-mono tabular-nums"
                            >
                              ab={algA * algB}
                            </text>

                            {/* a*b bottom left */}
                            <rect
                              x={ox}
                              y={oy + aPx}
                              width={aPx}
                              height={bPx}
                              fill="#CCFBF1"
                              stroke="#0F766E"
                              strokeWidth="1.5"
                            />
                            <text
                              x={ox + aPx / 2}
                              y={oy + aPx + bPx / 2 + 4}
                              textAnchor="middle"
                              className="fill-[#0F766E] text-[11px] font-mono tabular-nums"
                            >
                              ab={algA * algB}
                            </text>

                            {/* b^2 bottom right */}
                            <rect
                              x={ox + aPx}
                              y={oy + aPx}
                              width={bPx}
                              height={bPx}
                              fill="#FFEDD5"
                              stroke="#C2410C"
                              strokeWidth="1.5"
                            />
                            <text
                              x={ox + aPx + bPx / 2}
                              y={oy + aPx + bPx / 2 + 4}
                              textAnchor="middle"
                              className="fill-[#C2410C] text-[11px] font-mono tabular-nums"
                            >
                              b²={algB * algB}
                            </text>

                            {/* Labels along sides */}
                            <text
                              x={ox + aPx / 2}
                              y={oy - 8}
                              textAnchor="middle"
                              className="fill-zinc-600 text-xs font-mono tabular-nums"
                            >
                              a = {algA}
                            </text>
                            <text
                              x={ox + aPx + bPx / 2}
                              y={oy - 8}
                              textAnchor="middle"
                              className="fill-zinc-600 text-xs font-mono tabular-nums"
                            >
                              b = {algB}
                            </text>

                            {/* Symbolic identity readout */}
                            <text
                              x="284"
                              y="66"
                              className="fill-zinc-500 text-xs font-medium"
                            >
                              Universal symbolic rule:
                            </text>
                            <text
                              x="284"
                              y="94"
                              className="fill-zinc-900 text-base font-mono font-medium"
                            >
                              (a + b)² = a² + 2ab + b²
                            </text>
                            <text
                              x="284"
                              y="134"
                              className="fill-zinc-500 text-xs font-medium"
                            >
                              Evaluated for current symbols:
                            </text>
                            <text
                              x="284"
                              y="160"
                              className="fill-[#1D4ED8] text-sm font-mono font-medium tabular-nums"
                            >
                              ({algA} + {algB})² = {algA * algA} + {2 * algA * algB} +{' '}
                              {algB * algB} = {total * total}
                            </text>
                            <text
                              x="284"
                              y="198"
                              className="fill-zinc-600 text-xs"
                            >
                              Change a or b: the symmetry always holds.
                            </text>
                          </g>
                        );
                      })()}
                    </svg>

                    <div className="mt-4 pt-4 border-t border-zinc-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <div className="flex justify-between text-xs mb-1.5">
                          <label htmlFor="alg-a" className="font-medium text-zinc-700">
                            Symbol a
                          </label>
                          <span className="font-mono tabular-nums">{algA}</span>
                        </div>
                        <input
                          id="alg-a"
                          type="range"
                          min={2}
                          max={10}
                          value={algA}
                          onChange={(e) => setAlgA(Number(e.target.value))}
                          className="w-full precision-slider"
                        />
                      </div>
                      <div>
                        <div className="flex justify-between text-xs mb-1.5">
                          <label htmlFor="alg-b" className="font-medium text-zinc-700">
                            Symbol b
                          </label>
                          <span className="font-mono tabular-nums">{algB}</span>
                        </div>
                        <input
                          id="alg-b"
                          type="range"
                          min={1}
                          max={8}
                          value={algB}
                          onChange={(e) => setAlgB(Number(e.target.value))}
                          className="w-full precision-slider"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {selectedPillar === 'geometry' && (
                  <div>
                    <svg
                      viewBox="0 0 520 260"
                      className="w-full h-auto select-none"
                      role="img"
                      aria-label="Triangulation diagram calculating unreachable distance from baseline and angle"
                    >
                      {(() => {
                        const basePx = 80 + ((baseline - 10) / 90) * 180;
                        const x0 = 60;
                        const y0 = 215;
                        const x1 = x0 + basePx;
                        const peakOffset = Math.min(165, Math.max(40, (targetDistance / 220) * 155));
                        const yPeak = y0 - peakOffset;

                        return (
                          <g>
                            {/* River / unreachable chasm band */}
                            <rect
                              x="24"
                              y={yPeak + 20}
                              width="472"
                              height={Math.max(24, y0 - yPeak - 45)}
                              fill="#F0F9FF"
                            />
                            <text
                              x="484"
                              y={yPeak + 38}
                              textAnchor="end"
                              className="fill-sky-700 text-[10px] font-mono"
                            >
                              Unreachable gap
                            </text>

                            {/* Right triangle */}
                            <polygon
                              points={`${x0},${y0} ${x1},${y0} ${x1},${yPeak}`}
                              fill="rgba(29, 78, 216, 0.08)"
                              stroke="#1D4ED8"
                              strokeWidth="2"
                            />

                            {/* Right angle marker */}
                            <polyline
                              points={`${x1 - 12},${y0} ${x1 - 12},${y0 - 12} ${x1},${y0 - 12}`}
                              fill="none"
                              stroke="#1D4ED8"
                              strokeWidth="1.25"
                            />

                            {/* Observer & Target nodes */}
                            <circle cx={x0} cy={y0} r="5" fill="#18181B" />
                            <circle cx={x1} cy={yPeak} r="6" fill="#C2410C" />

                            <text
                              x={x0}
                              y={y0 + 18}
                              textAnchor="middle"
                              className="fill-zinc-700 text-[11px] font-medium"
                            >
                              Observer (θ = {angleDeg}°)
                            </text>
                            <text
                              x={x1}
                              y={yPeak - 12}
                              textAnchor="middle"
                              className="fill-[#C2410C] text-[11px] font-semibold"
                            >
                              Distant Target
                            </text>

                            {/* Baseline & Distance labels */}
                            <text
                              x={(x0 + x1) / 2}
                              y={y0 + 18}
                              textAnchor="middle"
                              className="fill-zinc-800 text-xs font-mono tabular-nums"
                            >
                              b = {baseline} m
                            </text>
                            <text
                              x={x1 + 12}
                              y={(y0 + yPeak) / 2 + 4}
                              className="fill-[#1D4ED8] text-xs font-mono font-semibold tabular-nums"
                            >
                              d = {targetDistance.toFixed(1)} m
                            </text>
                          </g>
                        );
                      })()}
                    </svg>

                    <div className="mt-4 pt-4 border-t border-zinc-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <div className="flex justify-between text-xs mb-1.5">
                          <label htmlFor="geo-base" className="font-medium text-zinc-700">
                            Measured Baseline (b)
                          </label>
                          <span className="font-mono tabular-nums">{baseline} m</span>
                        </div>
                        <input
                          id="geo-base"
                          type="range"
                          min={10}
                          max={100}
                          value={baseline}
                          onChange={(e) => setBaseline(Number(e.target.value))}
                          className="w-full precision-slider"
                        />
                      </div>
                      <div>
                        <div className="flex justify-between text-xs mb-1.5">
                          <label htmlFor="geo-angle" className="font-medium text-zinc-700">
                            Sighting Angle (θ)
                          </label>
                          <span className="font-mono tabular-nums">{angleDeg}°</span>
                        </div>
                        <input
                          id="geo-angle"
                          type="range"
                          min={15}
                          max={75}
                          value={angleDeg}
                          onChange={(e) => setAngleDeg(Number(e.target.value))}
                          className="w-full precision-slider"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {selectedPillar === 'probability' && (
                  <div>
                    <svg
                      viewBox="0 0 520 260"
                      className="w-full h-auto select-none"
                      role="img"
                      aria-label="Law of Large Numbers convergence plot"
                    >
                      {/* Axes & grid */}
                      {[0, 0.25, 0.5, 0.75, 1].map((val) => {
                        const y = 22 + (1 - val) * 194;
                        return (
                          <g key={val}>
                            <line
                              x1="48"
                              y1={y}
                              x2="496"
                              y2={y}
                              stroke="#F4F4F5"
                              strokeWidth="1"
                            />
                            <text
                              x="40"
                              y={y + 4}
                              textAnchor="end"
                              className="fill-zinc-400 text-[10px] font-mono tabular-nums"
                            >
                              {val.toFixed(2)}
                            </text>
                          </g>
                        );
                      })}
                      {/* True probability line */}
                      <line
                        x1="48"
                        y1={22 + (1 - trueProb) * 194}
                        x2="496"
                        y2={22 + (1 - trueProb) * 194}
                        stroke="#0F766E"
                        strokeWidth="1.75"
                        strokeDasharray="5 4"
                      />
                      <text
                        x="496"
                        y={22 + (1 - trueProb) * 194 - 6}
                        textAnchor="end"
                        className="fill-[#0F766E] text-[10px] font-mono tabular-nums"
                      >
                        True p = {trueProb.toFixed(2)}
                      </text>

                      {/* Empirical running average polyline */}
                      <polyline
                        fill="none"
                        stroke="#1D4ED8"
                        strokeWidth="2.25"
                        points={probSeries.points
                          .map((pt) => {
                            const x = 48 + ((pt.n - 1) / (trialCount - 1)) * 448;
                            const y = 22 + (1 - pt.avg) * 194;
                            return `${x.toFixed(1)},${y.toFixed(1)}`;
                          })
                          .join(' ')}
                      />

                      <text
                        x="272"
                        y="246"
                        textAnchor="middle"
                        className="fill-zinc-500 text-[11px]"
                      >
                        Independent Trials (1 → {trialCount}) · Final Empirical Rate:{' '}
                        {probSeries.finalAvg.toFixed(3)}
                      </text>
                    </svg>

                    <div className="mt-4 pt-4 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex-1 min-w-[180px]">
                        <div className="flex justify-between text-xs mb-1.5">
                          <label htmlFor="prob-p" className="font-medium text-zinc-700">
                            True Event Probability (p)
                          </label>
                          <span className="font-mono tabular-nums">
                            {trueProb.toFixed(2)}
                          </span>
                        </div>
                        <input
                          id="prob-p"
                          type="range"
                          min={0.1}
                          max={0.9}
                          step={0.05}
                          value={trueProb}
                          onChange={(e) => setTrueProb(Number(e.target.value))}
                          className="w-full precision-slider"
                        />
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setTrialCount((n) => (n === 160 ? 500 : 160))}
                          className="px-3 py-1.5 text-xs font-medium border border-zinc-200 rounded-md hover:bg-zinc-50 whitespace-nowrap cursor-pointer"
                        >
                          {trialCount === 160 ? 'Expand to 500' : 'Zoom to 160'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setTrialSeed((s) => s + 1)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium bg-zinc-900 text-white rounded-md hover:bg-zinc-800 whitespace-nowrap cursor-pointer"
                        >
                          <Play className="w-3 h-3" aria-hidden="true" />
                          <span>New Sample</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {selectedPillar === 'analysis' && (
                  <div>
                    <svg
                      viewBox="0 0 520 260"
                      className="w-full h-auto select-none"
                      role="img"
                      aria-label="Inscribed polygon perimeter converging toward circle circumference"
                    >
                      {/* True unit circle */}
                      <circle
                        cx="260"
                        cy="145"
                        r="105"
                        fill="none"
                        stroke="#D4D4D8"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                      />
                      {/* Inscribed n-gon */}
                      <polygon
                        points={polygonData.pointsStr}
                        fill="rgba(29, 78, 216, 0.08)"
                        stroke="#1D4ED8"
                        strokeWidth="2"
                      />
                      <text
                        x="260"
                        y="138"
                        textAnchor="middle"
                        className="fill-zinc-900 text-sm font-mono font-medium tabular-nums"
                      >
                        P({sides}) = {polygonData.unitPerimeter.toFixed(4)}
                      </text>
                      <text
                        x="260"
                        y="158"
                        textAnchor="middle"
                        className="fill-zinc-500 text-xs font-mono tabular-nums"
                      >
                        Target 2π = {polygonData.exactCircumference.toFixed(4)}
                      </text>
                      <text
                        x="260"
                        y="176"
                        textAnchor="middle"
                        className="fill-[#0F766E] text-xs font-mono tabular-nums"
                      >
                        Error: {polygonData.errorPct.toFixed(2)}%
                      </text>
                    </svg>

                    <div className="mt-4 pt-4 border-t border-zinc-100">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <label htmlFor="analysis-n" className="font-medium text-zinc-800">
                          Polygon Sides (n → ∞)
                        </label>
                        <span className="font-mono text-zinc-900 tabular-nums">
                          n = {sides} sides
                        </span>
                      </div>
                      <input
                        id="analysis-n"
                        type="range"
                        min={3}
                        max={64}
                        step={1}
                        value={sides}
                        onChange={(e) => setSides(Number(e.target.value))}
                        className="w-full precision-slider"
                      />
                    </div>
                  </div>
                )}

                {selectedPillar === 'dynamics' && (
                  <div>
                    <svg
                      viewBox="0 0 520 260"
                      className="w-full h-auto select-none"
                      role="img"
                      aria-label="Time-series orbit of logistic dynamics equation"
                    >
                      {[0, 0.25, 0.5, 0.75, 1].map((v) => {
                        const y = 26 + (1 - v) * 188;
                        return (
                          <g key={v}>
                            <line
                              x1="44"
                              y1={y}
                              x2="496"
                              y2={y}
                              stroke="#F4F4F5"
                            />
                            <text
                              x="36"
                              y={y + 4}
                              textAnchor="end"
                              className="fill-zinc-400 text-[10px] font-mono tabular-nums"
                            >
                              {v.toFixed(2)}
                            </text>
                          </g>
                        );
                      })}
                      <polyline
                        fill="none"
                        stroke={growthR >= 3.57 ? '#C2410C' : '#1D4ED8'}
                        strokeWidth="2.25"
                        points={dynamicsSeries.values
                          .map((val, t) => {
                            const x = 44 + (t / (dynamicsSeries.values.length - 1)) * 452;
                            const y = 26 + (1 - val) * 188;
                            return `${x.toFixed(1)},${y.toFixed(1)}`;
                          })
                          .join(' ')}
                      />
                      {dynamicsSeries.values.map((val, t) => {
                        const x = 44 + (t / (dynamicsSeries.values.length - 1)) * 452;
                        const y = 26 + (1 - val) * 188;
                        return (
                          <circle
                            key={t}
                            cx={x}
                            cy={y}
                            r="3"
                            fill={growthR >= 3.57 ? '#C2410C' : '#1D4ED8'}
                          />
                        );
                      })}
                      <text
                        x="270"
                        y="246"
                        textAnchor="middle"
                        className="fill-zinc-600 text-[11px] font-medium"
                      >
                        Time Steps (t = 0 → 28) · Regime: {dynamicsSeries.regime}
                      </text>
                    </svg>

                    <div className="mt-4 pt-4 border-t border-zinc-100 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                      <div>
                        <div className="flex justify-between text-xs mb-1.5">
                          <label htmlFor="dyn-r" className="font-medium text-zinc-700">
                            Growth Rate (r)
                          </label>
                          <span className="font-mono tabular-nums">
                            {growthR.toFixed(2)}
                          </span>
                        </div>
                        <input
                          id="dyn-r"
                          type="range"
                          min={1.6}
                          max={3.95}
                          step={0.05}
                          value={growthR}
                          onChange={(e) => setGrowthR(Number(e.target.value))}
                          className="w-full precision-slider"
                        />
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex justify-between text-xs mb-1.5">
                            <label htmlFor="dyn-x0" className="font-medium text-zinc-700">
                              Start State (x₀)
                            </label>
                            <span className="font-mono tabular-nums">
                              {initX.toFixed(2)}
                            </span>
                          </div>
                          <input
                            id="dyn-x0"
                            type="range"
                            min={0.1}
                            max={0.9}
                            step={0.05}
                            value={initX}
                            onChange={(e) => setInitX(Number(e.target.value))}
                            className="w-full precision-slider"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setGrowthR(3.15);
                            setInitX(0.35);
                          }}
                          aria-label="Reset dynamics parameters"
                          className="p-2 border border-zinc-200 rounded-md text-zinc-600 hover:text-zinc-900 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: Intuition vs. Mathematical Lens (5 cols) */}
          <div className="lg:col-span-5 bg-[#FAF7F5] border border-zinc-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <div className="text-xs font-mono uppercase tracking-wide text-zinc-500 mb-2">
                  Core Principle
                </div>
                <p className="font-serif text-xl text-zinc-900 leading-relaxed">
                  {activePillar.coreIdea}
                </p>
              </div>

              <div className="pt-5 border-t border-zinc-200/80">
                <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wide text-[#C2410C] mb-2">
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Where Everyday Intuition Stops</span>
                </div>
                <p className="text-sm text-zinc-700 leading-relaxed">
                  {activePillar.intuitionGap}
                </p>
              </div>

              <div className="pt-5 border-t border-zinc-200/80">
                <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wide text-[#1D4ED8] mb-2">
                  <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>What This Essential Unlocks</span>
                </div>
                <p className="text-sm text-zinc-900 font-medium leading-relaxed">
                  {activePillar.mathReveal}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-zinc-200/80">
              <div className="text-xs font-mono uppercase tracking-wide text-zinc-500 mb-2">
                Connected Essentials
              </div>
              <div className="flex flex-wrap gap-2">
                {activePillar.connectedTo.map((targetId) => {
                  const target = MATH_PILLARS.find((p) => p.id === targetId);
                  if (!target) return null;
                  return (
                    <button
                      key={targetId}
                      type="button"
                      onClick={() => onSelectPillar(targetId)}
                      className="px-3 py-1.5 text-xs font-medium bg-white border border-zinc-200 rounded-md text-zinc-800 hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {target.index}. {target.name} →
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
