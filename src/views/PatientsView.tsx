import { useEffect, useState } from 'react';
import { Patient, calculateTotals, formatSeconds } from '../data/hospital';
import TiltCard from '../components/TiltCard';

interface Props {
  patients: Patient[];
  selectedPatientId: string;
  onSelectPatient: (id: string) => void;
  onAddPatient: () => void;
  onWhatsApp: (id: string) => void;
  onDischarge: (id: string) => void;
  onFlipCard: (id: string) => void;
}

export default function PatientsView({ patients, selectedPatientId, onSelectPatient, onAddPatient, onWhatsApp, onDischarge, onFlipCard }: Props) {
  const patient = patients.find((p) => p.id === selectedPatientId) || patients[0];
  const [now, setNow] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setNow((n) => n + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  if (!patient) {
    return (
      <section className="view-section space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#064E3B]">Patient Health &amp; Treatment Status</h2>
        <div className="clinical-card rounded-3xl p-8 text-center text-slate-500">
          No patients admitted yet. Click “+ Add Patient” to begin.
        </div>
      </section>
    );
  }

  const totals = calculateTotals(patient);
  const totalInjCount = patient.injections.reduce((acc, item) => acc + (parseInt(item.doses) || 1), 0);
  const totalBottleCount = patient.ivBottles.reduce((acc, item) => acc + (parseInt(item.qty) || 1), 0);

  const vitalBadges = Object.entries(patient.vitals).map(([key, val]) => (
    <div key={key} className="px-3.5 py-2 rounded-2xl bg-white/80 border border-teal-900/10">
      <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400">{key}</p>
      <p className="text-sm font-extrabold text-[#064E3B]">{val}</p>
    </div>
  ));

  return (
    <section className="view-section space-y-6">
      {/* Header & patient selector */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">Maa Shakti Hospital • Ward &amp; Care Tracker</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#064E3B] mt-1">Patient Health &amp; Treatment Status</h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap gap-2">
            {patients.map((p) => (
              <button
                key={p.id}
                onClick={() => onSelectPatient(p.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                  p.id === patient.id
                    ? 'bg-[#0F766E] text-white shadow-md shadow-teal-900/15'
                    : 'bg-white text-slate-700 border border-teal-900/15 hover:border-[#0F766E]'
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>
          <button onClick={onAddPatient} className="px-4 py-2 rounded-full bg-[#064E3B] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-bold shadow-md transition-all active:scale-95">
            + Add Patient
          </button>
        </div>
      </div>

      {/* Patient health summary, vitals & action bar */}
      <div className="clinical-card rounded-3xl p-6 sm:p-7 border-l-4 border-l-[#0F766E] space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-extrabold border border-emerald-200/70">● {patient.healthStatus}</span>
              <span className="text-xs font-semibold text-slate-500">{patient.bed} • {patient.ageGender}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#064E3B]">{patient.name}</h3>
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-teal-50/90 border border-teal-200/60 text-xs sm:text-sm font-bold text-[#0F766E]">
              <span>Diagnosis:</span>
              <span className="text-[#064E3B]">{patient.condition}</span>
            </div>
          </div>

          <div className="flex flex-col sm:items-end gap-3">
            <div className="flex flex-wrap gap-2">{vitalBadges}</div>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => onWhatsApp(patient.id)} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-all">
                📲 WhatsApp Family
              </button>
              <button onClick={() => onDischarge(patient.id)} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white hover:bg-teal-50 text-[#064E3B] border border-teal-900/20 text-xs font-bold transition-all">
                🧾 Discharge &amp; Bill
              </button>
              <button onClick={() => onFlipCard(patient.id)} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-gradient-to-r from-[#0F766E] to-[#064E3B] text-white text-xs font-bold shadow-md hover:opacity-95 transition-all">
                🪪 3D Flip Card
              </button>
            </div>
          </div>
        </div>

        {/* Live countdown strip */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-[#064E3B]/5 via-teal-500/10 to-emerald-500/5 border border-teal-900/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#064E3B] text-white flex items-center justify-center text-base shrink-0">⏱️</div>
            <div>
              <p className="text-[11px] uppercase tracking-wider font-extrabold text-[#0F766E]">⏱️ Next Injection &amp; IV Drip Countdown</p>
              <p className="text-xs sm:text-sm font-bold text-slate-800">
                Next: <span className="text-[#064E3B]">{patient.nextDose?.injName || 'Scheduled Check'}</span> • Drip:{' '}
                <span className="text-[#0F766E]">{patient.nextDose?.bottleName || 'Monitoring'}</span>
              </p>
            </div>
          </div>
          <span
            key={now}
            data-seconds={patient.nextDose?.secondsLeft ?? 0}
            className="live-dose-countdown px-4 py-1.5 rounded-full bg-[#064E3B] text-emerald-200 font-mono text-sm font-extrabold tracking-wider shadow-sm self-end sm:self-center"
          >
            {formatSeconds(Math.max(0, (patient.nextDose?.secondsLeft ?? 0) - now))}
          </span>
        </div>
      </div>

      {/* Injections & IV bottles */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <TiltCard className="clinical-card rounded-3xl p-6 space-y-4">
          <div className="tilt-depth flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-teal-50 text-[#0F766E] flex items-center justify-center border border-teal-100 font-bold text-lg">💉</div>
              <div>
                <h4 className="text-lg font-extrabold text-[#064E3B]">Injections Status</h4>
                <p className="text-xs text-slate-500">Administered injections &amp; rates</p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#064E3B] text-white text-xs font-extrabold">Total: {totalInjCount} Injections</span>
          </div>

          <div className="tilt-depth space-y-2.5">
            {patient.injections.map((inj) => (
              <div key={inj.name} className="p-3.5 rounded-2xl bg-[#F6F8F7] border border-teal-900/10 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-slate-900">{inj.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{inj.doses} • {inj.time}</p>
                </div>
                <span className="text-sm font-extrabold text-[#0F766E] shrink-0">₹{inj.price}</span>
              </div>
            ))}
          </div>

          <div className="tilt-depth flex items-center justify-between pt-3 border-t border-teal-900/10 text-xs font-bold">
            <span className="text-slate-500">Injections Subtotal</span>
            <span className="text-base text-[#064E3B]">₹{totals.injTotal}</span>
          </div>
        </TiltCard>

        <TiltCard className="clinical-card rounded-3xl p-6 space-y-4">
          <div className="tilt-depth flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-teal-50 text-[#0F766E] flex items-center justify-center border border-teal-100 font-bold text-lg">🧴</div>
              <div>
                <h4 className="text-lg font-extrabold text-[#064E3B]">IV Bottles &amp; Drips</h4>
                <p className="text-xs text-slate-500">Active &amp; completed IV fluids</p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#0F766E] text-white text-xs font-extrabold">Total: {totalBottleCount} Bottles</span>
          </div>

          <div className="tilt-depth space-y-2.5">
            {patient.ivBottles.map((bot) => (
              <div key={bot.name} className="p-3.5 rounded-2xl bg-[#F6F8F7] border border-teal-900/10 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-slate-900">{bot.name}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs font-semibold text-slate-600">{bot.qty}</span>
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${bot.status.includes('Running') ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}>
                      {bot.status}
                    </span>
                  </div>
                </div>
                <span className="text-sm font-extrabold text-[#0F766E] shrink-0">₹{bot.price}</span>
              </div>
            ))}
          </div>

          <div className="tilt-depth flex items-center justify-between pt-3 border-t border-teal-900/10 text-xs font-bold">
            <span className="text-slate-500">IV Bottles Subtotal</span>
            <span className="text-base text-[#064E3B]">₹{totals.ivTotal}</span>
          </div>
        </TiltCard>
      </div>

      {/* Medicines + diet */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 clinical-card rounded-3xl p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-lg font-extrabold text-[#064E3B]">💊 Medicines &amp; Price</h4>
                <p className="text-xs text-slate-500">Prescribed medicines &amp; MRP</p>
              </div>
              <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-teal-50 text-[#0F766E]">{patient.medicines.length} Items</span>
            </div>

            <div className="space-y-2.5">
              {patient.medicines.map((med) => (
                <div key={med.name} className="p-3.5 rounded-2xl bg-[#F6F8F7] border border-teal-900/10 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-slate-900">{med.name}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{med.dose}</p>
                  </div>
                  <span className="text-sm font-extrabold text-[#064E3B] shrink-0">₹{med.price}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-gradient-to-r from-[#064E3B] to-[#0F766E] text-white flex items-center justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-emerald-200 font-semibold">Total Meds + Inj + IV Bill</p>
              <p className="text-xs text-emerald-100">Meds ₹{totals.medTotal} + Inj ₹{totals.injTotal} + IV ₹{totals.ivTotal}</p>
            </div>
            <p className="text-2xl font-extrabold">₹{totals.grandTotal}</p>
          </div>
        </div>

        <div className="lg:col-span-7 clinical-card rounded-3xl p-6 space-y-4">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-lg font-extrabold text-[#064E3B]">🥗 Food &amp; Diet Status</h4>
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold">Tailored Diet</span>
            </div>
            <p className="text-xs text-slate-600 mt-1">{patient.diet.reason}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-emerald-50/75 border border-emerald-200/80 space-y-2.5">
              <h5 className="text-sm font-extrabold text-emerald-900">✅ What to Eat (Recommended)</h5>
              <ul className="space-y-2 text-xs font-medium text-emerald-950">
                {patient.diet.eat.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-rose-50/75 border border-rose-200/80 space-y-2.5">
              <h5 className="text-sm font-extrabold text-rose-900">❌ What to Avoid (Restricted)</h5>
              <ul className="space-y-2 text-xs font-medium text-rose-950">
                {patient.diet.avoid.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-rose-600 font-bold mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Lab reports */}
      <div className="clinical-card rounded-3xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-lg font-extrabold text-[#064E3B]">🧪 Lab &amp; Blood Test Reports</h4>
            <p className="text-xs text-slate-500">Pathology results with clinical reference range</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-teal-50 text-[#0F766E] text-xs font-bold">Verified by Maa Shakti Lab</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {patient.labReports.map((lab) => (
            <div key={lab.test} className={`p-4 rounded-2xl border space-y-1.5 ${lab.status === 'alert' ? 'border-rose-200 bg-rose-50/40' : 'border-teal-900/10 bg-[#F6F8F7]'}`}>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-700">{lab.test}</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${lab.status === 'alert' ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-800'}`}>
                  {lab.status === 'alert' ? 'Attention' : 'Normal'}
                </span>
              </div>
              <p className={`text-base font-extrabold ${lab.status === 'alert' ? 'text-rose-700' : 'text-[#064E3B]'}`}>{lab.result}</p>
              <p className="text-[11px] text-slate-400">Ref: {lab.range}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
