import { Patient, HOSPITAL_BEDS, PHARMACY_CATALOG } from '../data/hospital';
import TiltCard from '../components/TiltCard';
import DnaHeroCanvas from '../components/DnaHeroCanvas';

interface Props {
  patients: Patient[];
  onGoTo: (tab: 'patients' | 'wards' | 'medicines') => void;
}

export default function OverviewView({ patients, onGoTo }: Props) {
  const totalInj = patients.reduce((sum, p) => sum + p.injections.reduce((acc, i) => acc + (parseInt(i.doses) || 1), 0), 0);
  const totalBottles = patients.reduce((sum, p) => sum + p.ivBottles.reduce((acc, b) => acc + (parseInt(b.qty) || 1), 0), 0);
  const totalBeds = HOSPITAL_BEDS.reduce((sum, g) => sum + g.beds.length, 0);
  const occupied = HOSPITAL_BEDS.reduce(
    (sum, g) => sum + g.beds.filter((bed) => patients.some((p) => p.bed.toLowerCase().includes(bed.toLowerCase()))).length,
    0
  );
  const freeBeds = Math.max(0, totalBeds - occupied);

  return (
    <section className="view-section space-y-6">
      {/* Interactive 3D Hero Card */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#064E3B] via-[#0B5D4B] to-[#0F766E] text-white shadow-2xl shadow-teal-950/20 border border-teal-400/20">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center min-h-[340px] sm:min-h-[380px]">
          <div className="lg:col-span-7 p-6 sm:p-10 z-10 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-xs font-semibold tracking-wide text-emerald-100">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-300" />
              MAA SHAKTI HOSPITAL • LIVE PATIENT CARE
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12]">
              Complete Patient Status,
              <br />
              <span className="text-emerald-200">Transparent &amp; Real-Time.</span>
            </h2>

            <p className="text-sm sm:text-base text-emerald-50/85 max-w-xl leading-relaxed">
              Track live patient health vitals, administered injections, IV drips/bottles, prescribed medicines with ₹ prices, and condition-based diet plans at Maa Shakti Hospital.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onGoTo('patients')}
                className="px-6 py-3 rounded-full bg-white text-[#064E3B] hover:bg-emerald-50 font-bold text-sm shadow-lg shadow-black/15 transition-all duration-200 active:scale-95"
              >
                View Patient Status →
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <DnaHeroCanvas />
          </div>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <TiltCard onClick={() => onGoTo('patients')} className="clinical-card rounded-3xl p-6 cursor-pointer group">
          <div className="tilt-depth space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-2xl bg-teal-50 text-[#0F766E] flex items-center justify-center border border-teal-100">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">Live Monitoring</span>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-[#064E3B]">{patients.length}</p>
              <p className="text-sm font-semibold text-slate-700 mt-0.5">Active Patients</p>
              <p className="text-xs text-slate-500 mt-1">Vitals, Injections &amp; IV Bottles</p>
            </div>
          </div>
        </TiltCard>

        <TiltCard onClick={() => onGoTo('patients')} className="clinical-card rounded-3xl p-6 cursor-pointer group">
          <div className="tilt-depth space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-2xl bg-teal-50 text-[#0F766E] flex items-center justify-center border border-teal-100">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m18 2 4 4" /><path d="m17 7 3-3" /><path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5" /><path d="m9 11 4 4" /><path d="m5 19-3 3" /><path d="m14 4 6 6" /></svg>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-teal-50 text-[#0F766E]">IV &amp; Drips</span>
            </div>
            <div>
              <p className="text-xl font-extrabold text-[#064E3B]">{totalInj} Inj • {totalBottles} Bottles</p>
              <p className="text-sm font-semibold text-slate-700 mt-0.5">Treatment Log</p>
              <p className="text-xs text-slate-500 mt-1">NS, RL, DNS &amp; IV Antibiotics</p>
            </div>
          </div>
        </TiltCard>

        <TiltCard onClick={() => onGoTo('wards')} className="clinical-card rounded-3xl p-6 cursor-pointer group">
          <div className="tilt-depth space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-2xl bg-teal-50 text-[#0F766E] flex items-center justify-center border border-teal-100">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 4v16" /><path d="M2 8h18a2 2 0 0 1 2 2v10" /><path d="M2 17h20" /><path d="M6 8v9" /></svg>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">Live Map</span>
            </div>
            <div>
              <p className="text-xl font-extrabold text-[#064E3B]">{freeBeds} Beds Free</p>
              <p className="text-sm font-semibold text-slate-700 mt-0.5">Ward &amp; ICU Beds</p>
              <p className="text-xs text-slate-500 mt-1">General, Semi-Private &amp; ICU</p>
            </div>
          </div>
        </TiltCard>

        <TiltCard onClick={() => onGoTo('medicines')} className="clinical-card rounded-3xl p-6 cursor-pointer group">
          <div className="tilt-depth space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-2xl bg-teal-50 text-[#0F766E] flex items-center justify-center border border-teal-100">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" /><path d="m8.5 8.5 7 7" /></svg>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">₹ Rate List</span>
            </div>
            <div>
              <p className="text-xl font-extrabold text-[#064E3B]">In-House Pharmacy</p>
              <p className="text-sm font-semibold text-slate-700 mt-0.5">{PHARMACY_CATALOG.length} Catalog Items</p>
              <p className="text-xs text-slate-500 mt-1">MRP, GST &amp; Nutrition Guide</p>
            </div>
          </div>
        </TiltCard>
      </div>
    </section>
  );
}
