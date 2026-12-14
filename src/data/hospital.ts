export interface LabReport {
  test: string;
  result: string;
  range: string;
  status: 'normal' | 'alert';
}

export interface Injection {
  name: string;
  doses: string;
  time: string;
  price: number;
}

export interface IVBottle {
  name: string;
  qty: string;
  status: string;
  price: number;
}

export interface Medicine {
  name: string;
  dose: string;
  price: number;
}

export interface Patient {
  id: string;
  name: string;
  ageGender: string;
  bed: string;
  condition: string;
  healthStatus: string;
  vitals: Record<string, string>;
  nextDose: { injName: string; bottleName: string; secondsLeft: number };
  labReports: LabReport[];
  injections: Injection[];
  ivBottles: IVBottle[];
  medicines: Medicine[];
  diet: { reason: string; eat: string[]; avoid: string[] };
  doctorGst?: string, opdCost?: number, injectionCost?:number:
}

export const PATIENTS: Patient[] = [
  {
    id: 'p1',
    name: 'Aarav Mehta',
    ageGender: '28 Yrs • Male',
    bed: 'Bed #104 • General Ward',
    condition: 'Enteric Fever (Typhoid) & Acute Dehydration',
    healthStatus: 'Recovering Well',
    vitals: { temp: '99.1°F', bp: '118/76 mmHg', spo2: '98%', pulse: '82 bpm' },
    nextDose: { injName: 'Inj. Ceftriaxone 1g IV', bottleName: 'Ringer Lactate (RL 500ml)', secondsLeft: 4820 },
    labReports: [
      { test: 'Widal Test (Typhoid)', result: 'Positive (1:160)', range: 'Negative (<1:80)', status: 'alert' },
      { test: 'Hemoglobin (Hb)', result: '13.8 g/dL', range: '13.0 – 17.0 g/dL', status: 'normal' },
      { test: 'Platelet Count', result: '2,10,000 /µL', range: '1.5L – 4.5L /µL', status: 'normal' },
      { test: 'WBC Total Count', result: '11,400 /µL', range: '4,000 – 11,000 /µL', status: 'alert' },
    ],
    injections: [
      { name: 'Inj. Ceftriaxone 1g IV (Antibiotic)', doses: '2 Injections', time: 'Morning & Night', price: 380 },
      { name: 'Inj. Pantoprazole 40mg IV (Acidity Guard)', doses: '1 Injection', time: 'Before Breakfast', price: 140 },
      { name: 'Inj. Ondansetron 4mg IV (Anti-Nausea)', doses: '1 Injection', time: 'SOS Given', price: 95 },
    ],
    ivBottles: [
      { name: 'Normal Saline (NS 0.9% - 500ml)', qty: '2 Bottles', status: 'Completed', price: 240 },
      { name: 'Ringer Lactate (RL - 500ml)', qty: '1 Bottle', status: 'Running (65%)', price: 130 },
    ],
    medicines: [
      { name: 'Tab. Azithromycin 500mg', dose: '1-0-0 (After Lunch)', price: 160 },
      { name: 'Tab. Paracetamol 650mg', dose: 'SOS (For Fever > 100°F)', price: 45 },
      { name: 'Sachet ORS Electrolyte', dose: '3x Daily in 1L Water', price: 90 },
      { name: 'Cap. Pre & Probiotic', dose: '1-0-1 (Gut Recovery)', price: 180 },
    ],
    diet: {
      reason:
        'For enteric fever and dehydration, light, soft, and fluid-rich meals are essential for digestive recovery:',
      eat: [
        'Soft Moong Lentil Khichdi & Broken Wheat Porridge',
        'Fresh Coconut Water & Electrolyte ORS',
        'Steamed Apple, Ripe Banana & Pomegranate',
        'Plain Yogurt (Curd) & Light Buttermilk',
        'Boiled Lukewarm Water',
      ],
      avoid: [
        'Heavy Spices, Chili & Oily Curries',
        'Outside Street Food, Samosa & Fritters',
        'Chilled Water, Carbonated Drinks & Ice Cream',
        'Raw Uncooked Salads & Rich Sweets',
        'Strong Tea or Coffee on an Empty Stomach',
      ],
    },
  },
  {
    id: 'p2',
    name: 'Sunita Devi',
    ageGender: '42 Yrs • Female',
    bed: 'Bed #202 • Semi-Private Room',
    condition: 'Dengue Fever & Low Platelet Recovery',
    healthStatus: 'Under Observation',
    vitals: { temp: '98.8°F', bp: '112/74 mmHg', spo2: '99%', platelets: '1,15,000/µL' },
    nextDose: { injName: 'Inj. Paracetamol 1g IV', bottleName: 'Normal Saline (NS 500ml)', secondsLeft: 2740 },
    labReports: [
      { test: 'Dengue NS1 Antigen', result: 'Reactive (+)', range: 'Non-Reactive', status: 'alert' },
      { test: 'Platelet Count', result: '1,15,000 /µL', range: '1.5L – 4.5L /µL', status: 'alert' },
      { test: 'Hemoglobin (Hb)', result: '12.1 g/dL', range: '12.0 – 15.5 g/dL', status: 'normal' },
      { test: 'Random Blood Sugar', result: '98 mg/dL', range: '70 – 140 mg/dL', status: 'normal' },
    ],
    injections: [
      { name: 'Inj. Paracetamol 1g IV Infusion', doses: '2 Injections', time: 'Every 8 Hours', price: 420 },
      { name: 'Inj. Rabeprazole 20mg IV', doses: '1 Injection', time: 'Morning', price: 135 },
    ],
    ivBottles: [
      { name: 'Dextrose Normal Saline (DNS - 500ml)', qty: '2 Bottles', status: 'Completed', price: 260 },
      { name: 'Normal Saline (NS 0.9% - 500ml)', qty: '2 Bottles', status: '1 Done, 1 Running', price: 240 },
    ],
    medicines: [
      { name: 'Tab. Caripill (Papaya Leaf Extract)', dose: '1-1-1 (Platelet Boost)', price: 480 },
      { name: 'Tab. Dolo 650mg', dose: 'SOS for Body Ache', price: 40 },
      { name: 'Syrup Electrolyte + Zinc', dose: '2 Tsp Twice Daily', price: 145 },
    ],
    diet: {
      reason: 'For dengue fever and low platelets, immunity-boosting and high-hydration foods are strongly recommended:',
      eat: [
        'Fresh Papaya & Kiwi Fruit',
        'Fresh Pomegranate Juice',
        'Giloy Herbal Juice & Coconut Water',
        'Clear Lentil Soup & Soft Flatbread',
        'Steamed Vegetables & Light Rice Porridge',
      ],
      avoid: [
        'Deep-Fried Snacks, Chips & Salted Mixtures',
        'Heavy Non-Vegetarian & Spicy Gravies',
        'Caffeinated Tea, Coffee & Soda',
        'Oily Pickles & Refined Flour Bakery Items',
      ],
    },
  },
  {
    id: 'p3',
    name: 'Rohan Kulkarni',
    ageGender: '34 Yrs • Male',
    bed: 'Bed #305 • Deluxe Care',
    condition: 'Acute Gastritis, Acidity & Severe Weakness',
    healthStatus: 'Stable • Discharge Soon',
    vitals: { temp: '98.4°F', bp: '120/80 mmHg', spo2: '99%', sugar: '104 mg/dL' },
    nextDose: { injName: 'Oral Meds Only (No Inj Due)', bottleName: 'IV Drip Completed', secondsLeft: 0 },
    labReports: [
      { test: 'Fasting Blood Sugar', result: '104 mg/dL', range: '70 – 110 mg/dL', status: 'normal' },
      { test: 'Serum Electrolytes (Na/K)', result: 'Normal (139/4.2)', range: '135 – 145 mmol/L', status: 'normal' },
      { test: 'Hemoglobin (Hb)', result: '14.4 g/dL', range: '13.0 – 17.0 g/dL', status: 'normal' },
    ],
    injections: [
      { name: 'Inj. Pantoprazole 40mg IV', doses: '1 Injection', time: 'Stat Given', price: 140 },
      { name: 'Inj. Multivitamin MVI IV', doses: '1 Injection', time: 'Added in Drip', price: 190 },
    ],
    ivBottles: [
      { name: 'Ringer Lactate (RL - 500ml)', qty: '1 Bottle', status: 'Completed', price: 130 },
      { name: 'Dextrose 5% (D5 - 500ml)', qty: '1 Bottle', status: 'Completed', price: 125 },
    ],
    medicines: [
      { name: 'Cap. Pan-D', dose: '1-0-1 (Before Meals)', price: 210 },
      { name: 'Syp. Sucralfate + Oxetacaine', dose: '2 Tsp Before Food', price: 195 },
      { name: 'Tab. B-Complex Forte', dose: '0-1-0 (After Lunch)', price: 85 },
    ],
    diet: {
      reason: 'For acute gastritis and acidity, soothing, non-acidic, and easily digestible meals help calm the stomach lining:',
      eat: [
        'Oats & Broken Wheat Porridge',
        'Plain Steamed Rice & Mild Yellow Lentils',
        'Ripe Banana & Papaya',
        'Chilled Skimmed Milk (Small Sips)',
        'Steamed Bottle Gourd & Ridge Gourd',
      ],
      avoid: [
        'Tea or Coffee on an Empty Stomach',
        'Citrus Fruits (Lemon, Orange, Sweet Lime)',
        'Red Chili, Raw Garlic & Heavy Spices',
        'Bakery Biscuits, White Bread & Fried Foods',
      ],
    },
  },
];

