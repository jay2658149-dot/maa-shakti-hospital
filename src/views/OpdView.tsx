import { useEffect, useState } from 'react';
import { OPD_SHIFTS } from '../data/hospital';
import TiltCard from '../components/TiltCard';

export default function OpdView() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(interval);
  }, []);

  const currentHour = now.getHours() + now.getMinutes() / 60;

  return (
    <section className="view-section space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">Maa Shakti Hospital Schedule</span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#064E3B] mt-1">Hospital &amp; Visiting Timings</h2>
        <p className="text-sm text-slate-500 mt-1">Automatically highlights the active consultation and ward visiting shift.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {OPD_SHIFTS.map((shift) => {
          const isActive = currentHour >= shift.startHour && currentHour <= shift.endHour;
          return (
            <TiltCard
              key={shift.id}
              className={`rounded-3xl p-6 transition-all ${isActive ? 'bg-gradient-to-br from-[#064E3B] to-[#0F766E] text-white shadow-xl shadow-teal-950/20' : 'clinical-card text-slate-800'}`}
            >
              <div className="tilt-depth space-y-4">
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold uppercase tracking-wider ${isActive ? 'text-emerald-200' : 'text-[#0F766E]'}`}>
                    {isActive ? '● Active Shift' : 'Daily Schedule'}
                  </span>
                  <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${isActive ? 'bg-white/15 text-white' : 'bg-teal-50 text-[#0F766E]'}`}>
                    Wait {shift.wait}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-extrabold">{shift.title}</h3>
                  <p className={`text-lg font-bold mt-1 ${isActive ? 'text-emerald-100' : 'text-slate-700'}`}>{shift.time}</p>
                </div>

                <p className={`text-xs leading-relaxed ${isActive ? 'text-emerald-50/85' : 'text-slate-500'}`}>{shift.details}</p>
              </div>
            </TiltCard>
          );
        })}
      </div>

      <div className="clinical-card rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-l-4 border-l-[#E11D48]">
        <div>
          <h3 className="font-bold text-slate-900 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E11D48] animate-pulse" />
            24×7 Emergency, IV Drip &amp; ICU Care
          </h3>
          <p className="text-sm text-slate-600 mt-1">Emergency ward, injection room, ambulance support, and critical care remain open round-the-clock including Sundays.</p>
        </div>
        <a
          href="tel:+912652400108"
          className="px-5 py-2.5 rounded-full bg-[#E11D48] text-white text-sm font-semibold hover:bg-rose-700 transition-colors shrink-0"
        >
          Emergency Desk
        </a>
      </div>
    </section>
  );
}
