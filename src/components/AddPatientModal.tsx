import { useState } from 'react';
import { Patient, CONDITION_PRESETS } from '../data/hospital';

interface Props {
  onClose: () => void;
  onAdd: (patient: Patient) => void;
}

export default function AddPatientModal({ onClose, onAdd }: Props) {
  const [form, setForm] = useState({
    name: '',
    bed: 'Bed #108 • General Ward',
    conditionPreset: 'Typhoid',
    injCount: 3,
    bottleType: '2x Normal Saline (NS 0.9%) + 1x Ringer Lactate (RL)',
    medName: CONDITION_PRESETS.Typhoid.medName,
    medPrice: CONDITION_PRESETS.Typhoid.medPrice,
    eat: CONDITION_PRESETS.Typhoid.eat,
    avoid: CONDITION_PRESETS.Typhoid.avoid,
  });

  function applyPreset(key: string) {
    const preset = CONDITION_PRESETS[key];
    if (!preset) return;
    setForm((f) => ({ ...f, conditionPreset: key, medName: preset.medName, medPrice: preset.medPrice, eat: preset.eat, avoid: preset.avoid }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const preset = CONDITION_PRESETS[form.conditionPreset];
    const eatList = form.eat.split(',').map((s) => s.trim()).filter(Boolean);
    const avoidList = form.avoid.split(',').map((s) => s.trim()).filter(Boolean);

    onAdd({
      id: 'p' + Date.now(),
      name: form.name.trim(),
      ageGender: 'Admitted Today',
      bed: form.bed.trim() || 'Bed #108 • General Ward',
      condition: preset?.label || form.conditionPreset,
      healthStatus: 'Active Treatment',
      vitals: { temp: '98.9°F', bp: '118/78 mmHg', spo2: '99%' },
      nextDose: { injName: 'Scheduled IV Dose', bottleName: form.bottleType, secondsLeft: 3600 },
      labReports: [
        { test: 'CBC & Platelet Screening', result: 'Normal Range', range: '1.5L – 4.5L /µL', status: 'normal' },
        { test: 'Hydration & Electrolytes', result: 'Improving', range: 'Balanced', status: 'normal' },
      ],
      injections:
        form.injCount > 0
          ? [{ name: 'IV Antibiotic & Gastric Guard Injections', doses: `${form.injCount} Injections`, time: 'Administered', price: form.injCount * 150 }]
          : [{ name: 'No Injections Required', doses: '0 Injections', time: 'Oral Meds Only', price: 0 }],
      ivBottles: [{ name: form.bottleType, qty: '2 Bottles', status: '1 Done, 1 Running', price: 260 }],
      medicines: [{ name: form.medName.trim() || 'Standard Recovery Kit', dose: 'As Prescribed by Hospital', price: form.medPrice }],
      diet: {
        reason: `Recommended nutrition and dietary guidance for ${preset?.label || form.conditionPreset}:`,
        eat: eatList,
        avoid: avoidList,
      },
    });
  }

  const inputCls = 'w-full px-3.5 py-2.5 rounded-2xl bg-white border border-teal-900/15 focus:outline-none focus:ring-2 focus:ring-[#0F766E]/30';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-lg bg-[#F6F8F7] rounded-3xl p-6 sm:p-7 shadow-2xl border border-white/60 my-8">
        <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-200/70 hover:bg-slate-200 flex items-center justify-center text-slate-600 font-bold text-sm">
          ✕
        </button>

        <div className="mb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">Maa Shakti Hospital Ward</span>
          <h3 className="text-xl font-extrabold text-[#064E3B] mt-0.5">Add Patient Health & Diet Status</h3>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Patient Name *</label>
              <input type="text" required placeholder="e.g. Rajesh Patel" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Bed / Ward No.</label>
              <input type="text" value={form.bed} onChange={(e) => setForm({ ...form, bed: e.target.value })} className={inputCls} />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Patient Diagnosis / Condition *</label>
            <select value={form.conditionPreset} onChange={(e) => applyPreset(e.target.value)} className={inputCls}>
              {Object.entries(CONDITION_PRESETS).map(([key, p]) => (
                <option key={key} value={key}>{p.label}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Injections Administered (Count)</label>
              <input type="number" min={0} max={20} value={form.injCount} onChange={(e) => setForm({ ...form, injCount: Math.max(0, parseInt(e.target.value) || 0) })} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">IV Bottle Administered</label>
              <select value={form.bottleType} onChange={(e) => setForm({ ...form, bottleType: e.target.value })} className={inputCls}>
                <option value="2x Normal Saline (NS 0.9%) + 1x Ringer Lactate (RL)">2x NS (0.9%) + 1x RL</option>
                <option value="2x Dextrose Normal Saline (DNS) + 1x NS">2x DNS + 1x NS</option>
                <option value="1x Ringer Lactate (RL 500ml) + 1x Dextrose 5%">1x RL + 1x Dextrose 5%</option>
                <option value="3x Normal Saline (NS 0.9% - 500ml)">3x Normal Saline (NS 0.9%)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Main Medicine Name</label>
              <input type="text" value={form.medName} onChange={(e) => setForm({ ...form, medName: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Medicine Price (₹)</label>
              <input type="number" min={0} value={form.medPrice} onChange={(e) => setForm({ ...form, medPrice: Math.max(0, parseInt(e.target.value) || 0) })} className={inputCls} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-emerald-800 mb-1">✅ Recommended Diet (Eat)</label>
              <textarea rows={2} value={form.eat} onChange={(e) => setForm({ ...form, eat: e.target.value })} className="w-full px-3 py-2 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-xs focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-rose-800 mb-1">❌ Foods to Avoid</label>
              <textarea rows={2} value={form.avoid} onChange={(e) => setForm({ ...form, avoid: e.target.value })} className="w-full px-3 py-2 rounded-2xl bg-rose-50/70 border border-rose-200 text-xs focus:outline-none" />
            </div>
          </div>

          <button type="submit" className="w-full py-3 rounded-full bg-gradient-to-r from-[#0F766E] to-[#064E3B] text-white font-bold text-sm shadow-lg shadow-teal-900/20 hover:opacity-95 transition-all active:scale-95">
            Save & View Patient Status
          </button>
        </form>
      </div>
    </div>
  );
}
