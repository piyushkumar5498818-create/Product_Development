export type LabSource = 'Lal PathLabs' | 'AIIMS Lab' | 'SRL' | 'Hospital Lab' | 'Other';

export type PanelType = 'KFT' | 'CBC' | 'Mixed';

export type BiomarkerKey = 'creatinine' | 'urea' | 'potassium' | 'hemoglobin' | 'egfr';

export interface BiomarkerMeta {
  key: BiomarkerKey;
  label: string;
  unit: string;
  panel: 'KFT' | 'CBC';
  refMin: number;
  refMax: number;
  refText: string;
}

export const BIOMARKER_CATALOG: Record<BiomarkerKey, BiomarkerMeta> = {
  creatinine: {
    key: 'creatinine',
    label: 'Serum Creatinine',
    unit: 'mg/dL',
    panel: 'KFT',
    refMin: 0.6,
    refMax: 1.3,
    refText: '0.6–1.3 mg/dL',
  },
  urea: {
    key: 'urea',
    label: 'Blood Urea',
    unit: 'mg/dL',
    panel: 'KFT',
    refMin: 15,
    refMax: 45,
    refText: '15–45 mg/dL',
  },
  potassium: {
    key: 'potassium',
    label: 'Potassium (K+)',
    unit: 'mEq/L',
    panel: 'KFT',
    refMin: 3.5,
    refMax: 5.1,
    refText: '3.5–5.1 mEq/L',
  },
  hemoglobin: {
    key: 'hemoglobin',
    label: 'Hemoglobin',
    unit: 'g/dL',
    panel: 'CBC',
    refMin: 12.0,
    refMax: 16.5,
    refText: '12.0–16.5 g/dL',
  },
  egfr: {
    key: 'egfr',
    label: 'eGFR',
    unit: 'mL/min/1.73m²',
    panel: 'KFT',
    refMin: 60,
    refMax: 120,
    refText: '≥60 mL/min',
  },
};

export interface BiomarkerReading {
  key: BiomarkerKey;
  value: number | null;
  unit: string;
  flag: 'NORMAL' | 'HIGH' | 'LOW' | 'UNKNOWN';
}

export interface LabReport {
  id: string;
  fileName: string;
  labSource: LabSource;
  reportDate: string; // YYYY-MM-DD
  panel: PanelType;
  readings: Record<BiomarkerKey, BiomarkerReading>;
  createdAt: string;
  rawTextSnippet?: string;
}

export function computeFlag(key: BiomarkerKey, value: number | null): BiomarkerReading['flag'] {
  if (value === null || Number.isNaN(value)) return 'UNKNOWN';
  const meta = BIOMARKER_CATALOG[key];
  if (value < meta.refMin) return 'LOW';
  if (value > meta.refMax) return 'HIGH';
  return 'NORMAL';
}