export interface BedGroup {
  ward: string;
  beds: string[];
}

export const HOSPITAL_BEDS: BedGroup[] = [
  { ward: 'General Ward (Floor 1)', beds: ['Bed #101', 'Bed #102', 'Bed #103', 'Bed #104', 'Bed #105', 'Bed #106'] },
  { ward: 'Semi-Private Rooms (Floor 2)', beds: ['Bed #201', 'Bed #202', 'Bed #203', 'Bed #204'] },
  { ward: 'Deluxe & ICU Critical Care (Floor 3)', beds: ['Bed #301 (ICU)', 'Bed #302 (ICU)', 'Bed #305'] },
];

export interface OpdShift {
  id: string;
  title: string;
  time: string;
  startHour: number;
  endHour: number;
  details: string;
  wait: string;
}

export const OPD_SHIFTS: OpdShift[] = [
  {
    id: 'morning',
    title: 'Morning Shift',
    time: '9:00 AM – 1:00 PM',
    startHour: 9,
    endHour: 13,
    details: 'Morning Ward Rounds, IV Drip Setup & New Admissions',
    wait: '~10 mins',
  },
  {
    id: 'afternoon',
    title: 'Afternoon Shift',
    time: '2:00 PM – 5:00 PM',
    startHour: 14,
    endHour: 17,
    details: 'Follow-up Checkups, Diet Review & Lab Reports',
    wait: '~8 mins',
  },
  {
    id: 'evening',
    title: 'Evening Shift',
    time: '5:30 PM – 9:00 PM',
    startHour: 17.5,
    endHour: 21,
    details: 'Evening Rounds, Injection Schedule & Family Visiting',
    wait: '~12 mins',
  },
];

