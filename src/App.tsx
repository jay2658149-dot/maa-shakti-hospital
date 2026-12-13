import { useState } from 'react';
import { Bot, CalendarClock, Stethoscope, Pill } from 'lucide-react';
import ReceptionistChat from './components/ReceptionistChat';
import { HOSPITAL_PROMPT } from './lib/hospitalData';

type TabId = 'chat' | 'doctors' | 'timings' | 'fees' | 'medicines';

const TABS: { id: TabId; label: string; icon: typeof Bot }[] = [
  { id: 'chat', label: 'AI Receptionist', icon: Bot },
  { id: 'doctors', label: 'Doctors', icon: Stethoscope },
  { id: 'timings', label: 'OPD Timings', icon: CalendarClock },
  { id: 'medicines', label: 'Medicines', icon: Pill },
];

function extractSection(title: string, prompt: string): string {
  const start = prompt.indexOf(title);
  if (start === -1) return '';
  const rest = prompt.slice(start + title.length);
  const end = rest.indexOf('\n\n');
  return (end === -1 ? rest : rest.slice(0, end)).trim();
}

function DoctorsTab() {
  const rows = extractSection('Doctors on staff:', HOSPITAL_PROMPT)
    .split('\n')
    .filter(Boolean);
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {rows.map((line) => {
        const m = line.match(/^\d+\.\s*(.+?) — (.+?)\. Speciality: (.+?)\. OPD: (.+?)\. Fee: (.+)$/);
        if (!m) return null;
        const [, name, qual, spec, opd, fee] = m;
        return (
          <div key={name} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-bold text-slate-900">{name}</h3>
                <p className="text-sm text-slate-500">{qual}</p>
              </div>
              <span className="rounded-full bg-teal-50 px-3 py-1 text-sm font-semibold text-teal-700">
                {fee}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-600">{spec}</p>
            <p className="mt-1 text-sm text-slate-500">OPD: {opd}</p>
          </div>
        );
      })}
    </div>
  );
}

function TimingsTab() {
  const rows = extractSection('OPD timings:', HOSPITAL_PROMPT).split('\n').filter(Boolean);
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {rows.map((line) => {
        const [label, value] = line.split(/:\s(.+)/);
        return (
          <div
            key={label}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm"
          >
            <span className="font-semibold text-slate-800">{label}</span>
            <span className="text-slate-600">{value}</span>
          </div>
        );
      })}
    </div>
  );
}

function MedicinesTab() {
  const rows = extractSection('Medicines & pharmacy', HOSPITAL_PROMPT)
    .split('\n')
    .filter((l) => l.startsWith('- '))
    .map((l) => l.slice(2));
  return (
    <div className="mx-auto max-w-3xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-slate-500">
          <tr>
            <th className="px-5 py-3 font-semibold">Medicine</th>
            <th className="px-5 py-3 font-semibold">Price</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((line) => {
            const [name, price] = line.split(' — ');
            return (
              <tr key={name} className="hover:bg-slate-50">
                <td className="px-5 py-3 text-slate-800">{name}</td>
                <td className="px-5 py-3 text-slate-600">{price}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState<TabId>('chat');

  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-5 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 font-extrabold text-white">
              M
            </span>
            <div>
              <h1 className="text-lg font-extrabold leading-tight text-slate-900">
                Maa Shakti Hospital
              </h1>
              <p className="text-xs text-slate-500">Dr. Divyang Chavda · OPD Portal</p>
            </div>
          </div>
          <nav className="flex gap-1 overflow-x-auto">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`flex shrink-0 items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
                  tab === id
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        {tab === 'chat' && <ReceptionistChat />}
        {tab === 'doctors' && <DoctorsTab />}
        {tab === 'timings' && <TimingsTab />}
        {tab === 'medicines' && <MedicinesTab />}
      </main>
    </div>
  );
}
