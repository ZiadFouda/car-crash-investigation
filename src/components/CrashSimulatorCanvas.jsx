import { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Gauge, Eye, EyeOff } from 'lucide-react';

export default function CrashSimulatorCanvas({ physics }) {
  const canvasRef = useRef(null);
  const [playing, setPlaying] = useState(true);
  const [slowMo, setSlowMo] = useState(false);
  const [showVectors, setShowVectors] = useState(true);
  const [simTime, setSimTime] = useState(0); // -1.8s to +2.4s, impact at 0.0s

  const stateRef = useRef({ t: -1.8, playing: true, slowMo: false, showVectors: true, physics });
  stateRef.current.playing = playing;
  stateRef.current.slowMo = slowMo;
  stateRef.current.showVectors = showVectors;
  stateRef.current.physics = physics;

  const handleReset = () => {
    stateRef.current.t = -1.8;
    setSimTime(-1.8);
    setPlaying(true);
  };

  useEffect(() => {
    let rafId;
    let last = performance.now();

    const drawArrow = (ctx, x1, y1, x2, y2, color, label) => {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy);
      if (len < 6) return;
      const angle = Math.atan2(dy, dx);
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      const head = 8;
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - head * Math.cos(angle - Math.PI / 6), y2 - head * Math.sin(angle - Math.PI / 6));
      ctx.lineTo(x2 - head * Math.cos(angle + Math.PI / 6), y2 - head * Math.sin(angle + Math.PI / 6));
      ctx.closePath();
      ctx.fill();

      if (label) {
        ctx.font = '700 11px JetBrains Mono, monospace';
        ctx.fillText(label, x2 + 6, y2 - 6);
      }
      ctx.restore();
    };

    const drawCar = (ctx, x, y, angleRad, bodyColor, accentColor, label) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angleRad);

      // Shadow
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.beginPath();
      ctx.roundRect(-22, -11, 46, 26, 6);
      ctx.fill();

      // Car body
      ctx.fillStyle = bodyColor;
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-23, -13, 46, 26, 6);
      ctx.fill();
      ctx.stroke();

      // Windshield & rear window
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.roundRect(-4, -9, 15, 18, 3);
      ctx.fill();
      ctx.beginPath();
      ctx.roundRect(-17, -8, 8, 16, 2);
      ctx.fill();

      // Headlights
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(20, -10, 3, 5);
      ctx.fillRect(20, 5, 3, 5);

      ctx.restore();

      ctx.fillStyle = '#f8fafc';
      ctx.font = '700 11px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(label, x, y - 20);
    };

    const render = (now) => {
      const dtReal = Math.min((now - last) / 1000, 0.05);
      last = now;

      const st = stateRef.current;
      if (st.playing) {
        const speed = st.slowMo ? 0.3 : 1.0;
        st.t += dtReal * speed;
        if (st.t > 2.4) {
          st.t = -1.8;
        }
        setSimTime(st.t);
      }

      const canvas = canvasRef.current;
      if (!canvas) {
        rafId = requestAnimationFrame(render);
        return;
      }
      const ctx = canvas.getContext('2d');
      const W = canvas.width;
      const H = canvas.height;
      const cx = W * 0.44;
      const cy = H * 0.56;
      const scale = 8.5; // pixels per meter
      const p = st.physics;
      const t = st.t;

      // Background
      ctx.fillStyle = '#091122';
      ctx.fillRect(0, 0, W, H);

      // Grass / city blocks
      ctx.fillStyle = '#0d1930';
      const roadHalf = 58;
      ctx.fillRect(0, 0, cx - roadHalf, cy - roadHalf);
      ctx.fillRect(cx + roadHalf, 0, W - (cx + roadHalf), cy - roadHalf);
      ctx.fillRect(0, cy + roadHalf, cx - roadHalf, H - (cy + roadHalf));
      ctx.fillRect(cx + roadHalf, cy + roadHalf, W - (cx + roadHalf), H - (cy + roadHalf));

      // Roads
      ctx.fillStyle = '#1b2438';
      ctx.fillRect(0, cy - roadHalf, W, roadHalf * 2);
      ctx.fillRect(cx - roadHalf, 0, roadHalf * 2, H);

      // Dashed lane dividers
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.55)';
      ctx.lineWidth = 2;
      ctx.setLineDash([14, 12]);
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(cx - roadHalf, cy);
      ctx.moveTo(cx + roadHalf, cy);
      ctx.lineTo(W, cy);
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, cy - roadHalf);
      ctx.moveTo(cx, cy + roadHalf);
      ctx.lineTo(cx, H);
      ctx.stroke();
      ctx.setLineDash([]);

      // Crosswalks
      ctx.fillStyle = 'rgba(226, 232, 240, 0.25)';
      for (let i = -42; i <= 34; i += 16) {
        ctx.fillRect(cx - roadHalf - 16, cy + i, 10, 10);
        ctx.fillRect(cx + roadHalf + 6, cy + i, 10, 10);
        ctx.fillRect(cx + i, cy - roadHalf - 16, 10, 10);
        ctx.fillRect(cx + i, cy + roadHalf + 6, 10, 10);
      }

      // Compute vehicle positions (note canvas +y is South, physics +y is North so subtract y!)
      let x1, y1, ang1, vx1, vy1;
      let x2, y2, ang2, vx2, vy2;

      if (t <= 0) {
        x1 = cx + p.v1ix * t * scale;
        y1 = cy - p.v1iy * t * scale;
        ang1 = 0;
        vx1 = p.v1ix;
        vy1 = p.v1iy;

        x2 = cx + p.v2ix * t * scale;
        y2 = cy - p.v2iy * t * scale;
        ang2 = -Math.PI / 2;
        vx2 = p.v2ix;
        vy2 = p.v2iy;
      } else {
        // Skid marks from impact center
        const end1x = cx + p.v1fx * t * scale;
        const end1y = cy - p.v1fy * t * scale;
        const end2x = cx + p.v2fx * t * scale;
        const end2y = cy - p.v2fy * t * scale;

        ctx.strokeStyle = 'rgba(15, 23, 42, 0.75)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(end1x, end1y);
        ctx.stroke();

        if (p.restitution > 0.001) {
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(end2x, end2y);
          ctx.stroke();
        }

        x1 = end1x;
        y1 = end1y;
        vx1 = p.v1fx;
        vy1 = p.v1fy;
        ang1 = Math.atan2(-p.v1fy, p.v1fx);

        if (p.restitution <= 0.001) {
          // Locked together slightly offset so both frames remain visible
          x2 = end1x - 8;
          y2 = end1y + 14;
          ang2 = ang1 - 0.35;
          vx2 = p.v2fx;
          vy2 = p.v2fy;
        } else {
          x2 = end2x;
          y2 = end2y;
          vx2 = p.v2fx;
          vy2 = p.v2fy;
          ang2 = Math.atan2(-p.v2fy, p.v2fx);
        }
      }

      // Impact flash ring around t = 0
      if (t >= 0 && t < 0.35) {
        const alpha = 1 - t / 0.35;
        const radius = 14 + t * 140;
        ctx.strokeStyle = `rgba(239, 68, 68, ${alpha})`;
        ctx.fillStyle = `rgba(251, 146, 60, ${alpha * 0.35})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Draw vehicles
      drawCar(ctx, x1, y1, ang1, '#2563eb', '#93c5fd', `Car 1 (${p.m1} kg)`);
      drawCar(ctx, x2, y2, ang2, '#d97706', '#fde68a', `Car 2 (${p.m2} kg)`);

      // Draw momentum vectors
      if (st.showVectors) {
        const vScale = 3.2;
        drawArrow(ctx, x1, y1, x1 + vx1 * vScale, y1 - vy1 * vScale, '#38bdf8', `v₁`);
        drawArrow(ctx, x2, y2, x2 + vx2 * vScale, y2 - vy2 * vScale, '#fbbf24', `v₂`);

        // Resultant total momentum direction marker at corner compass
        const px = W - 82;
        const py = 74;
        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(px - 62, py - 56, 124, 112, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#94a3b8';
        ctx.font = '700 10px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('TOTAL MOMENTUM P', px, py - 38);

        const pNorm = p.totalPiMag > 0 ? 34 / p.totalPiMag : 0;
        drawArrow(ctx, px - 15, py + 24, px - 15 + p.totalPix * pNorm, py + 24 - p.totalPiy * pNorm, '#10b981', `${p.angleDeg.toFixed(1)}° NE`);
      }

      // Phase badge top-left
      const phase = t < -0.05 ? 'BEFORE IMPACT' : t < 0.25 ? 'IMPACT (t = 0.00 s)' : 'AFTER IMPACT';
      const phaseCol = t < -0.05 ? '#38bdf8' : t < 0.25 ? '#ef4444' : '#10b981';
      ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
      ctx.strokeStyle = phaseCol;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(14, 14, 210, 34, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = phaseCol;
      ctx.font = '700 11px JetBrains Mono, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`${phase}  •  t=${t.toFixed(2)}s`, 24, 35);

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="rounded-2xl border border-slate-700/80 bg-[#0E1729] overflow-hidden shadow-2xl">
      {/* Canvas */}
      <div className="relative bg-[#091122]">
        <canvas ref={canvasRef} width={760} height={420} className="w-full h-auto block" />
      </div>

      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-slate-900/90 border-t border-slate-800">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer transition-colors"
          >
            {playing ? <Pause size={14} /> : <Play size={14} />}
            {playing ? 'Pause' : 'Play'}
          </button>
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 cursor-pointer transition-colors"
          >
            <RotateCcw size={14} />
            Replay
          </button>
          <button
            onClick={() => setSlowMo((s) => !s)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg font-semibold text-xs border cursor-pointer transition-colors ${
              slowMo
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Gauge size={14} />
            {slowMo ? 'Slow-Mo 0.3×' : 'Normal 1×'}
          </button>
          <button
            onClick={() => setShowVectors((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs border border-slate-700 cursor-pointer transition-colors"
          >
            {showVectors ? <Eye size={14} /> : <EyeOff size={14} />}
            Vectors
          </button>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="text-slate-400">
            t = <strong className="text-white">{simTime.toFixed(2)} s</strong>
          </span>
          <span className="px-2.5 py-1 rounded-md bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 font-bold">
            |P_before| = |P_after| = {Math.round(physics.totalPiMag).toLocaleString()} kg·m/s
          </span>
        </div>
      </div>
    </div>
  );
}
