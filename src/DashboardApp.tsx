import { useState } from 'react';
import { Bot, Activity, BedDouble, CalendarClock, Pill } from 'lucide-react';
import OverviewView from './views/OverviewView';
import PatientsView from './views/PatientsView';
import WardsView from './views/WardsView';
import OpdView from './views/OpdView';
import MedicinesView from './views/MedicinesView';
import WhatsAppModal from './components/WhatsAppModal';
import DischargeModal from './components/DischargeModal';
import FlipCardModal from './components/FlipCardModal';
import AddPatientModal from './components/AddPatientModal';
import AddMedicineModal from './components/AddMedicineModal';
import { PATIENTS, PHARMACY_CATALOG, Patient, PharmacyItem } from './data/hospital';

type TabId = 'overview' | 'patients' | 'wards' | 'opd' | 'medicines';

const TABS: { id: TabId; label: string; shortLabel: string; icon: typeof Bot }[] = [
  { id: 'overview', label: 'Overview', shortLabel: 'Overview', icon: Bot },
  { id: 'patients', label: 'Patient Status', shortLabel: 'Patients', icon: Activity },
  { id: 'wards', label: 'Ward & Beds', shortLabel: 'Beds', icon: BedDouble },
  { id: 'opd', label: 'OPD Timings', shortLabel: 'Timings', icon: CalendarClock },
  { id: 'medicines', label: 'Medicines & Prices', shortLabel: 'Meds', icon: Pill },
];

type ModalState =
  | { kind: 'none' }
  | { kind: 'whatsapp'; patientId: string }
  | { kind: 'discharge'; patientId: string }
  | { kind: 'flipcard'; patientId: string }
  | { kind: 'addPatient'; bed?: string }
  | { kind: 'addMedicine' };

export default function DashboardApp() {
  const [tab, setTab] = useState<TabId>('patients');
  const [patients, setPatients] = useState<Patient[]>(PATIENTS);
  const [selectedPatientId, setSelectedPatientId] = useState('p1');
  const [catalog, setCatalog] = useState<PharmacyItem[]>(PHARMACY_CATALOG);
  const [modal, setModal] = useState<ModalState>({ kind: 'none' });

  function handleAddPatient(newPatient: Patient) {
    setPatients((prev) => [newPatient, ...prev]);
    setSelectedPatientId(newPatient.id);
    setModal({ kind: 'none' });
  }

  function handleAddMedicine(item: PharmacyItem) {
    setCatalog((prev) => [item, ...prev]);
    setModal({ kind: 'none' });
  }

  const activePatient = 'patientId' in modal ? patients.find((p) => p.id === modal.patientId) : undefined;

  return (
    <div className="ambient-bg min-h-screen pb-24 md:pb-12">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#F6F8F7]/85 border-b border-teal-900/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-br from-[#0F766E] to-[#064E3B] text-white flex items-center justify-center shadow-lg shadow-teal-900/20 shrink-0">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </div>
            <div>
              <h1 className="text-sm sm:text-lg font-extrabold tracking-tight text-[#064E3B] leading-tight">Maa Shakti Hospital</h1>
              <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-medium text-slate-500">
                <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-500 pulse-ring" />
                <span className="text-emerald-800 font-semibold">Live Ward • 24×7 Care</span>
                <span className="hidden md:inline text-slate-300">|</span>
                <span className="hidden md:inline">Vadodara, Gujarat</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <a
              href="tel:+912652400108"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#E11D48]/10 hover:bg-[#E11D48] text-[#E11D48] hover:text-white border border-[#E11D48]/25 text-xs font-semibold transition-all duration-200 active:scale-95"
            >
              <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
              Emergency
            </a>
            <button
              onClick={() => setModal({ kind: 'addPatient' })}
              className="inline-flex items-center gap-1 px-3 sm:px-4 py-2 rounded-full bg-gradient-to-r from-[#0F766E] to-[#064E3B] hover:shadow-lg hover:shadow-teal-900/25 text-white text-xs font-semibold transition-all duration-200 active:scale-95 shrink-0"
            >
              + Patient
            </button>
          </div>
        </div>
      </header>

      {/* Desktop pill navigation */}
      <div className="hidden md:flex justify-center sticky top-20 z-30 mt-5 px-4 pointer-events-none">
        <nav className="pointer-events-auto inline-flex items-center gap-1 p-1.5 rounded-full bg-white/90 backdrop-blur-xl border border-teal-900/10 shadow-xl shadow-teal-950/5">
          {TABS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                tab === id ? 'bg-[#064E3B] text-white shadow-md' : 'text-slate-600 hover:text-[#064E3B] hover:bg-teal-50/70'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
        {tab === 'overview' && <OverviewView patients={patients} onGoTo={setTab} />}
        {tab === 'patients' && (
          <PatientsView
            patients={patients}
            selectedPatientId={selectedPatientId}
            onSelectPatient={setSelectedPatientId}
            onAddPatient={() => setModal({ kind: 'addPatient' })}
            onWhatsApp={(id) => setModal({ kind: 'whatsapp', patientId: id })}
            onDischarge={(id) => setModal({ kind: 'discharge', patientId: id })}
            onFlipCard={(id) => setModal({ kind: 'flipcard', patientId: id })}
          />
        )}
        {tab === 'wards' && (
          <WardsView
            patients={patients}
            onAdmitToBed={(bed) => setModal({ kind: 'addPatient', bed })}
            onOpenPatient={(id) => {
              setSelectedPatientId(id);
              setTab('patients');
            }}
          />
        )}
        {tab === 'opd' && <OpdView />}
        {tab === 'medicines' && <MedicinesView catalog={catalog} onAddMedicine={() => setModal({ kind: 'addMedicine' })} />}
      </main>

      {/* Mobile bottom dock */}
      <nav className="md:hidden fixed bottom-3 left-3 right-3 z-40 rounded-full bg-white/95 backdrop-blur-xl border border-teal-900/15 shadow-2xl shadow-teal-950/15 p-1 flex items-center justify-around">
        {TABS.map(({ id, shortLabel }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`flex-1 py-2.5 rounded-full text-[11px] font-bold transition-all ${
              tab === id ? 'bg-[#064E3B] text-white shadow-sm' : 'text-slate-600'
            }`}
          >
            {shortLabel}
          </button>
        ))}
      </nav>

      {/* Modals */}
      {modal.kind === 'whatsapp' && activePatient && <WhatsAppModal patient={activePatient} onClose={() => setModal({ kind: 'none' })} />}
      {modal.kind === 'discharge' && activePatient && <DischargeModal patient={activePatient} onClose={() => setModal({ kind: 'none' })} />}
      {modal.kind === 'flipcard' && activePatient && <FlipCardModal patient={activePatient} onClose={() => setModal({ kind: 'none' })} />}
      {modal.kind === 'addPatient' && (
        <AddPatientModal
          onClose={() => setModal({ kind: 'none' })}
          onAdd={handleAddPatient}
        />
      )}
      {modal.kind === 'addMedicine' && (
        <AddMedicineModal onClose={() => setModal({ kind: 'none' })} onAdd={handleAddMedicine} />
      )}
    </div>
  );
}
