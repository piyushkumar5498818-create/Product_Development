# VitalsLens — Assignment 4 Product Brief (MVP)

## 1. One-Line MVP Scope
My MVP lets a CKD patient or family caregiver upload scattered lab PDFs (from Lal PathLabs, AIIMS Lab, SRL, or Hospital Labs), verify auto-extracted biomarker values, view normalized multi-month trends, and export a 1-page printable OPD summary—stored 100% locally on the device—so that doctors can review 6 months of lab trajectories in under 5 minutes. It will not include cloud accounts, login walls, prescription reminders, diet trackers, or OCR for handwritten notes.

## 2. User Journey (6 Steps)
1. Caregiver opens VitalsLens on their phone/browser (no login, works offline).
2. Taps **+ Upload Lab PDF** and selects a lab report PDF downloaded from WhatsApp or Files.
3. Reviews auto-extracted values (`Creatinine`, `Urea`, `Potassium (K+)`, `Hemoglobin`, `eGFR`) on the **Extracted Report Preview** screen and taps any number to fix typos.
4. Taps **Confirm & Add to Timeline** to save the report locally to browser storage (`IndexedDB`).
5. Switches to **Multi-Month Trends** or **Search Vault** (`<5s` lookup) to inspect lab-normalized trajectories across different diagnostic labs.
6. Taps **Generate 1-Page OPD Summary** and prints or exports a clean 1-page sheet for the nephrology OPD consultation.

## 3. Must-Have Features (Strict Scope — 5 Items)
1. **Local-First PDF Dropzone & Zero-Cloud Storage:** Upload digital lab PDFs stored strictly on-device (`IndexedDB` + `localStorage`, `0 Bytes Cloud`, `Offline Ready`).
2. **Client-Side PDF Extraction & Verification View:** Parse digital PDFs via `pdfjs-dist` with editable `Spline Sans Mono` inputs and lab reference flags before saving.
3. **Lab-Normalized Multi-Month Trends:** Interactive trajectory chart (`3M`, `6M`, `1Y`) and comparison table normalizing results across Lal PathLabs, AIIMS Lab, and Hospital Labs.
4. **1-Page Printable OPD Summary (`@media print`):** High-contrast longitudinal matrix (`Jul – Nov`) formatted for 1-page printing or PDF export.
5. **Fast Report Vault (`<5s` Search & Filter):** Instant client-side search by biomarker, date, or lab plus panel/lab filter chips (`All`, `KFT`, `CBC`, `AIIMS Lab`, `Lal PathLabs`) and sample demo dataset loader.

## 4. Tech Stack & Design Contract
- **Framework:** Next.js (App Router) + TypeScript + Tailwind CSS + `lucide-react`
- **Local Storage & PDF Engine:** `idb` / `IndexedDB` + `pdfjs-dist` (client-side only, zero backend/auth)
- **Design System:** `@design/DESIGN.md` (**VitalsLens Botanical Paper & Ink** — `#F3EFE3` canvas, `#FAF8F3` surfaces, `#3A4E37` Lunar Green, `Playfair Display` + `Raleway` + `Spline Sans Mono`, `8px` radius, zero drop shadows/gradients)