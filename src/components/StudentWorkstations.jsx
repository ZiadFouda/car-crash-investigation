import { useState } from 'react';
import {
  Sparkles,
  FileText,
  Table2,
  Calculator,
  Copy,
  Check,
  CheckCircle2,
  HelpCircle,
  Sliders,
} from 'lucide-react';
import { CASE_PRESETS } from '../data/crashScenarios';

export default function StudentWorkstations({
  activeCase,
  onSelectPreset,
  onGenerateRandom,
  params,
  onUpdateParam,
  physics,
}) {
  const [copiedCsv, setCopiedCsv] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState({});

  const copyTableCsv = () => {
    const csv = [
      'Vehicle,Mass (kg),vx Before (m/s),vy Before (m/s),px Before (kg*m/s),py Before (kg*m/s),vx After (m/s),vy After (m/s),px After (kg*m/s),py After (kg*m/s)',
      `${activeCase.v1Name},${physics.m1},${physics.v1ix.toFixed(2)},${physics.v1iy.toFixed(2)},${physics.p1ix.toFixed(1)},${physics.p1iy.toFixed(1)},${physics.v1fx.toFixed(2)},${physics.v1fy.toFixed(2)},${physics.p1fx.toFixed(1)},${physics.p1fy.toFixed(1)}`,
      `${activeCase.v2Name},${physics.m2},${physics.v2ix.toFixed(2)},${physics.v2iy.toFixed(2)},${physics.p2ix.toFixed(1)},${physics.p2iy.toFixed(1)},${physics.v2fx.toFixed(2)},${physics.v2fy.toFixed(2)},${physics.p2fx.toFixed(1)},${physics.p2fy.toFixed(1)}`,
      `System Total,${physics.totalMass},-,-,${physics.totalPix.toFixed(1)},${physics.totalPiy.toFixed(1)},-,-,${physics.totalPfx.toFixed(1)},${physics.totalPfy.toFixed(1)}`,
    ].join('\n');
    navigator.clipboard?.writeText(csv);
    setCopiedCsv(true);
    setTimeout(() => setCopiedCsv(false), 2000);
  };

  const quizQuestions = [
    {
      id: 'q1',
      prompt: 'In an isolated intersection crash (ignoring external road friction during the brief impact), what happens to total system momentum?',
      options: [
        'Total momentum vector before impact equals total momentum vector after impact.',
        'Momentum disappears completely because the cars crumple.',
        'Only kinetic energy is conserved, never momentum.',
      ],
      correct: 0,
    },
    {
      id: 'q2',
      prompt: `For our current case (${physics.m1} kg East + ${physics.m2} kg North), why does the combined wreck slide northeast instead of pure East or North?`,
      options: [
        'Because momentum is a vector, so x (East) and y (North) momenta combine.',
        'Because gravity pulls cars northeast.',
        'Because mass increases after impact.',
      ],
      correct: 0,
    },
    {
      id: 'q3',
      prompt: 'When two vehicles lock together on impact (inelastic collision), what happens to kinetic energy?',
      options: [
        'Part of the kinetic energy transforms into crumple deformation, heat, and sound.',
        'Kinetic energy doubles on impact.',
        'Kinetic energy stays 100% unchanged in inelastic crashes.',
      ],
      correct: 0,
    },
  ];

  return (
    <div className="space-y-8">
      {/* STUDENT A: ACCIDENT INVESTIGATOR */}
      <section id="student-a" className="rounded-2xl border border-slate-700/80 bg-[#0E1729] p-5 sm:p-7 shadow-xl">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300 text-xs font-bold uppercase tracking-wider mb-2">
              <FileText size={13} /> Student A — Accident Investigator
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              AI Collision Scenario & Field Summary
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Select a forensic intersection case or generate a fresh AI scenario, then review the crash timeline.
            </p>
          </div>

          <button
            onClick={onGenerateRandom}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:brightness-110 text-slate-950 font-extrabold text-xs sm:text-sm shadow-lg shadow-amber-500/20 cursor-pointer transition-all"
          >
            <Sparkles size={16} />
            Generate New AI Scenario
          </button>
        </div>

        {/* Preset tabs */}
        <div className="flex flex-wrap gap-2 mb-5">
          {CASE_PRESETS.map((preset) => {
            const active = activeCase.id === preset.id;
            return (
              <button
                key={preset.id}
                onClick={() => onSelectPreset(preset)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  active
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                    : 'bg-slate-900/70 border-slate-700 text-slate-300 hover:border-slate-500'
                }`}
              >
                {preset.code}: {preset.title}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Narrative */}
          <div className="lg:col-span-7 rounded-xl bg-slate-900/80 border border-slate-800 p-4 sm:p-5">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="px-2.5 py-0.5 rounded-md bg-red-500/15 border border-red-500/30 text-red-300 text-xs font-mono font-bold">
                {activeCase.code}
              </span>
              <span className="text-xs text-slate-400 font-medium">{activeCase.weather}</span>
              <span className="text-xs text-amber-300/90 font-semibold">• {activeCase.lightState}</span>
            </div>
            <h3 className="text-base font-bold text-white mb-2">Incident Summary</h3>
            <p className="text-slate-300 text-sm leading-relaxed">{activeCase.summary}</p>
          </div>

          {/* Chronological Timeline */}
          <div className="lg:col-span-5 rounded-xl bg-slate-900/80 border border-slate-800 p-4 sm:p-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300 mb-3">
              Crash Reconstruction Timeline
            </h3>
            <div className="space-y-3">
              {activeCase.timeline.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-slate-800 text-amber-300 border border-slate-700 shrink-0 mt-0.5">
                    {item.t}
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed">{item.event}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STUDENT B: DATA ANALYST */}
      <section id="student-b" className="rounded-2xl border border-slate-700/80 bg-[#0E1729] p-5 sm:p-7 shadow-xl">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/35 text-cyan-300 text-xs font-bold uppercase tracking-wider mb-2">
              <Table2 size={13} /> Student B — Data Analyst
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              Extracted Masses, Velocities & Telemetry Table
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Adjust any vehicle parameter live or inspect the organized pre-impact and post-impact physics data.
            </p>
          </div>

          <button
            onClick={copyTableCsv}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 font-bold text-xs cursor-pointer transition-colors"
          >
            {copiedCsv ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
            {copiedCsv ? 'Copied CSV!' : 'Copy Data Table (CSV)'}
          </button>
        </div>

        {/* Interactive Parameter Sliders */}
        <div className="rounded-xl bg-slate-900/70 border border-slate-800 p-4 mb-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">
            <Sliders size={14} className="text-cyan-400" />
            Live Telemetry Controls (Updates Simulator, Table & Calculations)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-blue-300 font-semibold">Car 1 Mass (m₁)</span>
                <span className="font-mono text-white font-bold">{params.m1} kg</span>
              </div>
              <input
                type="range"
                min={800}
                max={3000}
                step={50}
                value={params.m1}
                onChange={(e) => onUpdateParam('m1', Number(e.target.value))}
                className="w-full accent-blue-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-blue-300 font-semibold">Car 1 Speed (v₁ East)</span>
                <span className="font-mono text-white font-bold">{params.v1} m/s</span>
              </div>
              <input
                type="range"
                min={4}
                max={35}
                step={1}
                value={params.v1}
                onChange={(e) => onUpdateParam('v1', Number(e.target.value))}
                className="w-full accent-blue-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-amber-300 font-semibold">Car 2 Mass (m₂)</span>
                <span className="font-mono text-white font-bold">{params.m2} kg</span>
              </div>
              <input
                type="range"
                min={800}
                max={3500}
                step={50}
                value={params.m2}
                onChange={(e) => onUpdateParam('m2', Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-amber-300 font-semibold">Car 2 Speed (v₂ North)</span>
                <span className="font-mono text-white font-bold">{params.v2} m/s</span>
              </div>
              <input
                type="range"
                min={4}
                max={35}
                step={1}
                value={params.v2}
                onChange={(e) => onUpdateParam('v2', Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-emerald-300 font-semibold">Elasticity (e)</span>
                <span className="font-mono text-white font-bold">
                  {params.restitution === 0 ? '0.00 (Locked)' : params.restitution.toFixed(2)}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={params.restitution}
                onChange={(e) => onUpdateParam('restitution', Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Organized Data Table */}
        <div className="overflow-x-auto rounded-xl border border-slate-800">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-900 text-slate-300 uppercase text-[11px] font-bold tracking-wider">
              <tr>
                <th className="px-4 py-3">Vehicle / System</th>
                <th className="px-4 py-3">Mass (kg)</th>
                <th className="px-4 py-3">Initial Velocity (m/s)</th>
                <th className="px-4 py-3">Initial Momentum (kg·m/s)</th>
                <th className="px-4 py-3">Final Velocity (m/s)</th>
                <th className="px-4 py-3">Final Momentum (kg·m/s)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-950/50 font-mono text-xs">
              <tr>
                <td className="px-4 py-3 font-sans font-bold text-blue-300">{activeCase.v1Name}</td>
                <td className="px-4 py-3 text-white">{physics.m1.toLocaleString()}</td>
                <td className="px-4 py-3 text-slate-300">({physics.v1ix.toFixed(1)}, 0.0) East</td>
                <td className="px-4 py-3 text-cyan-300">({Math.round(physics.p1ix).toLocaleString()}, 0)</td>
                <td className="px-4 py-3 text-slate-300">
                  ({physics.v1fx.toFixed(2)}, {physics.v1fy.toFixed(2)})
                </td>
                <td className="px-4 py-3 text-emerald-300">
                  ({Math.round(physics.p1fx).toLocaleString()}, {Math.round(physics.p1fy).toLocaleString()})
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-sans font-bold text-amber-300">{activeCase.v2Name}</td>
                <td className="px-4 py-3 text-white">{physics.m2.toLocaleString()}</td>
                <td className="px-4 py-3 text-slate-300">(0.0, {physics.v2iy.toFixed(1)}) North</td>
                <td className="px-4 py-3 text-cyan-300">(0, {Math.round(physics.p2iy).toLocaleString()})</td>
                <td className="px-4 py-3 text-slate-300">
                  ({physics.v2fx.toFixed(2)}, {physics.v2fy.toFixed(2)})
                </td>
                <td className="px-4 py-3 text-emerald-300">
                  ({Math.round(physics.p2fx).toLocaleString()}, {Math.round(physics.p2fy).toLocaleString()})
                </td>
              </tr>
              <tr className="bg-emerald-950/30 font-bold">
                <td className="px-4 py-3 font-sans text-emerald-300">TOTAL SYSTEM (Σ)</td>
                <td className="px-4 py-3 text-white">{physics.totalMass.toLocaleString()}</td>
                <td className="px-4 py-3 text-slate-400">θ = {physics.angleDeg.toFixed(1)}° NE</td>
                <td className="px-4 py-3 text-cyan-200">
                  |Pᵢ| = {Math.round(physics.totalPiMag).toLocaleString()}
                </td>
                <td className="px-4 py-3 text-slate-300">
                  {physics.restitution <= 0.001
                    ? `${physics.v1fMag.toFixed(2)} m/s (${(physics.v1fMag * 3.6).toFixed(1)} km/h)`
                    : 'Separated'}
                </td>
                <td className="px-4 py-3 text-emerald-300">
                  |P_f| = {Math.round(physics.totalPfMag).toLocaleString()} ✔
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* STUDENT C: PHYSICS CALCULATOR */}
      <section id="student-c" className="rounded-2xl border border-slate-700/80 bg-[#0E1729] p-5 sm:p-7 shadow-xl">
        <div className="mb-5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-2">
            <Calculator size={13} /> Student C — Physics Calculator
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            Total Momentum Before & After Impact (Step-by-Step)
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Using the Law of Conservation of Linear Momentum in 2D: <code className="text-emerald-300">Σp⃗_before = Σp⃗_after</code>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
          {/* Before Impact */}
          <div className="rounded-xl bg-slate-900/80 border border-cyan-500/30 p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-cyan-300 mb-3">
              Step 1 — Total Momentum Before Impact
            </div>
            <div className="space-y-2.5 font-mono text-xs sm:text-sm text-slate-200">
              <p>
                p₁x = m₁ · v₁x = {physics.m1} × {physics.v1ix.toFixed(1)} ={' '}
                <strong className="text-cyan-300">{Math.round(physics.p1ix).toLocaleString()} kg·m/s</strong>
              </p>
              <p>
                p₂y = m₂ · v₂y = {physics.m2} × {physics.v2iy.toFixed(1)} ={' '}
                <strong className="text-amber-300">{Math.round(physics.p2iy).toLocaleString()} kg·m/s</strong>
              </p>
              <div className="pt-2 border-t border-slate-800">
                <p>
                  |P⃗_before| = √(p₁x² + p₂y²) ={' '}
                  <strong className="text-white text-base">
                    {Math.round(physics.totalPiMag).toLocaleString()} kg·m/s
                  </strong>
                </p>
                <p className="text-slate-400 text-xs mt-1">
                  Direction θ = tan⁻¹(p₂y / p₁x) = {physics.angleDeg.toFixed(1)}° North of East
                </p>
              </div>
            </div>
          </div>

          {/* After Impact */}
          <div className="rounded-xl bg-slate-900/80 border border-emerald-500/30 p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-300 mb-3">
              Step 2 — Velocity & Momentum After Impact
            </div>
            <div className="space-y-2.5 font-mono text-xs sm:text-sm text-slate-200">
              {physics.restitution <= 0.001 ? (
                <>
                  <p>
                    v_fx = Σpx / (m₁ + m₂) = {Math.round(physics.totalPix).toLocaleString()} / {physics.totalMass} ={' '}
                    <strong className="text-cyan-300">{physics.v1fx.toFixed(2)} m/s</strong>
                  </p>
                  <p>
                    v_fy = Σpy / (m₁ + m₂) = {Math.round(physics.totalPiy).toLocaleString()} / {physics.totalMass} ={' '}
                    <strong className="text-amber-300">{physics.v1fy.toFixed(2)} m/s</strong>
                  </p>
                  <p>
                    |v⃗_final| = √(v_fx² + v_fy²) ={' '}
                    <strong className="text-white">
                      {physics.v1fMag.toFixed(2)} m/s ({(physics.v1fMag * 3.6).toFixed(1)} km/h)
                    </strong>
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Car 1 Final: ({physics.v1fx.toFixed(2)}, {physics.v1fy.toFixed(2)}) m/s (|v₁f| ={' '}
                    {physics.v1fMag.toFixed(2)} m/s)
                  </p>
                  <p>
                    Car 2 Final: ({physics.v2fx.toFixed(2)}, {physics.v2fy.toFixed(2)}) m/s (|v₂f| ={' '}
                    {physics.v2fMag.toFixed(2)} m/s)
                  </p>
                </>
              )}
              <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <span>
                  |P⃗_after| ={' '}
                  <strong className="text-emerald-300 text-base">
                    {Math.round(physics.totalPfMag).toLocaleString()} kg·m/s
                  </strong>
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold">
                  <CheckCircle2 size={13} /> Conserved (ΔP = 0)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Energy Insight + Quick Check */}
        <div className="rounded-xl bg-slate-900/60 border border-slate-800 p-4 mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs sm:text-sm text-slate-300">
            <strong className="text-amber-300">Kinetic Energy Check:</strong> Before ={' '}
            <span className="font-mono text-white">{(physics.keInitial / 1000).toFixed(1)} kJ</span> → After ={' '}
            <span className="font-mono text-white">{(physics.keFinal / 1000).toFixed(1)} kJ</span> (
            <span className="font-mono text-rose-300">
              {(physics.keLost / 1000).toFixed(1)} kJ / {physics.keLostPct.toFixed(1)}%
            </span>{' '}
            absorbed by vehicle crumple, heat & sound).
          </div>
        </div>

        {/* Interactive Concept Check */}
        <div className="rounded-xl bg-slate-950/60 border border-slate-800 p-4 sm:p-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-300 mb-3">
            <HelpCircle size={14} /> Physics Concept Check (Test Yourself)
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {quizQuestions.map((q) => {
              const picked = quizAnswers[q.id];
              return (
                <div key={q.id} className="rounded-lg bg-slate-900/80 border border-slate-800 p-3.5">
                  <p className="text-xs font-semibold text-white mb-2.5 leading-relaxed">{q.prompt}</p>
                  <div className="space-y-1.5">
                    {q.options.map((opt, idx) => {
                      const isPicked = picked === idx;
                      const isRight = idx === q.correct;
                      let cls = 'bg-slate-800/80 border-slate-700 text-slate-300 hover:border-slate-500';
                      if (picked !== undefined) {
                        if (isRight) cls = 'bg-emerald-500/20 border-emerald-500 text-emerald-200';
                        else if (isPicked) cls = 'bg-rose-500/20 border-rose-500 text-rose-200';
                      }
                      return (
                        <button
                          key={idx}
                          onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                          className={`w-full text-left px-2.5 py-2 rounded-md border text-[11px] leading-snug cursor-pointer transition-colors ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
