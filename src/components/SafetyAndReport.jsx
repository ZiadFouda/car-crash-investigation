import { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Maximize2,
  Minimize2,
  Mic,
  Printer,
  Clock,
  Play,
  RotateCcw,
  CheckCircle2,
  FileCheck2,
} from 'lucide-react';

export default function SafetyAndReport({ activeCase, physics, teamNames, onUpdateTeamName }) {
  const [impactTime, setImpactTime] = useState(0.15); // seconds
  const [fullscreenSlide, setFullscreenSlide] = useState(false);
  const [timerRunning, setTimerRunning] = useState(false);
  const [secondsElapsed, setSecondsElapsed] = useState(0);

  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => setSecondsElapsed((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  // Impulse-momentum safety metrics for 75 kg occupant
  const avgForceN = physics.occDeltaP / impactTime;
  const gForce = avgForceN / (physics.occMass * 9.81);
  const noSafetyForceN = physics.occDeltaP / 0.015;
  const forceReduction = noSafetyForceN / avgForceN;

  const safetyRating =
    impactTime >= 0.12
      ? { label: 'HIGH PROTECTION (Seatbelt + Airbag)', color: 'text-emerald-300', bg: 'bg-emerald-500/20 border-emerald-500/40' }
      : impactTime >= 0.05
      ? { label: 'MODERATE PROTECTION (Seatbelt Only)', color: 'text-amber-300', bg: 'bg-amber-500/20 border-amber-500/40' }
      : { label: 'SEVERE IMPACT RISK (No Restraint)', color: 'text-rose-300', bg: 'bg-rose-500/20 border-rose-500/40' };

  const formatTimer = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="space-y-8">
      {/* STUDENT D: SAFETY ENGINEER & SLIDE DESIGNER */}
      <section id="student-d" className="rounded-2xl border border-slate-700/80 bg-[#0E1729] p-5 sm:p-7 shadow-xl">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/35 text-purple-300 text-xs font-bold uppercase tracking-wider mb-2">
              <ShieldCheck size={13} /> Student D — Safety Engineer & Slide Designer
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              Seatbelts, Airbags & Impulse–Momentum Physics + Final Slide
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Same momentum change <code className="text-purple-300">Δp = m·Δv</code>, longer stopping time{' '}
              <code className="text-emerald-300">Δt</code> → dramatically smaller force{' '}
              <code className="text-amber-300">F = Δp / Δt</code>.
            </p>
          </div>
        </div>

        {/* Impulse Lab */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-6">
          <div className="lg:col-span-6 rounded-xl bg-slate-900/80 border border-slate-800 p-5">
            <h3 className="text-sm font-bold text-white mb-3">Interactive Restraint Time Simulator (75 kg Occupant)</h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {[
                { label: 'No Restraint (0.015 s)', t: 0.015 },
                { label: 'Seatbelt Only (0.065 s)', t: 0.065 },
                { label: 'Seatbelt + Airbag (0.15 s)', t: 0.15 },
              ].map((p) => (
                <button
                  key={p.label}
                  onClick={() => setImpactTime(p.t)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
                    Math.abs(impactTime - p.t) < 0.005
                      ? 'bg-purple-500/25 border-purple-400 text-purple-200'
                      : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="mb-4">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Stopping Duration (Δt)</span>
                <span className="font-mono text-cyan-300 font-bold">{impactTime.toFixed(3)} s</span>
              </div>
              <input
                type="range"
                min={0.015}
                max={0.22}
                step={0.005}
                value={impactTime}
                onChange={(e) => setImpactTime(Number(e.target.value))}
                className="w-full accent-purple-500 cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 font-mono">
              <div className="rounded-lg bg-slate-950/70 border border-slate-800 p-3">
                <div className="text-[11px] font-sans text-slate-400">Average Force on Body</div>
                <div className="text-lg font-extrabold text-amber-300">
                  {(avgForceN / 1000).toFixed(1)} kN
                </div>
                <div className="text-[11px] text-slate-500">{Math.round(avgForceN).toLocaleString()} N</div>
              </div>
              <div className="rounded-lg bg-slate-950/70 border border-slate-800 p-3">
                <div className="text-[11px] font-sans text-slate-400">Deceleration Load</div>
                <div className="text-lg font-extrabold text-cyan-300">{gForce.toFixed(1)} G</div>
                <div className="text-[11px] text-emerald-400">{forceReduction.toFixed(1)}× safer vs rigid stop</div>
              </div>
            </div>

            <div className={`mt-3 px-3.5 py-2 rounded-lg border text-xs font-bold ${safetyRating.bg} ${safetyRating.color}`}>
              {safetyRating.label}
            </div>
          </div>

          {/* AI Safety Explanation */}
          <div className="lg:col-span-6 rounded-xl bg-slate-900/80 border border-slate-800 p-5 space-y-3 text-sm text-slate-300 leading-relaxed">
            <h3 className="text-sm font-bold text-white">How Safety Systems Apply Momentum Conservation</h3>
            <p>
              <strong className="text-cyan-300">1. Why Passengers Keep Moving:</strong> Before impact, the passenger moves at the car’s velocity (<code className="text-white">{physics.v1ix.toFixed(1)} m/s</code>). During collision, external road/crumple forces rapidly change the car’s momentum, while inertia carries an unrestrained occupant forward.
            </p>
            <p>
              <strong className="text-emerald-300">2. Seatbelts Lock & Stretch:</strong> A seatbelt applies a controlled internal force to the strong ribcage/pelvis and stretches slightly, extending <code className="text-white">Δt</code> so the occupant stops with the car instead of hitting the windshield.
            </p>
            <p>
              <strong className="text-amber-300">3. Airbags Cushion & Vent:</strong> Airbags inflate in ~30 ms and deflate cleanly as the head presses in, stretching stopping distance and multiplying <code className="text-white">Δt</code> up to 10×—cutting peak impact force by ~90%.
            </p>
          </div>
        </div>

        {/* Final Presentation Slide Studio */}
        <div
          className={
            fullscreenSlide
              ? 'fixed inset-0 z-50 bg-[#050914] p-4 sm:p-10 flex flex-col justify-center overflow-y-auto'
              : 'rounded-2xl border-2 border-purple-500/40 bg-gradient-to-br from-[#0B1230] via-[#111C42] to-[#0A1428] p-5 sm:p-7'
          }
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-purple-300">
                FINAL PRESENTATION SLIDE • GROUP 3
              </span>
              <h3 className="text-lg sm:text-2xl font-extrabold text-white">
                {activeCase.code}: {activeCase.title} — Momentum Proof & Safety
              </h3>
            </div>
            <button
              onClick={() => setFullscreenSlide((f) => !f)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-500 hover:bg-purple-400 text-white font-bold text-xs cursor-pointer transition-colors"
            >
              {fullscreenSlide ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
              {fullscreenSlide ? 'Exit Fullscreen' : 'Present Slide Fullscreen'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl bg-slate-900/80 border border-slate-700 p-4">
              <div className="text-xs font-bold text-cyan-300 uppercase mb-1.5">1. Intersection Data</div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Car 1: <strong>{physics.m1} kg</strong> @ <strong>{physics.v1ix.toFixed(1)} m/s East</strong>
                <br />
                Car 2: <strong>{physics.m2} kg</strong> @ <strong>{physics.v2iy.toFixed(1)} m/s North</strong>
              </p>
            </div>
            <div className="rounded-xl bg-slate-900/80 border border-emerald-500/40 p-4">
              <div className="text-xs font-bold text-emerald-300 uppercase mb-1.5">2. Momentum Conserved</div>
              <p className="text-xs text-slate-300 leading-relaxed font-mono">
                |P_before| = {Math.round(physics.totalPiMag).toLocaleString()} kg·m/s
                <br />
                |P_after| = {Math.round(physics.totalPfMag).toLocaleString()} kg·m/s (100% Match ✔)
              </p>
            </div>
            <div className="rounded-xl bg-slate-900/80 border border-amber-500/40 p-4">
              <div className="text-xs font-bold text-amber-300 uppercase mb-1.5">3. Lifesaving Engineering</div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Extending impact time Δt to <strong>{impactTime.toFixed(3)} s</strong> via seatbelts & airbags cuts occupant force by{' '}
                <strong>{forceReduction.toFixed(1)}×</strong>!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* STUDENT E: PRESENTER + GROUP OUTCOME REPORT */}
      <section id="student-e" className="rounded-2xl border border-slate-700/80 bg-[#0E1729] p-5 sm:p-7 shadow-xl">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-5 no-print">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/35 text-rose-300 text-xs font-bold uppercase tracking-wider mb-2">
              <Mic size={13} /> Student E — Presenter & Final Group Outcome
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              Presentation Script & Official Physics Accident Report
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono">
              <Clock size={14} className="text-cyan-400" />
              <span className="text-white font-bold">{formatTimer(secondsElapsed)}</span>
              <button
                onClick={() => setTimerRunning((r) => !r)}
                className="text-amber-300 hover:underline font-sans font-bold cursor-pointer"
              >
                {timerRunning ? 'Pause' : 'Start'}
              </button>
              <button
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsElapsed(0);
                }}
                className="text-slate-400 hover:text-white cursor-pointer"
                title="Reset timer"
              >
                <RotateCcw size={13} />
              </button>
            </div>

            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs sm:text-sm cursor-pointer transition-colors"
            >
              <Printer size={15} />
              Print / Save PDF Report
            </button>
          </div>
        </div>

        {/* Editable Team Roster */}
        <div className="rounded-xl bg-slate-900/70 border border-slate-800 p-4 mb-5 no-print">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
            Group 3 Team Names (Auto-updates the Printable Report Below)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {[
              { key: 'studentA', label: 'Student A (Investigator)' },
              { key: 'studentB', label: 'Student B (Data Analyst)' },
              { key: 'studentC', label: 'Student C (Calculator)' },
              { key: 'studentD', label: 'Student D (Safety & Slide)' },
              { key: 'studentE', label: 'Student E (Presenter)' },
            ].map((s) => (
              <div key={s.key}>
                <label className="block text-[11px] text-slate-400 mb-1">{s.label}</label>
                <input
                  type="text"
                  value={teamNames[s.key]}
                  onChange={(e) => onUpdateTeamName(s.key, e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-white text-xs focus:outline-none focus:border-cyan-400"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Presenter Cue Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 no-print">
          <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-rose-300 mb-2">
              Presenter Cue 1 — Why Conservation of Momentum Works
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              “During the tiny fraction of a second when two cars collide at an intersection, the internal crash forces between them are huge compared to road friction. Because those internal forces are equal and opposite (Newton’s 3rd Law), total momentum before impact must equal total momentum after impact.”
            </p>
          </div>
          <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-300 mb-2">
              Presenter Cue 2 — Reconstructing the Crash Backward
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              “By measuring the post-crash direction ({physics.angleDeg.toFixed(1)}° NE) and final speed ({physics.v1fMag.toFixed(2)} m/s) from skid marks, investigators work backward with <code className="text-white">Σpᵢ = Σp_f</code> to prove each vehicle’s exact speed before impact—even without traffic cameras.”
            </p>
          </div>
        </div>

        {/* GROUP OUTCOME: OFFICIAL REPORT */}
        <article className="print-report rounded-2xl bg-slate-950/90 border border-slate-700 p-5 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">
                <FileCheck2 size={14} /> Official Group 3 Outcome
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                Physics-Based Accident Investigation Report — {activeCase.code}
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs font-bold">
              <CheckCircle2 size={14} /> Momentum Conservation Verified
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 text-xs">
            <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
              <span className="text-slate-400 block">Investigator (A)</span>
              <strong className="text-white">{teamNames.studentA}</strong>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
              <span className="text-slate-400 block">Data Analyst (B)</span>
              <strong className="text-white">{teamNames.studentB}</strong>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
              <span className="text-slate-400 block">Calculator (C)</span>
              <strong className="text-white">{teamNames.studentC}</strong>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
              <span className="text-slate-400 block">Safety & Slide (D)</span>
              <strong className="text-white">{teamNames.studentD}</strong>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
              <span className="text-slate-400 block">Presenter (E)</span>
              <strong className="text-white">{teamNames.studentE}</strong>
            </div>
          </div>

          <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
            <p>
              <strong className="text-white">1. Collision Summary ({activeCase.title}):</strong> {activeCase.summary}
            </p>
            <p>
              <strong className="text-white">2. Vector Momentum Analysis:</strong> Before impact, Vehicle 1 ({physics.m1} kg) carried{' '}
              <span className="font-mono text-cyan-300">{Math.round(physics.p1ix).toLocaleString()} kg·m/s</span> East, and Vehicle 2 ({physics.m2} kg) carried{' '}
              <span className="font-mono text-amber-300">{Math.round(physics.p2iy).toLocaleString()} kg·m/s</span> North, yielding a total initial momentum magnitude of{' '}
              <span className="font-mono text-white">{Math.round(physics.totalPiMag).toLocaleString()} kg·m/s</span> at{' '}
              <span className="font-mono text-white">{physics.angleDeg.toFixed(1)}° NE</span>. Immediately after impact, total momentum measured{' '}
              <span className="font-mono text-emerald-300">{Math.round(physics.totalPfMag).toLocaleString()} kg·m/s</span>—proving exact conservation of momentum while{' '}
              <span className="font-mono text-rose-300">{physics.keLostPct.toFixed(1)}%</span> of kinetic energy converted into structural deformation and heat.
            </p>
            <p>
              <strong className="text-white">3. Occupant Safety Conclusion:</strong> By applying the impulse–momentum theorem (<code className="text-white">F·Δt = Δp</code>), seatbelts and airbags increase the passenger deceleration window to <span className="font-mono text-white">{impactTime.toFixed(3)} s</span>, lowering peak impact force on a 75 kg occupant to{' '}
              <span className="font-mono text-amber-300">{(avgForceN / 1000).toFixed(1)} kN ({gForce.toFixed(1)} G)</span>—a{' '}
              <strong className="text-emerald-300">{forceReduction.toFixed(1)}× force reduction</strong> compared to an unrestrained rigid collision.
            </p>
          </div>
        </article>
      </section>
    </div>
  );
}
