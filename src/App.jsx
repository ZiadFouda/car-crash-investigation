import { useMemo, useState } from 'react';
import { ShieldAlert, Compass, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { CASE_PRESETS, computeCollisionPhysics, generateRandomCase } from './data/crashScenarios';
import CrashSimulatorCanvas from './components/CrashSimulatorCanvas';
import StudentWorkstations from './components/StudentWorkstations';
import SafetyAndReport from './components/SafetyAndReport';

export default function App() {
  const [activeCase, setActiveCase] = useState(CASE_PRESETS[0]);
  const [params, setParams] = useState({
    m1: CASE_PRESETS[0].m1,
    v1: CASE_PRESETS[0].v1,
    m2: CASE_PRESETS[0].m2,
    v2: CASE_PRESETS[0].v2,
    restitution: CASE_PRESETS[0].restitution,
  });

  const [teamNames, setTeamNames] = useState({
    studentA: 'Student A',
    studentB: 'Student B',
    studentC: 'Student C',
    studentD: 'Student D',
    studentE: 'Student E',
  });

  const handleSelectPreset = (preset) => {
    setActiveCase(preset);
    setParams({
      m1: preset.m1,
      v1: preset.v1,
      m2: preset.m2,
      v2: preset.v2,
      restitution: preset.restitution,
    });
  };

  const handleGenerateRandom = () => {
    const generated = generateRandomCase();
    setActiveCase(generated);
    setParams({
      m1: generated.m1,
      v1: generated.v1,
      m2: generated.m2,
      v2: generated.v2,
      restitution: generated.restitution,
    });
  };

  const handleUpdateParam = (key, val) => {
    setParams((prev) => ({ ...prev, [key]: val }));
  };

  const handleUpdateTeamName = (key, val) => {
    setTeamNames((prev) => ({ ...prev, [key]: val }));
  };

  const physics = useMemo(() => computeCollisionPhysics(params), [params]);

  const navLinks = [
    { href: '#simulator', label: '2D Simulator' },
    { href: '#student-a', label: 'A • Investigator' },
    { href: '#student-b', label: 'B • Analyst' },
    { href: '#student-c', label: 'C • Calculator' },
    { href: '#student-d', label: 'D • Safety & Slide' },
    { href: '#student-e', label: 'E • Report' },
  ];

  return (
    <div className="min-h-screen bg-[#070D19] text-slate-100">
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-800/90 bg-[#070D19]/90 backdrop-blur-md no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <ShieldAlert size={19} />
            </div>
            <div>
              <div className="text-sm font-extrabold tracking-tight text-white leading-none">
                GROUP 3 <span className="text-amber-400">// CRASH LAB</span>
              </div>
              <div className="text-[11px] text-slate-400 font-medium mt-0.5">
                Conservation of Momentum Investigation
              </div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/80 transition-colors"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <a
            href="#student-e"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 text-xs font-bold shrink-0 transition-colors"
          >
            Final Report <ArrowUpRight size={14} />
          </a>
        </div>
      </header>

      <main id="top" className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
        {/* Hero + Live 2D Simulator */}
        <section id="simulator" className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start no-print">
          <div className="xl:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/35 text-cyan-300 text-xs font-bold">
              <Compass size={13} /> Group 3 • Car Crash Investigation Team
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Intersection Collision{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-cyan-300 to-emerald-400">
                Forensic Physics Lab
              </span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              An interactive physics investigation analyzing a two-vehicle intersection collision using the{' '}
              <strong className="text-white">Law of Conservation of Momentum</strong> (<code className="text-cyan-300">Σp⃗_i = Σp⃗_f</code>) and the{' '}
              <strong className="text-white">Impulse–Momentum Theorem</strong> (<code className="text-amber-300">F·Δt = Δp</code>).
            </p>

            {/* Quick KPI Telemetry Grid */}
            <div className="grid grid-cols-2 gap-3 font-mono">
              <div className="rounded-xl bg-[#0E1729] border border-slate-700/80 p-3.5">
                <div className="text-[11px] font-sans text-slate-400">Total Momentum Before</div>
                <div className="text-lg font-extrabold text-cyan-300 mt-0.5">
                  {Math.round(physics.totalPiMag).toLocaleString()}
                </div>
                <div className="text-[10px] text-slate-500">kg·m/s @ {physics.angleDeg.toFixed(1)}° NE</div>
              </div>

              <div className="rounded-xl bg-[#0E1729] border border-emerald-500/40 p-3.5">
                <div className="text-[11px] font-sans text-slate-400">Total Momentum After</div>
                <div className="text-lg font-extrabold text-emerald-300 mt-0.5 flex items-center gap-1.5">
                  {Math.round(physics.totalPfMag).toLocaleString()}
                  <CheckCircle2 size={15} />
                </div>
                <div className="text-[10px] text-emerald-400/90">100% Conserved (ΔP = 0)</div>
              </div>

              <div className="rounded-xl bg-[#0E1729] border border-slate-700/80 p-3.5">
                <div className="text-[11px] font-sans text-slate-400">Post-Impact Speed</div>
                <div className="text-lg font-extrabold text-white mt-0.5">
                  {physics.restitution <= 0.001
                    ? `${physics.v1fMag.toFixed(2)} m/s`
                    : `${physics.v1fMag.toFixed(1)} / ${physics.v2fMag.toFixed(1)}`}
                </div>
                <div className="text-[10px] text-slate-500">
                  {physics.restitution <= 0.001 ? `${(physics.v1fMag * 3.6).toFixed(1)} km/h combined` : 'Separated vectors'}
                </div>
              </div>

              <div className="rounded-xl bg-[#0E1729] border border-slate-700/80 p-3.5">
                <div className="text-[11px] font-sans text-slate-400">KE Absorbed in Crash</div>
                <div className="text-lg font-extrabold text-rose-300 mt-0.5">
                  {physics.keLostPct.toFixed(1)}%
                </div>
                <div className="text-[10px] text-slate-500">{(physics.keLost / 1000).toFixed(1)} kJ crumple/heat</div>
              </div>
            </div>
          </div>

          <div className="xl:col-span-7">
            <CrashSimulatorCanvas physics={physics} />
          </div>
        </section>

        {/* Students A, B, C */}
        <StudentWorkstations
          activeCase={activeCase}
          onSelectPreset={handleSelectPreset}
          onGenerateRandom={handleGenerateRandom}
          params={params}
          onUpdateParam={handleUpdateParam}
          physics={physics}
        />

        {/* Students D, E & Final Report */}
        <SafetyAndReport
          activeCase={activeCase}
          physics={physics}
          teamNames={teamNames}
          onUpdateTeamName={handleUpdateTeamName}
        />
      </main>

      <footer className="border-t border-slate-800/80 bg-[#050914] py-6 text-center text-xs text-slate-400 no-print">
        <p className="font-semibold text-slate-300">
          Group 3: Car Crash Investigation Team — Physics Conservation of Momentum Lab
        </p>
        <p className="mt-1">
          Interactive Scenario Reconstruction • Telemetry Analysis • Impulse Safety Engineering • Official Report
        </p>
      </footer>
    </div>
  );
}
