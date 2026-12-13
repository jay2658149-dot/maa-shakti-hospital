import { useState } from 'react';
import { PharmacyItem, calculateGstPrice, formatRupee } from '../data/hospital';

interface Props {
  onClose: () => void;
  onAdd: (item: PharmacyItem) => void;
}

export default function AddMedicineModal({ onClose, onAdd }: Props) {
  const [form, setForm] = useState({ name: '', category: 'Medicines', gst: 12, basePrice: 200, desc: '' });

  const { base, gst, taxAmount, finalPrice } = calculateGstPrice(form.basePrice, form.gst);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim()) return;
    onAdd({
      name: form.name.trim(),
      category: form.category as PharmacyItem['category'],
      desc: form.desc.trim() || `${form.category} • GST ${form.gst}% Included`,
      price: form.basePrice,
      gst: form.gst,
      stock: 'In Stock',
    });
  }

  const inputCls = 'w-full px-3.5 py-2.5 rounded-2xl bg-white border border-teal-900/15 focus:outline-none focus:ring-2 focus:ring-[#0F766E]/30';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-md bg-[#F6F8F7] rounded-3xl p-6 sm:p-7 shadow-2xl border border-white/60 my-8">
        <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-200/70 hover:bg-slate-200 flex items-center justify-center text-slate-600 font-bold text-sm">
          ✕
        </button>

        <div className="mb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">Maa Shakti Pharmacy Inventory</span>
          <h3 className="text-xl font-extrabold text-[#064E3B] mt-0.5">Add New Medicine / Product</h3>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-sm">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Medicine / Product Name *</label>
            <input type="text" required placeholder="e.g. Tab. Augmentin 625 Duo" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Category *</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={inputCls}>
                <option value="Medicines">Medicines</option>
                <option value="Injections">Injections</option>
                <option value="IV Bottles">IV Bottles</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">GST Rate (%) *</label>
              <select value={form.gst} onChange={(e) => setForm({ ...form, gst: Number(e.target.value) })} className={inputCls}>
                <option value={0}>0% GST (Exempt)</option>
                <option value={5}>5% GST (Essential)</option>
                <option value={12}>12% GST (Standard)</option>
                <option value={18}>18% GST (Supplements)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Base Price (₹) *</label>
            <input type="number" step="0.01" min={0} required value={form.basePrice} onChange={(e) => setForm({ ...form, basePrice: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Pack Size / Usage Details</label>
            <input type="text" placeholder="e.g. Strip of 10 tablets • Antibiotic care" value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} className={inputCls} />
          </div>

          <div className="p-3.5 rounded-2xl bg-emerald-50/90 border border-emerald-200 flex items-center justify-between">
            <div className="text-xs space-y-0.5">
              <p className="text-slate-600">
                Base: <strong className="text-slate-900">{formatRupee(base)}</strong> + GST ({gst}%): <strong className="text-emerald-800">{formatRupee(taxAmount)}</strong>
              </p>
              <p className="text-[11px] text-emerald-700 font-semibold">Inclusive of all taxes</p>
            </div>
            <div className="text-right">
              <span className="text-[10px] uppercase tracking-wider font-bold text-emerald-700 block">Final MRP</span>
              <span className="text-lg font-extrabold text-[#064E3B]">{formatRupee(finalPrice)}</span>
            </div>
          </div>

          <button type="submit" className="w-full py-3 rounded-full bg-gradient-to-r from-[#0F766E] to-[#064E3B] text-white font-bold text-sm shadow-lg shadow-teal-900/20 hover:opacity-95 transition-all active:scale-95">
            Add Medicine to Pharmacy
          </button>
        </form>
      </div>
    </div>
  );
}
