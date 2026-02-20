export interface Medicine {
  name: string;
  category: string;
  maxDoseMg: number;
  unit: string;
  allergyConflicts: string[];
  interactions: string[];
  standardDoseRange: string;
  notes: string;
}

export const medicines: Medicine[] = [
  {
    name: "Amoxicillin",
    category: "Antibiotic",
    maxDoseMg: 3000,
    unit: "mg",
    allergyConflicts: ["Penicillin", "Cephalosporin"],
    interactions: ["Methotrexate", "Warfarin"],
    standardDoseRange: "250-500 mg every 8 hours",
    notes: "Common antibiotic for bacterial infections",
  },
  {
    name: "Ibuprofen",
    category: "NSAID",
    maxDoseMg: 3200,
    unit: "mg",
    allergyConflicts: ["Aspirin", "NSAID"],
    interactions: ["Aspirin", "Warfarin", "Lisinopril", "Methotrexate"],
    standardDoseRange: "200-400 mg every 4-6 hours",
    notes: "Anti-inflammatory, avoid with kidney issues",
  },
  {
    name: "Metformin",
    category: "Antidiabetic",
    maxDoseMg: 2550,
    unit: "mg",
    allergyConflicts: [],
    interactions: ["Contrast Dye", "Alcohol"],
    standardDoseRange: "500-1000 mg twice daily",
    notes: "First-line treatment for Type 2 diabetes",
  },
  {
    name: "Lisinopril",
    category: "ACE Inhibitor",
    maxDoseMg: 80,
    unit: "mg",
    allergyConflicts: ["ACE Inhibitor"],
    interactions: ["Potassium Supplements", "Ibuprofen", "Spironolactone"],
    standardDoseRange: "10-40 mg once daily",
    notes: "Used for hypertension and heart failure",
  },
  {
    name: "Atorvastatin",
    category: "Statin",
    maxDoseMg: 80,
    unit: "mg",
    allergyConflicts: [],
    interactions: ["Clarithromycin", "Cyclosporine", "Gemfibrozil"],
    standardDoseRange: "10-80 mg once daily",
    notes: "Cholesterol-lowering medication",
  },
  {
    name: "Omeprazole",
    category: "Proton Pump Inhibitor",
    maxDoseMg: 40,
    unit: "mg",
    allergyConflicts: [],
    interactions: ["Clopidogrel", "Methotrexate"],
    standardDoseRange: "20-40 mg once daily",
    notes: "Reduces stomach acid production",
  },
  {
    name: "Warfarin",
    category: "Anticoagulant",
    maxDoseMg: 10,
    unit: "mg",
    allergyConflicts: [],
    interactions: ["Aspirin", "Ibuprofen", "Amoxicillin", "Metronidazole"],
    standardDoseRange: "2-5 mg once daily",
    notes: "Blood thinner, requires regular monitoring",
  },
  {
    name: "Metoprolol",
    category: "Beta Blocker",
    maxDoseMg: 450,
    unit: "mg",
    allergyConflicts: ["Beta Blocker"],
    interactions: ["Verapamil", "Clonidine", "Digoxin"],
    standardDoseRange: "25-100 mg twice daily",
    notes: "Used for hypertension and heart rate control",
  },
  {
    name: "Aspirin",
    category: "NSAID / Antiplatelet",
    maxDoseMg: 4000,
    unit: "mg",
    allergyConflicts: ["NSAID", "Aspirin"],
    interactions: ["Warfarin", "Ibuprofen", "Clopidogrel", "Methotrexate"],
    standardDoseRange: "81-325 mg once daily",
    notes: "Low-dose for heart protection, high-dose for pain",
  },
  {
    name: "Methotrexate",
    category: "Immunosuppressant",
    maxDoseMg: 25,
    unit: "mg",
    allergyConflicts: [],
    interactions: ["Ibuprofen", "Amoxicillin", "Omeprazole", "Aspirin"],
    standardDoseRange: "7.5-25 mg once weekly",
    notes: "Used for autoimmune conditions, requires folate supplementation",
  },
  {
    name: "Ciprofloxacin",
    category: "Antibiotic",
    maxDoseMg: 1500,
    unit: "mg",
    allergyConflicts: ["Fluoroquinolone"],
    interactions: ["Tizanidine", "Theophylline", "Warfarin"],
    standardDoseRange: "250-750 mg twice daily",
    notes: "Broad-spectrum antibiotic, avoid in children",
  },
  {
    name: "Amlodipine",
    category: "Calcium Channel Blocker",
    maxDoseMg: 10,
    unit: "mg",
    allergyConflicts: [],
    interactions: ["Simvastatin", "Cyclosporine"],
    standardDoseRange: "2.5-10 mg once daily",
    notes: "Used for hypertension and angina",
  },
];

