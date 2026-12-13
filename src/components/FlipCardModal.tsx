import { useEffect, useState } from 'react';
import { Patient } from '../data/hospital';
import { calculateTotals } from '../data/hospital';

interface Props {
  patient: Patient;
  onClose: () => void;
}

export default function FlipCardModal({ patient, onClose }: Props) {
  const [flipped, setFlipped] = useState(false);
  const totals = calculateTotals(patient);

  useEffect(() => setFlipped(false), [patient]);

  const totalInjCount = patient.injections.reduce((acc, item) => acc + (parseInt(item.doses) || 1), 0);
  const totalBottleCount = patient.ivBottles.reduce((acc, item) => acc + (parseInt(item.qty) || 1), 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 backdrop-blur-sm">
      <div className="relative w-full max-w-md bg-[#F6F8F7] rounded-3xl p-6 shadow-2xl border border-white/60 space-y-4">
        <div className="flip-scene w-full h-72">
          <div
            onClick={() => setFlipped((f) => !f)}
            className={`flip-card-inner ${flipped ? 'is-flipped' : ''}`}
          >
            {/* Front: health, injections & IV bottles */}
            <div className="flip-face bg-gradient-to-br from-[#064E3B] via-[#0B5D4B] to-[#0F766E] text-white p-6 flex flex-col justify-between shadow-xl border border-teal-300/20">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-emerald-200 font-semibold">Maa Shakti Hospital</p>
                  <p className="text-xl font-extrabold tracking-tight mt-0.5">{patient.name}</p>
                  <p className="text-xs text-emerald-100">{patient.bed}</p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md text-[11px] font-semibold">Tap to Flip ↻</span>
              </div>

              <div className="bg-white/10 rounded-2xl p-3.5 backdrop-blur-md space-y-1.5">
                <p className="text-[11px] uppercase tracking-wider text-emerald-200 font-bold">Diagnosis & Condition</p>
                <p className="text-sm font-bold text-white">{patient.condition}</p>
                <div className="flex items-center gap-3 pt-1 text-xs text-emerald-100">
                  <span>💉 {totalInjCount} Injections</span>
                  <span>•</span>
                  <span>🧴 {totalBottleCount} IV Bottles</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/15 text-xs">
                <span className="text-emerald-100">Total Treatment & Meds</span>
                <span className="text-base font-extrabold text-white">₹{totals.grandTotal}</span>
              </div>
            </div>

            {/* Back: diet chart */}
            <div className="flip-face flip-back bg-white text-slate-800 p-5 flex flex-col justify-between shadow-xl border-2 border-[#0F766E]/25">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#0F766E]">Condition Diet Chart</span>
                <span className="text-[11px] font-semibold text-slate-400">Tap to Flip ↺</span>
              </div>

              <div className="space-y-2.5 text-xs overflow-y-auto my-1">
                <div className="p-2.5 rounded-xl bg-emerald-50/80 border border-emerald-200/70">
                  <p className="font-extrabold text-emerald-900 mb-1">✅ Recommended Diet (Eat):</p>
                  <p className="text-emerald-800 leading-relaxed">{patient.diet.eat.join(' • ')}</p>
                </div>
                <div className="p-2.5 rounded-xl bg-rose-50/80 border border-rose-200/70">
                  <p className="font-extrabold text-rose-900 mb-1">❌ Foods to Avoid:</p>
                  <p className="text-rose-800 leading-relaxed">{patient.diet.avoid.join(' • ')}</p>
                </div>
              </div>

              <div className="text-[11px] text-center font-semibold text-emerald-700 pt-1 border-t border-slate-100">
                Maa Shakti Hospital • Vadodara
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-2.5 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-sm transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
}
