import { useState } from 'react';
import { PHARMACY_CATALOG, PharmacyItem, calculateGstPrice, formatRupee } from '../data/hospital';

interface Props {
  catalog: PharmacyItem[];
  onAddMedicine: () => void;
}

const CATEGORIES = ['All', 'Injections', 'IV Bottles', 'Medicines'] as const;

export default function MedicinesView({ catalog, onAddMedicine }: Props) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const filtered = catalog.filter((m) => {
    const matchesCat = category === 'All' || m.category === category;
    const q = query.toLowerCase();
    const matchesQuery = m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <section className="view-section space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">24×7 In-House Pharmacy</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#064E3B] mt-1">Medicines, Injections &amp; IV Price List</h2>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <svg className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search medicine or injection..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-teal-900/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F766E]/30 transition-all"
            />
          </div>

          <button
            onClick={onAddMedicine}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#0F766E] to-[#064E3B] hover:shadow-lg hover:shadow-teal-900/20 text-white text-xs sm:text-sm font-bold transition-all active:scale-95 shrink-0"
          >
            + Add Medicine
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
              category === cat ? 'bg-[#064E3B] text-white shadow-md' : 'bg-white text-slate-600 border border-teal-900/10 hover:border-[#0F766E]/40'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((med) => {
          const { base, gst, finalPrice } = calculateGstPrice(med.price, med.gst ?? 12);
          return (
            <div key={med.name} className="clinical-card rounded-3xl p-5 flex flex-col justify-between gap-3.5 hover:-translate-y-1 transition-transform duration-200">
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="px-2.5 py-1 rounded-full bg-teal-50 text-[#0F766E] text-[11px] font-bold">{med.category}</span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold">GST {gst}%</span>
                </div>
                <span className="text-sm font-extrabold text-[#064E3B] bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200/70 inline-block">
                  {formatRupee(finalPrice)}
                </span>
              </div>
              <div>
                <h3 className="font-extrabold text-[#064E3B] text-base">{med.name}</h3>
                <p className="text-xs text-slate-500 mt-1">{med.desc}</p>
              </div>
              <div className="pt-2.5 border-t border-teal-900/10 flex items-center justify-between text-[11px]">
                <span className="text-slate-500">Base: <strong className="text-slate-700">{formatRupee(base)}</strong> + {gst}% GST</span>
                <span className="font-bold text-emerald-700">Incl. GST</span>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <p className="text-sm text-slate-500 col-span-full text-center py-8">No medicines match your search.</p>
        )}
      </div>
    </section>
  );
}
