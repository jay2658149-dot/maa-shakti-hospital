import { Patient, calculateTotals } from '../data/hospital';

interface Props {
  patient: Patient;
  onClose: () => void;
}

export default function WhatsAppModal({ patient, onClose }: Props) {
  const totals = calculateTotals(patient);
  const totalInjCount = patient.injections.reduce((acc, item) => acc + (parseInt(item.doses) || 1), 0);
  const totalBottleCount = patient.ivBottles.reduce((acc, item) => acc + (parseInt(item.qty) || 1), 0);

  const text =
    `*Maa Shakti Hospital — Patient Care Update*\n` +
    `👤 *Patient:* ${patient.name} (${patient.bed})\n` +
    `🩺 *Diagnosis:* ${patient.condition}\n` +
    `📊 *Status:* ${patient.healthStatus} (BP: ${patient.vitals.bp}, SpO2: ${patient.vitals.spo2})\n` +
    `💉 *Treatment:* ${totalInjCount} Injections | ${totalBottleCount} IV Bottles\n` +
    `✅ *Recommended Diet:* ${patient.diet.eat.slice(0, 3).join(', ')}\n` +
    `❌ *Avoid:* ${patient.diet.avoid.slice(0, 2).join(', ')}\n` +
    `💰 *Total Meds + Inj + IV Bill:* ₹${totals.grandTotal}`;

  function copyReport() {
    navigator.clipboard.writeText(text).catch(() => {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 backdrop-blur-sm">
      <div className="relative w-full max-w-md bg-[#F6F8F7] rounded-3xl p-6 shadow-2xl border border-white/60 space-y-4">
        <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-200/70 hover:bg-slate-200 flex items-center justify-center text-slate-600 font-bold text-sm">
          ✕
        </button>

        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-xl shadow-md">📲</div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">1-Click Family Update</span>
            <h3 className="text-lg font-extrabold text-[#064E3B]">WhatsApp Health Summary</h3>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-emerald-900/10 text-xs text-slate-700 whitespace-pre-line leading-relaxed max-h-64 overflow-y-auto">
          {text}
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button onClick={copyReport} className="py-2.5 px-4 rounded-full bg-white hover:bg-slate-100 text-[#064E3B] border border-teal-900/15 font-bold text-xs transition-all">
            📋 Copy Report
          </button>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(text)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2.5 px-4 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs text-center shadow-md transition-all"
          >
            Send on WhatsApp →
          </a>
        </div>
      </div>
    </div>
  );
}
