// src/services/api.js
// src/services/api.js
import {
  mockDiseaseData,
  mockAnalyticsData,
  mockPatients,
  mockDoctors,
  mockHistory,
  mockRegionDiseaseData,  // ✅ FIX: add this line
} from "../data/mockData.jsx";


// 🔍 Search ICD-11 + AYUSH terms
export async function searchCodes(query) {
  if (!query) return [];
  const q = query.toLowerCase();
  return mockDiseaseData
    .filter(
      (d) =>
        (d.term && d.term.toLowerCase().includes(q)) ||
        (d.namasteTerm && d.namasteTerm.toLowerCase().includes(q))
    )
    .slice(0, 10);
}

// 📊 Analytics
export async function getAnalytics() {
  return mockAnalyticsData;
}

// 👨‍👩‍👧 Patients
export async function getPatients() {
  return mockPatients;
}

// 👩‍⚕️ Doctors
export async function getDoctors() {
  return mockDoctors;
}

// 🩺 Patient History
export async function getPatientHistory(patientId) {
  return mockHistory.filter((h) => h.patientId === Number(patientId));
}

// Save new diagnosis (doctor → patient)
export async function saveDiagnosis(patientId, doctorName, codes) {
  const newRecord = {
    id: Date.now(),
    patientId: Number(patientId),
    date: new Date().toISOString().split("T")[0],
    doctor: doctorName,
    codes,
  };
  mockHistory.push(newRecord); // update in-memory history
  return newRecord;
}

// ── Heatmap helpers ──
export async function getDiseaseList() {
  const list = Object.keys(mockRegionDiseaseData || {});
  return ["All", ...list];
}

// Get region data for selected disease
export async function getRegionData(disease) {
  if (!disease || disease === "All") {
    // Aggregate all diseases
    const agg = {};
    Object.values(mockRegionDiseaseData).forEach((arr) => {
      arr.forEach((r) => {
        const key = r.name;
        if (!agg[key]) agg[key] = { name: r.name, lat: r.lat, lng: r.lng, cases: 0 };
        agg[key].cases += r.cases || 0;
      });
    });
    return Object.values(agg);
  }

  return mockRegionDiseaseData[disease] || [];
}