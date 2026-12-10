# VitalsLens — Local-First CKD Lab Vault

> **Current Stage:** **Assignment 4 (Build the MVP)** — All 5 Must-Have features built, verified (`npm run build`), and deployed to Vercel ([https://vitalslens.vercel.app](https://vitalslens.vercel.app)). Ready for mobile hallway testing & 2-minute demo recording.

## One-Line MVP Scope
VitalsLens lets a CKD patient or family caregiver upload scattered digital lab PDFs (Lal PathLabs, AIIMS Lab, SRL, Hospital Labs), verify auto-extracted biomarker values (`Creatinine`, `Urea`, `Potassium (K+)`, `Hemoglobin`, `eGFR`), view lab-normalized multi-month trends, and export a 1-page printable OPD summary—stored **100% locally on-device (`IndexedDB`)** with **0 Bytes Cloud**.

## Must-Have Features (Assignment 4 — Complete)
1. **Local-First PDF Dropzone & Zero-Cloud Storage** (`src/components/Dropzone.tsx`, `src/lib/db.ts`, `src/lib/sample-data.ts`)
2. **Client-Side PDF Extraction & Verification View** (`src/lib/pdf-parser.ts`, `src/components/VerificationView.tsx`)
3. **Lab-Normalized Multi-Month Trends** (`src/components/TrendsView.tsx`)
4. **1-Page Printable OPD Summary (`@media print`)** (`src/components/OpdSummary.tsx`)
5. **Fast Report Vault (`<5s` Search & Filter)** (`src/components/ReportVault.tsx`)

## Design System
Strictly follows [`design/DESIGN.md`](design/DESIGN.md) (**Neo-Brutalist / Technical Mono**).

## Run Locally
```bash
npm install
npm run dev
```

## Parked for Assignment 5 (v2 Backlog)
- Additional CKD/Nephrology biomarkers observed in real patient reports: **Bicarbonate (ECO2)**, **PTH (Intact)**, **Vitamin B12**, plus `Venkateshwar Hospital` lab detection.