export interface PharmacyItem {
  name: string;
  category: 'Medicines' | 'Injections' | 'IV Bottles';
  desc: string;
  price: number;
  gst: number;
  stock: string;
}

export const PHARMACY_CATALOG: PharmacyItem[] = [
  { name: 'Inj. Ceftriaxone 1g IV', category: 'Injections', desc: 'Broad-spectrum IV antibiotic vial', price: 190, gst: 12, stock: 'In Stock' },
  { name: 'Inj. Pantoprazole 40mg IV', category: 'Injections', desc: 'IV gastric & acidity protection', price: 140, gst: 12, stock: 'In Stock' },
  { name: 'Inj. Ondansetron 4mg IV', category: 'Injections', desc: 'Fast nausea & vomiting relief', price: 95, gst: 12, stock: 'In Stock' },
  { name: 'Normal Saline (NS 0.9% 500ml)', category: 'IV Bottles', desc: 'Fluid & electrolyte hydration drip', price: 120, gst: 5, stock: 'In Stock' },
  { name: 'Ringer Lactate (RL 500ml)', category: 'IV Bottles', desc: 'Balanced electrolyte IV bottle', price: 130, gst: 5, stock: 'In Stock' },
  { name: 'Dextrose Normal Saline (DNS)', category: 'IV Bottles', desc: 'Energy + hydration IV fluid', price: 130, gst: 5, stock: 'In Stock' },
  { name: 'Tab. Azithromycin 500mg', category: 'Medicines', desc: 'Strip of 5 tablets • Infection care', price: 160, gst: 12, stock: 'In Stock' },
  { name: 'Tab. Caripill (Platelet Care)', category: 'Medicines', desc: 'Papaya leaf extract • Strip of 15', price: 480, gst: 12, stock: 'In Stock' },
  { name: 'Tab. Paracetamol 650mg', category: 'Medicines', desc: 'Fever & pain relief • Strip of 15', price: 45, gst: 5, stock: 'In Stock' },
];

