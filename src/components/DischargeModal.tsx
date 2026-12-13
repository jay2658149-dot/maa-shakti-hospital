import { Patient, calculateTotals } from '../data/hospital';

interface Props {
  patient: Patient;
  onClose: () => void;
}

export default function DischargeModal({ patient, onClose }: Props) {
  const totals = calculateTotals(patient);
  const roomCharge = 1200;
  const finalPayable = totals.grandTotal + roomCharge;
  const date = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

  return (
    <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-4 bg-slate-950/55 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-teal-900/15 my-8 space-y-5 print-area">
        <div className="flex items-start justify-between border-b-2 border-[#064E3B] pb-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#0F766E]">Official Clinical Record</p>
            <h3 className="text-2xl font-extrabold text-[#064E3B]">Maa Shakti Hospital</h3>
            <p className="text-xs text-slate-500">24×7 Multi-Speciality &amp; Critical Care • Vadodara, Gujarat</p>
          </div>
          <div className="text-right">
            <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-extrabold border border-emerald-200">Discharge Summary &amp; Bill</span>
            <p className="text-xs text-slate-500 mt-1.5">Date: {date}</p>
          </div>
        </div>

        <div className="space-y-4 text-xs sm:text-sm">
          <div className="grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-[#F6F8F7] border border-teal-900/10">
            <div><span className="text-slate-400 block text-[11px]">Patient Name</span><strong>{patient.name}</strong> ({patient.ageGender})</div>
            <div><span className="text-slate-400 block text-[11px]">Ward &amp; Bed</span><strong>{patient.bed}</strong></div>
            <div className="col-span-2"><span className="text-slate-400 block text-[11px]">Final Diagnosis</span><strong>{patient.condition}</strong></div>
          </div>

          <div className="space-y-2">
            <p className="font-extrabold text-[#064E3B] uppercase text-xs tracking-wider">Itemized Treatment &amp; Pharmacy Bill</p>
            <div className="border border-slate-200 rounded-2xl overflow-hidden">
              <div className="flex justify-between px-4 py-2.5 bg-slate-50 font-bold text-slate-600 text-xs">
                <span>Description</span>
                <span>Amount (₹)</span>
              </div>
              <div className="divide-y divide-slate-100 text-xs">
                <div className="flex justify-between px-4 py-2.5"><span>Injections Administered ({patient.injections.length} types)</span><span className="font-bold">₹{totals.injTotal}</span></div>
                <div className="flex justify-between px-4 py-2.5"><span>IV Fluids &amp; Drip Bottles</span><span className="font-bold">₹{totals.ivTotal}</span></div>
                <div className="flex justify-between px-4 py-2.5"><span>Pharmacy Medicines</span><span className="font-bold">₹{totals.medTotal}</span></div>
                <div className="flex justify-between px-4 py-2.5"><span>Bed, Nursing &amp; Vital Monitoring Charges</span><span className="font-bold">₹{roomCharge}</span></div>
                <div className="flex justify-between px-4 py-3 bg-emerald-50 font-extrabold text-[#064E3B] text-sm">
                  <span>Grand Total Payable</span>
                  <span>₹{finalPayable}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-200">
              <strong className="text-emerald-900 block mb-1">✅ Home Diet Advice (Eat):</strong>
              <span className="text-emerald-800">{patient.diet.eat.join(', ')}</span>
            </div>
            <div className="p-3 rounded-2xl bg-rose-50/70 border border-rose-200">
              <strong className="text-rose-900 block mb-1">❌ Strictly Avoid:</strong>
              <span className="text-rose-800">{patient.diet.avoid.join(', ')}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-100 no-print">
          <button onClick={onClose} className="px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs">Close</button>
          <button onClick={() => window.print()} className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#0F766E] to-[#064E3B] text-white font-bold text-xs shadow-lg">
            🖨️ Print Discharge Card &amp; Bill
          </button>
        </div>
      </div>
    </div>
  );
}