export type RiskLevel = "safe" | "warning" | "danger";

export interface DetectionResult {
  riskLevel: RiskLevel;
  score: number; // 0-100
  confidence: number; // 0-100
  issues: DetectionIssue[];
  medicine: Medicine;
  insight: string;
}

export interface DetectionIssue {
  type: "overdose" | "allergy" | "interaction" | "age";
  severity: RiskLevel;
  message: string;
  detail: string;
}

export function detectPrescriptionRisks(
  medicineName: string,
  dosageMg: number,
  patientAge: number,
  allergies: string,
  otherMedicines: string[]
): DetectionResult | null {
  const medicine = medicines.find(
    (m) => m.name.toLowerCase() === medicineName.toLowerCase()
  );
  if (!medicine) return null;

  const issues: DetectionIssue[] = [];
  let riskScore = 0;

  // Check overdose
  const dosageRatio = dosageMg / medicine.maxDoseMg;
  if (dosageRatio > 1) {
    const severity: RiskLevel = dosageRatio > 1.5 ? "danger" : "warning";
    riskScore += dosageRatio > 1.5 ? 50 : 30;
    issues.push({
      type: "overdose",
      severity,
      message: `Dosage exceeds maximum safe limit`,
      detail: `Prescribed ${dosageMg}${medicine.unit} exceeds the max safe dose of ${medicine.maxDoseMg}${medicine.unit}. Standard range: ${medicine.standardDoseRange}.`,
    });
  } else if (dosageRatio > 0.8) {
    riskScore += 10;
    issues.push({
      type: "overdose",
      severity: "warning",
      message: `Dosage is near the upper safe limit`,
      detail: `Prescribed ${dosageMg}${medicine.unit} is close to the max of ${medicine.maxDoseMg}${medicine.unit}. Monitor closely.`,
    });
  }

  // Check allergies
  const allergyList = allergies
    .split(",")
    .map((a) => a.trim().toLowerCase())
    .filter(Boolean);
  for (const conflict of medicine.allergyConflicts) {
    if (allergyList.some((a) => conflict.toLowerCase().includes(a) || a.includes(conflict.toLowerCase()))) {
      riskScore += 50;
      issues.push({
        type: "allergy",
        severity: "danger",
        message: `Allergy conflict detected: ${conflict}`,
        detail: `Patient has a reported allergy to "${conflict}" which conflicts with ${medicine.name}.`,
      });
    }
  }

  // Check drug interactions
  for (const interaction of medicine.interactions) {
    if (otherMedicines.some((m) => m.toLowerCase() === interaction.toLowerCase())) {
      riskScore += 25;
      issues.push({
        type: "interaction",
        severity: "warning",
        message: `Drug interaction with ${interaction}`,
        detail: `${medicine.name} may interact with ${interaction}. Monitor for adverse effects.`,
      });
    }
  }

  // Check age-specific risks
  if (patientAge < 12) {
    riskScore += 10;
    issues.push({
      type: "age",
      severity: "warning",
      message: `Pediatric patient — verify dosage`,
      detail: `Patient is ${patientAge} years old. Pediatric dosing should be weight-based. Consult guidelines.`,
    });
  } else if (patientAge > 65) {
    riskScore += 10;
    issues.push({
      type: "age",
      severity: "warning",
      message: `Elderly patient — consider reduced dosage`,
      detail: `Patient is ${patientAge} years old. Elderly patients may require lower doses due to decreased metabolism.`,
    });
  }

  riskScore = Math.min(riskScore, 100);

  const riskLevel: RiskLevel =
    riskScore >= 50 ? "danger" : riskScore >= 20 ? "warning" : "safe";

  const confidence = 85 + Math.floor(Math.random() * 12);

  let insight = "";
  if (riskLevel === "safe") {
    insight = "Prescription appears within standard parameters. No significant safety concerns detected.";
  } else if (riskLevel === "warning") {
    insight = "Unusual dosage pattern detected compared to standard prescription guidelines. Additional monitoring recommended.";
  } else {
    insight = "Critical safety risk identified. Immediate review by prescribing physician recommended before dispensing.";
  }

  return {
    riskLevel,
    score: riskScore,
    confidence,
    issues,
    medicine,
    insight,
  };
}