export const CONDITION_PRESETS: Record<string, { label: string; medName: string; medPrice: number; eat: string; avoid: string }> = {
  Typhoid: {
    label: 'Enteric Fever (Typhoid) & Dehydration',
    medName: 'Tab. Azithromycin 500mg + ORS',
    medPrice: 280,
    eat: 'Soft Moong Lentil Khichdi, Coconut Water, Steamed Apple, ORS & Lukewarm Water',
    avoid: 'Oily & Spicy Food, Street Junk, Cold Drinks, Ice Cream & Heavy Fried Snacks',
  },
  Dengue: {
    label: 'Dengue Fever & Low Platelet Recovery',
    medName: 'Tab. Caripill (Papaya Leaf) + Electrolyte',
    medPrice: 520,
    eat: 'Fresh Papaya, Kiwi, Fresh Pomegranate Juice, Giloy Juice & Coconut Water',
    avoid: 'Fried Snacks, Spicy Gravy, Caffeinated Tea/Coffee & Refined Flour Bakery Items',
  },
  Gastritis: {
    label: 'Acute Gastritis, Acidity & Weakness',
    medName: 'Cap. Pan-D + Syp. Sucralfate',
    medPrice: 360,
    eat: 'Oats Porridge, Plain Steamed Rice, Ripe Banana, Chilled Milk & Steamed Bottle Gourd',
    avoid: 'Empty Stomach Tea/Coffee, Citrus Fruits, Heavy Spices & Fried Food',
  },
  Viral: {
    label: 'High Viral Fever & Throat Infection',
    medName: 'Tab. Paracetamol 650mg + Vitamin C',
    medPrice: 190,
    eat: 'Warm Vegetable Soup, Soft Rice Porridge, Turmeric Milk, Steamed Apple & Warm Water',
    avoid: 'Cold Water, Ice Cream, Sour Pickles, Oily Fritters & Cold Drinks',
  },
};

export interface Totals {
  injTotal: number;
  ivTotal: number;
  medTotal: number;
  grandTotal: number;
}

export function calculateTotals(patient: Patient): Totals {
  const injTotal = patient.injections.reduce((sum, i) => sum + (Number(i.price) || 0), 0);
  const ivTotal = patient.ivBottles.reduce((sum, b) => sum + (Number(b.price) || 0), 0);
  const medTotal = patient.medicines.reduce((sum, m) => sum + (Number(m.price) || 0), 0);
  return { injTotal, ivTotal, medTotal, grandTotal: injTotal + ivTotal + medTotal };
}

export function calculateGstPrice(basePrice: number, gstRate: number) {
  const base = Math.max(0, Number(basePrice) || 0);
  const gst = Math.max(0, Number(gstRate) || 0);
  const taxAmount = Number(((base * gst) / 100).toFixed(2));
  const finalPrice = Number((base + taxAmount).toFixed(2));
  return { base, gst, taxAmount, finalPrice };
}

export function formatRupee(amount: number): string {
  const num = Number(amount) || 0;
  return Number.isInteger(num) ? `₹${num}` : `₹${num.toFixed(2)}`;
}

export function formatSeconds(sec: number): string {
  if (!sec || sec <= 0) return 'Completed ✓';
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return `${String(h).padStart(2, '0')}h : ${String(m).padStart(2, '0')}m : ${String(s).padStart(2, '0')}s`;
}
export function(patient: Patient, gstRate: number) calculatePatientBill({export function calculatePatientBill(patient: Patient, gstRate: number) {
  const opd = Number(patient.opdCost) || 0;
  const injection = Number(patient.injectionCost) || 0;
  const medicine = Number(patient.medicinesCost) || 0;

  const subtotal = opd + injection + medicine;
  const gstAmount = (subtotal * gstRate) / 100;
  const grandTotal = subtotal + gstAmount;

  return {
    opd, injection, medicine, subtotal, gstAmount, grandTotal,
  };
})