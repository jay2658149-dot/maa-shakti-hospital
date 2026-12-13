import { Patient, HOSPITAL_BEDS } from '../data/hospital';

interface Props {
  patients: Patient[];
  onAdmitToBed: (bedLabel: string) => void;
  onOpenPatient: (id: string) => void;
}

export default function WardsView({ patients, onAdmitToBed, onOpenPatient }: Props) {
  const totalBeds = HOSPITAL_BEDS.reduce((sum, g) => sum + g.beds.length, 0);
  const occupied = HOSPITAL_BEDS.reduce(
    (sum, g) => sum + g.beds.filter((bed) => patients.some((p) => p.bed.toLowerCase().includes(bed.toLowerCase()))).length,
    0
  );

  return (
    <section className="view-section space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">Maa Shakti Hospital • Real-Time Occupancy</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#064E3B] mt-1">Live Ward &amp; Bed Map</h2>
          <p className="text-sm text-slate-500 mt-1">Tap an occupied bed to view patient health &amp; diet, or tap an empty bed to admit a patient.</p>
        </div>

        <div className="flex items-center gap-3 text-xs font-bold">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Available
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-teal-900 text-white">
            <span className="w-2.5 h-2.5 rounded-full bg-teal-300" /> Occupied
          </span>
        </div>
      </div>

      <div className="space-y-6">
        {HOSPITAL_BEDS.map((group) => (
          <div key={group.ward} className="clinical-card rounded-3xl p-6 space-y-4">
            <h3 className="text-lg font-extrabold text-[#064E3B]">{group.ward}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {group.beds.map((bedLabel) => {
                const occupant = patients.find((p) => p.bed.toLowerCase().includes(bedLabel.toLowerCase()));
                if (occupant) {
                  return (
                    <div
                      key={bedLabel}
                      onClick={() => onOpenPatient(occupant.id)}
                      className="p-4 rounded-2xl bg-gradient-to-br from-[#064E3B] to-[#0F766E] text-white cursor-pointer shadow-md hover:-translate-y-1 transition-all space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-200">{bedLabel}</span>
                        <span className="px-2 py-0.5 rounded-full bg-white/15 text-[10px] font-bold">Occupied</span>
                      </div>
                      <p className="text-base font-extrabold">{occupant.name}</p>
                      <p className="text-xs text-emerald-100 line-clamp-1">{occupant.condition}</p>
                    </div>
                  );
                }
                return (
                  <div
                    key={bedLabel}
                    onClick={() => onAdmitToBed(bedLabel)}
                    className="p-4 rounded-2xl bg-white border border-dashed border-emerald-400/70 hover:border-[#0F766E] hover:bg-emerald-50/40 cursor-pointer transition-all space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700">{bedLabel}</span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">Available</span>
                    </div>
                    <p className="text-sm font-bold text-emerald-800">+ Admit Patient</p>
                    <p className="text-xs text-slate-400">Sanitized &amp; Ready</p>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-slate-400 text-center">
        {totalBeds - occupied} of {totalBeds} beds free across the hospital.
      </p>
    </section>
  );
}
