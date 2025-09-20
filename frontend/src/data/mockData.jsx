// src/data/mockData.js

// 🔹 Disease master list (ICD-11 + NAMASTE mapping)
export const mockDiseaseData = [
  { id: 1, term: "Fever", lang: "en", icd11Code: "MG20", namasteCode: "AY.0101", namasteTerm: "Jwara" },
  { id: 2, term: "बुखार", lang: "hi", icd11Code: "MG20", namasteCode: "AY.0101", namasteTerm: "Jwara" },
  { id: 3, term: "Migraine", lang: "en", icd11Code: "8A80", namasteCode: "AY.1234", namasteTerm: "Ardhavabhedaka" },
  { id: 4, term: "Common Cold", lang: "en", icd11Code: "CA00", namasteCode: "AY.0205", namasteTerm: "Pratishyaya" },
  { id: 5, term: "Dengue Fever", lang: "en", icd11Code: "1D01", namasteCode: "AY.0115", namasteTerm: "Dandaka Jwara" },
  { id: 6, term: "Hypertension", lang: "en", icd11Code: "BA00", namasteCode: "AY.0450", namasteTerm: "Raktagata Vata" },
  { id: 7, term: "Diabetes", lang: "en", icd11Code: "5A11", namasteCode: "AY.0321", namasteTerm: "Madhumeha" },
  { id: 8, term: "Asthma", lang: "en", icd11Code: "CA23", namasteCode: "AY.0275", namasteTerm: "Tamak Shwasa" },
  { id: 9, term: "Anemia", lang: "en", icd11Code: "3A00", namasteCode: "AY.0501", namasteTerm: "Pandu" },
];

// 🔹 Analytics data (for admin dashboard)
export const mockAnalyticsData = [
  { name: "Common Cold", cases: 4000 },
  { name: "Fever", cases: 3000 },
  { name: "Dengue Fever", cases: 2000 },
  { name: "Hypertension", cases: 2780 },
  { name: "Migraine", cases: 1890 },
  { name: "Diabetes", cases: 1500 },
  { name: "Asthma", cases: 1200 },
  { name: "Anemia", cases: 900 },
];

// 🔹 Region-wise per-disease data (include lat/lng for markers & heatmap)
/**
 * NOTE: keys are disease names used in dropdown.
 * Each entry = { name, lat, lng, cases }
 */
export const mockRegionDiseaseData = {
  "Dengue Fever": [
    { name: "Tamil Nadu (Chennai)", lat: 13.0827, lng: 80.2707, cases: 3200 },
    { name: "Delhi", lat: 28.7041, lng: 77.1025, cases: 800 },
    { name: "Maharashtra (Mumbai)", lat: 19.07598, lng: 72.87766, cases: 2100 },
    { name: "Karnataka (Bengaluru)", lat: 12.9716, lng: 77.5946, cases: 900 },
    { name: "Telangana (Hyderabad)", lat: 17.3850, lng: 78.4867, cases: 650 },
  ],
  Fever: [
    { name: "Delhi", lat: 28.7041, lng: 77.1025, cases: 2800 },
    { name: "Maharashtra (Mumbai)", lat: 19.07598, lng: 72.87766, cases: 1500 },
    { name: "Uttar Pradesh (Lucknow)", lat: 26.8467, lng: 80.9462, cases: 1200 },
    { name: "Tamil Nadu (Chennai)", lat: 13.0827, lng: 80.2707, cases: 900 },
  ],
  "Common Cold": [
    { name: "Karnataka (Bengaluru)", lat: 12.9716, lng: 77.5946, cases: 1200 },
    { name: "Maharashtra (Mumbai)", lat: 19.07598, lng: 72.87766, cases: 1000 },
    { name: "West Bengal (Kolkata)", lat: 22.5726, lng: 88.3639, cases: 900 },
    { name: "Delhi", lat: 28.7041, lng: 77.1025, cases: 800 },
  ],
};

// 🔹 Patients (self-signup)
export const mockPatients = [
  { id: 1, username: "ravi123", name: "Ravi Kumar", age: 30, gender: "Male", contact: "ravi@example.com", healthId: "ABDM1001" },
  { id: 2, username: "anita45", name: "Anita Sharma", age: 45, gender: "Female", contact: "anita@example.com", healthId: "" },
];

// 🔹 Doctors (added by admin)
export const mockDoctors = [
  { id: 1, username: "drmeera", name: "Dr. Meera", speciality: "Ayurveda" },
  { id: 2, username: "drarjun", name: "Dr. Arjun", speciality: "General Medicine" },
];

// 🔹 Diagnosis history (doctor → patient)
export const mockHistory = [
  {
    id: 1,
    patientId: 1,
    date: "2025-09-15",
    doctor: "Dr. Meera",
    codes: [{ icd11: "MG20", namaste: "AY.0101", term: "Fever / Jwara" }],
  },
  {
    id: 2,
    patientId: 2,
    date: "2025-09-18",
    doctor: "Dr. Arjun",
    codes: [{ icd11: "8A80", namaste: "AY.1234", term: "Migraine / Ardhavabhedaka" }],
  },
];

