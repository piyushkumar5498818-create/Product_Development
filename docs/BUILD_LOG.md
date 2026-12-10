# VitalsLens — Assignment 4 Build Log

## Session 1: Plan & Design System
- **Prompt:** Reviewed `docs/Product_development.pdf` (Assignment 4) and `docs/Product_brief.md`; created `implementation_plan.md` locked to `design/DESIGN.md` (Neo-Brutalist / Technical Mono).
- **What worked:** Strict 5-feature Must-Have scope prevented scope creep.

## Session 2: Phase 0 + Feature 1 (Local-First PDF Dropzone & IndexedDB)
- **What worked:** Installed `idb` and `pdfjs-dist`, configured Neo-Brutalist tokens in `src/app/globals.css`, created `src/types/lab.ts`, `src/lib/db.ts`, `src/lib/sample-data.ts`, and `src/components/Dropzone.tsx`.
- **Commit:** `a03eba4`

## Session 3: Feature 2 (Client-Side PDF Extraction & Verification View)
- **What worked:** `src/lib/pdf-parser.ts` extracts text from digital PDFs in the browser via `pdfjs-dist` and populates `src/components/VerificationView.tsx` with editable monospace inputs and reference range flags.
- **Commit:** `d389174`

## Session 4: Feature 3 (Lab-Normalized Multi-Month Trends)
- **What broke:** `npm run build` failed during Next.js 16 Cache Components prerendering because `TrendsView.tsx` called `new Date()` inside `useMemo`.
- **How it was fixed:** Anchored the `3M` / `6M` / `1Y` cutoff to the latest `reportDate` in the dataset instead of `new Date()`, making rendering deterministic.
- **Commit:** `5e644e2`

## Session 5: Feature 4 (1-Page Printable OPD Summary)
- **What worked:** Created `src/components/OpdSummary.tsx` with `@media print` A4 portrait rules and `window.print()`.
- **Commit:** `4f49d2a`

## Session 6: Feature 5 (Fast Report Vault)
- **What worked:** Created `src/components/ReportVault.tsx` with instant client-side search, filter chips (`All`, `KFT`, `CBC`, `AIIMS Lab`, `Lal PathLabs`), and local delete.
- **Commit:** `c34e90f`

## Session 7: Local PDF Worker Fix, Vercel Deploy & v2 Backlog
- **What broke:** Browser PDF upload could fail if `unpkg.com` was blocked/slow for `pdf.worker.min.mjs`.
- **How it was fixed:** Copied `pdf.worker.min.mjs` into `public/` and pointed `pdf-parser.ts` to `/pdf.worker.min.mjs`; surfaced exact parse errors in `page.tsx`. (`c0a7d01`)
- **Deployment:** Deployed to Vercel production at `https://vitalslens.vercel.app`.
- **Current Stage:** **Assignment 4** complete (build + deploy done; pending hallway test & 2-min demo video).
- **Parked for Assignment 5 (v2 Backlog):** `Bicarbonate (ECO2)`, `PTH (Intact)`, `Vitamin B12`, and `Venkateshwar Hospital` lab detection (from real patient reports).

---

## Plain-Language File Guide (For Review)
- `src/types/lab.ts`: Defines the data shape for a lab report, the 5 CKD biomarkers, reference ranges, and `NORMAL`/`HIGH`/`LOW` flag calculation.
- `src/lib/db.ts`: Wraps browser `IndexedDB` (`idb`) so all reports are saved, loaded, and deleted 100% locally on the device.
- `src/lib/sample-data.ts`: Provides 5 realistic sample reports (`Jul – Nov`) across AIIMS Lab, Lal PathLabs, and Hospital Lab for instant demoing.
- `src/lib/pdf-parser.ts`: Reads a digital PDF in the browser using `pdfjs-dist` and extracts biomarker numbers, lab name, and date.
- `src/components/Dropzone.tsx`: The upload box for selecting/dropping PDFs or loading the sample dataset.
- `src/components/VerificationView.tsx`: The preview table where caregivers can fix any extracted number before saving.
- `src/components/TrendsView.tsx`: Draws the multi-month SVG trajectory chart (`3M`, `6M`, `1Y`) and comparison table.
- `src/components/OpdSummary.tsx`: Formats the longitudinal lab matrix into a clean 1-page printable sheet for doctors.
- `src/components/ReportVault.tsx`: Provides instant search and filter chips over all locally saved reports.
- `src/app/page.tsx`: Connects all 5 features into the main single-page VitalsLens app.
