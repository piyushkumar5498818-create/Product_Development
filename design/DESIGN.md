---
name: "VitalsLens Botanical Paper & Ink — Frontend Design Blueprint"
description: "Complete design tokens, SVG brand mark, and 5-screen structural HTML/Tailwind boilerplate for VitalsLens (local-first CKD longitudinal lab tracker)."
---

> **Strict Adherence Contract for Antigravity (`agy`):** Build all Next.js / React components in `src/` strictly matching the tokens, layout geometry, borders, typography, and 5-screen structural boilerplate below. Keep brand name as **VitalsLens** (`VITALS LENS` on the OPD print sheet). Zero purple gradients, zero drop shadows (`box-shadow`), zero backdrop blurs, and zero emojis. Use `lucide-react` for UI icons.

---

## 1. Design Tokens & Tailwind Theme Configuration

```js
// tailwind.config.ts / theme extension
export const vitalsLensTheme = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Light Mode (Botanical Paper & Ink)
        'background': '#F3EFE3',
        'on-background': '#181D17',
        'surface': '#FAF8F3',
        'on-surface': '#181D17',
        'on-surface-muted': '#5B6058',
        'surface-subtle': '#EDE7DA',
        'on-surface-subtle': '#382F1B',
        'outline': '#D5D1C5',
        'outline-strong': '#C0C3B9',
        'primary': '#3A4E37',
        'on-primary': '#FFFFFF',
        'primary-hover': '#223520',
        'primary-tint': '#E7ECE5',
        'on-primary-tint': '#223520',
        'secondary': '#769382',
        'tertiary': '#A67956',
        // Clinical Status Tokens
        'normal-bg': '#EBF2EA',
        'on-normal-bg': '#223520',
        'normal-border': '#C0C3B9',
        'warning-bg': '#F7EFE6',
        'on-warning-bg': '#743C30',
        'warning-border': '#D4B79E',
        'critical-bg': '#F9EBE8',
        'on-critical-bg': '#93000A',
        'critical-border': '#E5B5AE',
        // Dark Mode Tokens
        'dark-background': '#141813',
        'dark-on-background': '#EDE7DA',
        'dark-surface': '#1C211B',
        'dark-on-surface': '#EDE7DA',
        'dark-on-surface-muted': '#A8ADA4',
        'dark-surface-subtle': '#262C24',
        'dark-on-surface-subtle': '#D5D1C5',
        'dark-outline': '#2E352C',
        'dark-outline-strong': '#3F473C',
        'dark-primary': '#769382',
        'dark-on-primary': '#131814ff',
        'dark-primary-hover': '#8CA897',
        'dark-primary-tint': '#223520',
        'dark-on-primary-tint': '#D2E9CA',
        'dark-normal-bg': '#1B2B1A',
        'dark-on-normal-bg': '#9BB195',
        'dark-normal-border': '#384C35',
        'dark-warning-bg': '#2D1E16',
        'dark-on-warning-bg': '#D3A17B',
        'dark-warning-border': '#633E20',
        'dark-critical-bg': '#311615',
        'dark-on-critical-bg': '#FFB4AB',
        'dark-critical-border': '#690005',
      },
      fontFamily: {
        headline: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Raleway"', 'sans-serif'],
        label: ['"Raleway"', 'sans-serif'],
        mono: ['"Spline Sans Mono"', 'monospace'],
      },
      borderRadius: {
        sm: '4px',
        DEFAULT: '8px',
        md: '8px',
        lg: '8px',
        full: '9999px',
      },
    },
  },
};
```

---

## 2. Canonical Brand Mark & Wordmark

```html
<div class="flex items-center gap-2">
  <svg width="26" height="26" viewBox="0 0 28 28" fill="none" xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)" aria-hidden="true" class="shrink-0">
    <rect x="2" y="2" width="24" height="24" rx="6" fill="#3A4E37"/>
    <path d="M7.5 18.5L12 13.5L15.5 15.5L20.5 9.5" stroke="#FAF8F3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="7.5" cy="18.5" r="1.75" fill="#FAF8F3"/>
    <circle cx="12" cy="13.5" r="1.75" fill="#FAF8F3"/>
    <circle cx="15.5" cy="15.5" r="1.75" fill="#FAF8F3"/>
    <circle cx="20.5" cy="9.5" r="2" fill="#9BB195"/>
  </svg>
  <span class="font-headline text-lg font-semibold tracking-tight text-on-surface dark:text-dark-on-surface">
    Vitals<span class="text-primary dark:text-dark-primary">Lens</span>
  </span>
</div>
```

---

## 3. Exact 5-Screen Frontend Structural Boilerplate (`390px–420px` Mobile Shell)

### App Shell Wrapper (Privacy Strip + Sticky Header + Bottom 3-Tab Bar)

```html
<div class="min-h-screen bg-background dark:bg-dark-background text-on-background dark:text-dark-on-background font-body antialiased flex justify-center">
  <div id="app-shell" class="w-full max-w-[420px] min-h-screen bg-background dark:bg-dark-background border-x border-outline dark:border-dark-outline flex flex-col justify-between">

    <div class="flex-1 flex flex-col">
      <!-- Top Privacy Strip -->
      <div class="bg-surface-subtle dark:bg-dark-surface-subtle border-b border-outline dark:border-dark-outline px-4 py-1.5 flex items-center justify-center gap-1.5">
        <span class="font-label text-[11px] font-semibold text-on-surface-muted dark:text-dark-on-surface-muted text-center">
          Stored privately on this device only. No login or cloud upload.
        </span>
      </div>

      <!-- Sticky App Header -->
      <header class="sticky top-0 z-20 bg-surface dark:bg-dark-surface border-b border-outline dark:border-dark-outline px-4 py-2.5 flex items-center justify-between gap-2">
        <!-- Brand Mark (Primary Tabs) OR Back Arrow + Title/Subtitle (Sub-views) -->
        <div class="flex items-center gap-2">
          <svg width="26" height="26" viewBox="0 0 28 28" fill="none" xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)" class="shrink-0">
            <rect x="2" y="2" width="24" height="24" rx="6" fill="#3A4E37"/>
            <path d="M7.5 18.5L12 13.5L15.5 15.5L20.5 9.5" stroke="#FAF8F3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="7.5" cy="18.5" r="1.75" fill="#FAF8F3"/>
            <circle cx="12" cy="13.5" r="1.75" fill="#FAF8F3"/>
            <circle cx="15.5" cy="15.5" r="1.75" fill="#FAF8F3"/>
            <circle cx="20.5" cy="9.5" r="2" fill="#9BB195"/>
          </svg>
          <span class="font-headline text-lg font-semibold tracking-tight text-on-surface dark:text-dark-on-surface">
            Vitals<span class="text-primary dark:text-dark-primary">Lens</span>
          </span>
        </div>

        <!-- Right Status Pill + Theme Switch -->
        <div class="flex items-center gap-1.5 shrink-0">
          <span class="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-normal-bg dark:bg-dark-normal-bg text-on-normal-bg dark:text-dark-on-normal-bg border border-normal-border dark:border-dark-normal-border font-label text-[11px] font-semibold">
            <span class="w-1.5 h-1.5 rounded-full bg-primary dark:bg-dark-primary"></span>
            Offline Ready
          </span>
          <button type="button" aria-label="Toggle dark theme" class="inline-flex items-center justify-center w-8 h-8 rounded bg-surface dark:bg-dark-surface border border-outline dark:border-dark-outline text-on-surface-muted dark:text-dark-on-surface-muted">
            <!-- Sun / Moon Icon -->
          </button>
        </div>
      </header>

      <!-- ACTIVE SCREEN CONTENT RENDERS HERE -->
      <main class="flex-1 px-4 py-4 flex flex-col gap-4">
        <!-- Screen 1–5 Markup Below -->
      </main>
    </div>

    <!-- Bottom 3-Tab Navigation Bar -->
    <nav aria-label="Bottom Navigation" class="sticky bottom-0 z-20 bg-surface dark:bg-dark-surface border-t border-outline dark:border-dark-outline grid grid-cols-3">
      <button type="button" class="py-2 flex flex-col items-center gap-0.5 text-primary dark:text-dark-primary bg-primary-tint dark:bg-dark-primary-tint">
        <!-- Home Icon -->
        <span class="font-label text-[11px] font-semibold">Home</span>
      </button>
      <button type="button" class="py-2 flex flex-col items-center gap-0.5 text-on-surface-muted dark:text-dark-on-surface-muted">
        <!-- Activity / Trend Icon -->
        <span class="font-label text-[11px] font-semibold">Trends</span>
      </button>
      <button type="button" class="py-2 flex flex-col items-center gap-0.5 text-on-surface-muted dark:text-dark-on-surface-muted">
        <!-- Search Icon -->
        <span class="font-label text-[11px] font-semibold">Search Vault</span>
      </button>
    </nav>

  </div>
</div>
```

---

### Screen 1: Home & Private PDF Dropzone

```html
<section class="px-4 py-4 flex flex-col gap-4">
  <!-- Primary Upload Dropzone Card -->
  <button type="button" class="w-full bg-surface dark:bg-dark-surface border-2 border-dashed border-outline-strong dark:border-dark-outline-strong hover:border-primary dark:hover:border-dark-primary rounded-lg p-6 flex flex-col items-center justify-center text-center gap-2 transition-colors">
    <span class="w-10 h-10 rounded-md bg-primary-tint dark:bg-dark-primary-tint text-on-primary-tint dark:text-dark-on-primary-tint flex items-center justify-center font-mono text-lg">+</span>
    <div class="flex flex-col gap-0.5">
      <span class="font-headline text-[15px] font-semibold text-on-surface dark:text-dark-on-surface">+ Upload Lab PDF (WhatsApp / Files)</span>
      <span class="text-xs font-medium text-on-surface-muted dark:text-dark-on-surface-muted">Zero typing required · Auto-extracts values</span>
    </div>
  </button>

  <!-- 3-Column Stat Strip -->
  <div class="bg-surface dark:bg-dark-surface border border-outline dark:border-dark-outline rounded-lg overflow-hidden">
    <div class="grid grid-cols-3 divide-x divide-outline dark:divide-dark-outline text-center">
      <div class="p-2.5 flex flex-col gap-0.5">
        <span class="font-mono text-sm font-semibold text-on-surface dark:text-dark-on-surface tabular-nums">6</span>
        <span class="font-label text-[11px] font-semibold text-on-surface-muted dark:text-dark-on-surface-muted">Reports Saved</span>
      </div>
      <div class="p-2.5 flex flex-col gap-0.5">
        <span class="font-mono text-xs font-semibold text-on-surface dark:text-dark-on-surface tabular-nums">12 Nov 2026</span>
        <span class="font-label text-[11px] font-semibold text-on-surface-muted dark:text-dark-on-surface-muted">Last Report</span>
      </div>
      <div class="p-2.5 flex flex-col gap-0.5">
        <span class="font-mono text-sm font-semibold text-primary dark:text-dark-primary tabular-nums">0 Bytes</span>
        <span class="font-label text-[11px] font-semibold text-on-surface-muted dark:text-dark-on-surface-muted">Cloud</span>
      </div>
    </div>
  </div>

  <!-- Recent Reports List -->
  <div class="flex flex-col gap-1.5">
    <div class="flex items-center justify-between">
      <h2 class="font-headline text-[15px] font-semibold text-on-surface dark:text-dark-on-surface">Recent Reports</h2>
      <span class="font-mono text-[11px] text-on-surface-muted dark:text-dark-on-surface-muted">15–20d CKD Cycle</span>
    </div>
    <div class="bg-surface dark:bg-dark-surface border border-outline dark:border-dark-outline rounded-lg divide-y divide-outline dark:divide-dark-outline overflow-hidden">
      <button type="button" class="w-full p-2.5 flex items-center justify-between gap-2 text-left hover:bg-surface-subtle dark:hover:bg-dark-surface-subtle">
        <div class="flex flex-col gap-0.5">
          <span class="font-mono text-xs font-medium text-on-surface dark:text-dark-on-surface tabular-nums">12 Nov 2026 – Lal PathLabs (KFT + CBC)</span>
          <span class="font-label text-[11px] font-semibold text-on-normal-bg dark:text-dark-on-normal-bg">Extracting check completed</span>
        </div>
        <span class="font-mono text-xs text-on-surface-muted">&gt;</span>
      </button>
      <button type="button" class="w-full p-2.5 flex items-center justify-between gap-2 text-left hover:bg-surface-subtle dark:hover:bg-dark-surface-subtle">
        <span class="font-mono text-xs text-on-surface dark:text-dark-on-surface tabular-nums">26 Oct 2026 – AIIMS Lab (KFT)</span>
        <span class="font-mono text-xs text-on-surface-muted">&gt;</span>
      </button>
      <button type="button" class="w-full p-2.5 flex items-center justify-between gap-2 text-left hover:bg-surface-subtle dark:hover:bg-dark-surface-subtle">
        <span class="font-mono text-xs text-on-surface dark:text-dark-on-surface tabular-nums">08 Oct 2026 – Hospital Lab (KFT)</span>
        <span class="font-mono text-xs text-on-surface-muted">&gt;</span>
      </button>
    </div>
  </div>

  <!-- Action CTAs -->
  <div class="flex flex-col gap-2 pt-1">
    <button type="button" class="w-full py-2.5 px-4 bg-primary dark:bg-dark-primary text-on-primary dark:text-dark-on-primary hover:bg-primary-hover rounded-md font-label text-xs font-semibold">
      View Multi-Month Trends
    </button>
    <button type="button" class="w-full py-2 px-4 bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border border-outline dark:border-dark-outline hover:bg-surface-subtle rounded-md font-label text-xs font-semibold">
      Go to Search Vault
    </button>
  </div>
</section>
```

---

### Screen 2: Extracted Report Preview (Auto-Extracted Check)

```html
<section class="px-4 py-4 flex-1 flex flex-col justify-between gap-4">
  <div class="flex flex-col gap-3">
    <!-- Instruction Banner -->
    <div class="bg-primary-tint dark:bg-dark-primary-tint border border-normal-border dark:border-dark-normal-border rounded-md p-2.5">
      <p class="text-xs font-medium text-on-primary-tint dark:text-dark-on-primary-tint">
        Detected automatically from PDF. Tap any number to edit if needed.
      </p>
    </div>

    <!-- 3-Column Editable Biomarker Table -->
    <div class="bg-surface dark:bg-dark-surface border border-outline dark:border-dark-outline rounded-lg overflow-hidden">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="border-b border-outline dark:border-dark-outline bg-background dark:bg-dark-background">
            <th class="py-2 px-2.5 font-label text-[11px] font-semibold text-on-surface-muted">Biomarker</th>
            <th class="py-2 px-2 font-label text-[11px] font-semibold text-on-surface-muted">Extracted</th>
            <th class="py-2 px-2.5 text-right font-label text-[11px] font-semibold text-on-surface-muted">Ref &amp; Flag</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-outline dark:divide-dark-outline text-xs">
          <tr>
            <td class="py-2 px-2.5 font-medium">Creatinine</td>
            <td class="py-2 px-2">
              <input type="number" step="0.1" value="10.0" class="w-16 px-1.5 py-1 bg-background dark:bg-dark-background border border-outline-strong dark:border-dark-outline-strong rounded font-mono text-xs tabular-nums" />
              <span class="font-mono text-[10px] text-on-surface-muted">mg/dL</span>
            </td>
            <td class="py-2 px-2.5 text-right">
              <span class="font-mono text-[10px] text-on-surface-muted block tabular-nums">0.7–1.3</span>
              <span class="inline-block px-1.5 py-0.5 rounded-full bg-critical-bg dark:bg-dark-critical-bg text-on-critical-bg dark:text-dark-on-critical-bg border border-critical-border dark:border-dark-critical-border font-label text-[10px] font-semibold">High</span>
            </td>
          </tr>
          <tr>
            <td class="py-2 px-2.5 font-medium">Urea</td>
            <td class="py-2 px-2">
              <input type="number" step="1" value="118" class="w-16 px-1.5 py-1 bg-background dark:bg-dark-background border border-outline-strong dark:border-dark-outline-strong rounded font-mono text-xs tabular-nums" />
              <span class="font-mono text-[10px] text-on-surface-muted">mg/dL</span>
            </td>
            <td class="py-2 px-2.5 text-right">
              <span class="font-mono text-[10px] text-on-surface-muted block tabular-nums">15–45</span>
              <span class="inline-block px-1.5 py-0.5 rounded-full bg-critical-bg dark:bg-dark-critical-bg text-on-critical-bg dark:text-dark-on-critical-bg border border-critical-border dark:border-dark-critical-border font-label text-[10px] font-semibold">High</span>
            </td>
          </tr>
          <tr>
            <td class="py-2 px-2.5 font-medium">Potassium (K+)</td>
            <td class="py-2 px-2">
              <input type="number" step="0.1" value="5.1" class="w-16 px-1.5 py-1 bg-background dark:bg-dark-background border border-outline-strong dark:border-dark-outline-strong rounded font-mono text-xs tabular-nums" />
              <span class="font-mono text-[10px] text-on-surface-muted">mEq/L</span>
            </td>
            <td class="py-2 px-2.5 text-right">
              <span class="font-mono text-[10px] text-on-surface-muted block tabular-nums">3.5–5.1</span>
              <span class="inline-block px-1.5 py-0.5 rounded-full bg-warning-bg dark:bg-dark-warning-bg text-on-warning-bg dark:text-dark-on-warning-bg border border-warning-border dark:border-dark-warning-border font-label text-[10px] font-semibold">Borderline</span>
            </td>
          </tr>
          <tr>
            <td class="py-2 px-2.5 font-medium">Hemoglobin</td>
            <td class="py-2 px-2">
              <input type="number" step="0.1" value="9.4" class="w-16 px-1.5 py-1 bg-background dark:bg-dark-background border border-outline-strong dark:border-dark-outline-strong rounded font-mono text-xs tabular-nums" />
              <span class="font-mono text-[10px] text-on-surface-muted">g/dL</span>
            </td>
            <td class="py-2 px-2.5 text-right">
              <span class="font-mono text-[10px] text-on-surface-muted block tabular-nums">12.0–15.5</span>
              <span class="inline-block px-1.5 py-0.5 rounded-full bg-warning-bg dark:bg-dark-warning-bg text-on-warning-bg dark:text-dark-on-warning-bg border border-warning-border dark:border-dark-warning-border font-label text-[10px] font-semibold">Low</span>
            </td>
          </tr>
          <tr>
            <td class="py-2 px-2.5 font-medium">eGFR (CKD-EPI)</td>
            <td class="py-2 px-2">
              <input type="number" step="1" value="12" class="w-16 px-1.5 py-1 bg-background dark:bg-dark-background border border-outline-strong dark:border-dark-outline-strong rounded font-mono text-xs tabular-nums" />
              <span class="font-mono text-[10px] text-on-surface-muted">mL/min</span>
            </td>
            <td class="py-2 px-2.5 text-right">
              <span class="font-mono text-[10px] text-on-surface-muted block tabular-nums">&gt;90</span>
              <span class="inline-block px-1.5 py-0.5 rounded-full bg-critical-bg dark:bg-dark-critical-bg text-on-critical-bg dark:text-dark-on-critical-bg border border-critical-border dark:border-dark-critical-border font-label text-[10px] font-semibold">Stage 5 CKD</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <p class="font-mono text-[11px] text-on-surface-muted text-center">
      No typing required. Matches uploaded PDF: Lal_PathLabs_121126.pdf
    </p>
  </div>

  <!-- Bottom CTAs -->
  <div class="flex flex-col gap-2 pt-2">
    <button type="button" class="w-full py-2.5 px-4 bg-primary dark:bg-dark-primary text-on-primary dark:text-dark-on-primary hover:bg-primary-hover rounded-md font-label text-xs font-semibold">
      Confirm &amp; Add to Timeline
    </button>
    <button type="button" class="w-full py-2 px-4 bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border border-outline dark:border-dark-outline rounded-md font-label text-xs font-semibold">
      Cancel / Re-upload
    </button>
  </div>
</section>
```

---

### Screen 3: Multi-Month Trends

```html
<section class="px-4 py-4 flex flex-col gap-3.5">
  <!-- Timeframe Segmented Control -->
  <div class="grid grid-cols-3 bg-surface dark:bg-dark-surface border border-outline dark:border-dark-outline rounded-md p-0.5 text-center">
    <button type="button" class="py-1 rounded font-label text-[11px] font-semibold text-on-surface-muted">3 Months</button>
    <button type="button" class="py-1 rounded font-label text-[11px] font-semibold bg-primary-tint dark:bg-dark-primary-tint text-on-primary-tint dark:text-dark-on-primary-tint">6 Months</button>
    <button type="button" class="py-1 rounded font-label text-[11px] font-semibold text-on-surface-muted">1 Year</button>
  </div>

  <!-- Biomarker Filter Pills -->
  <div class="flex flex-wrap gap-1.5">
    <button type="button" class="px-2.5 py-1 rounded-md bg-primary dark:bg-dark-primary text-on-primary dark:text-dark-on-primary font-label text-[11px] font-semibold">Creatinine</button>
    <button type="button" class="px-2.5 py-1 rounded-md bg-surface dark:bg-dark-surface border border-outline dark:border-dark-outline text-on-surface-muted font-label text-[11px] font-semibold">Potassium</button>
    <button type="button" class="px-2.5 py-1 rounded-md bg-surface dark:bg-dark-surface border border-outline dark:border-dark-outline text-on-surface-muted font-label text-[11px] font-semibold">Hemoglobin</button>
    <button type="button" class="px-2.5 py-1 rounded-md bg-surface dark:bg-dark-surface border border-outline dark:border-dark-outline text-on-surface-muted font-label text-[11px] font-semibold">Urea</button>
  </div>

  <!-- Trajectory Chart Card (SVG Line Chart with Lab Source Tags per Point) -->
  <div class="bg-surface dark:bg-dark-surface border border-outline dark:border-dark-outline rounded-lg p-3.5 flex flex-col gap-2">
    <div class="flex items-center justify-between">
      <h2 class="font-headline text-[15px] font-semibold">6-Month Creatinine (mg/dL)</h2>
      <span class="px-2 py-0.5 rounded-full bg-critical-bg dark:bg-dark-critical-bg text-on-critical-bg dark:text-dark-on-critical-bg border border-critical-border font-label text-[10px] font-semibold">↑ Rising</span>
    </div>
    <svg viewBox="0 0 340 175" class="w-full h-auto overflow-visible">
      <line x1="34" y1="16" x2="328" y2="16" stroke="#D5D1C5" stroke-width="1"/>
      <line x1="34" y1="48" x2="328" y2="48" stroke="#D5D1C5" stroke-width="1"/>
      <line x1="34" y1="80" x2="328" y2="80" stroke="#D5D1C5" stroke-width="1"/>
      <line x1="34" y1="112" x2="328" y2="112" stroke="#D5D1C5" stroke-width="1"/>
      <line x1="34" y1="144" x2="328" y2="144" stroke="#D5D1C5" stroke-width="1"/>
      <polyline fill="none" stroke="#3A4E37" stroke-width="2" points="52,61 118,54 184,48 250,46 314,37"/>
      <circle cx="52" cy="61" r="3.5" fill="#FAF8F3" stroke="#3A4E37" stroke-width="1.75"/>
      <circle cx="118" cy="54" r="3.5" fill="#FAF8F3" stroke="#3A4E37" stroke-width="1.75"/>
      <circle cx="184" cy="48" r="3.5" fill="#FAF8F3" stroke="#3A4E37" stroke-width="1.75"/>
      <circle cx="250" cy="46" r="3.5" fill="#FAF8F3" stroke="#3A4E37" stroke-width="1.75"/>
      <circle cx="314" cy="37" r="4" fill="#3A4E37" stroke="#FAF8F3" stroke-width="1.75"/>
    </svg>
  </div>

  <!-- Normalized Comparison Table -->
  <div class="bg-surface dark:bg-dark-surface border border-outline dark:border-dark-outline rounded-lg overflow-hidden">
    <table class="w-full text-left border-collapse">
      <thead>
        <tr class="border-b border-outline dark:border-dark-outline bg-background dark:bg-dark-background">
          <th class="py-1.5 px-2.5 font-label text-[11px] font-semibold text-on-surface-muted">Date</th>
          <th class="py-1.5 px-2 font-label text-[11px] font-semibold text-on-surface-muted">Lab</th>
          <th class="py-1.5 px-2 text-right font-label text-[11px] font-semibold text-on-surface-muted">Result</th>
          <th class="py-1.5 px-2.5 text-right font-label text-[11px] font-semibold text-on-surface-muted">Status</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-outline dark:divide-dark-outline text-xs">
        <tr>
          <td class="py-1.5 px-2.5 font-mono text-[11px] tabular-nums">12 Nov</td>
          <td class="py-1.5 px-2 font-medium">Lal PathLabs</td>
          <td class="py-1.5 px-2 text-right font-mono text-[11px] font-semibold tabular-nums">10.0</td>
          <td class="py-1.5 px-2.5 text-right"><span class="px-1.5 py-0.5 rounded-full bg-critical-bg text-on-critical-bg border border-critical-border font-mono text-[10px]">↑ +0.8</span></td>
        </tr>
        <tr>
          <td class="py-1.5 px-2.5 font-mono text-[11px] tabular-nums">26 Oct</td>
          <td class="py-1.5 px-2 font-medium">AIIMS Lab</td>
          <td class="py-1.5 px-2 text-right font-mono text-[11px] font-semibold tabular-nums">9.2</td>
          <td class="py-1.5 px-2.5 text-right"><span class="px-1.5 py-0.5 rounded-full bg-normal-bg text-on-normal-bg border border-normal-border font-mono text-[10px]">→ Stable</span></td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- Bottom CTA -->
  <button type="button" class="w-full py-2.5 px-4 bg-primary dark:bg-dark-primary text-on-primary dark:text-dark-on-primary hover:bg-primary-hover rounded-md font-label text-xs font-semibold">
    Generate 1-Page OPD Summary
  </button>
</section>
```

---

### Screen 4: 1-Page Printable OPD Summary

```html
<section class="px-4 py-4 flex flex-col gap-3.5">
  <article id="printable-sheet" class="bg-surface dark:bg-dark-surface border border-outline-strong dark:border-dark-outline-strong rounded-lg p-3.5 flex flex-col gap-2.5">
    <div class="border-b border-outline dark:border-dark-outline pb-2">
      <p class="font-mono text-[11px] text-primary dark:text-dark-primary font-semibold tracking-wider uppercase">
        VITALS LENS · CKD LONGITUDINAL LAB SUMMARY (LAST 6 MONTHS)
      </p>
      <p class="font-mono text-[11px] text-on-surface-muted mt-0.5">
        Patient: Adult CKD (3x/week Dialysis) · Printed: 12 Nov 2026
      </p>
    </div>

    <p class="font-label text-[11px] font-semibold">Timeline Multi-Marker Matrix (Jul – Nov 2026)</p>

    <div class="border border-outline dark:border-dark-outline rounded overflow-hidden">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="border-b border-outline dark:border-dark-outline bg-background dark:bg-dark-background">
            <th class="py-1 px-1.5 font-label text-[10px] font-semibold text-on-surface-muted">Marker</th>
            <th class="py-1 px-1 text-right font-mono text-[10px] text-on-surface-muted">Jul</th>
            <th class="py-1 px-1 text-right font-mono text-[10px] text-on-surface-muted">Aug</th>
            <th class="py-1 px-1 text-right font-mono text-[10px] text-on-surface-muted">Oct</th>
            <th class="py-1 px-1 text-right font-mono text-[10px] text-primary font-semibold">Nov</th>
            <th class="py-1 px-1.5 text-right font-label text-[10px] font-semibold text-on-surface-muted">Trend</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-outline dark:divide-dark-outline font-mono text-[11px] tabular-nums">
          <tr>
            <td class="py-1.5 px-1.5 font-body font-semibold">Creatinine</td>
            <td class="py-1.5 px-1 text-right text-on-surface-muted">7.8</td>
            <td class="py-1.5 px-1 text-right text-on-surface-muted">8.4</td>
            <td class="py-1.5 px-1 text-right text-on-surface-muted">9.2</td>
            <td class="py-1.5 px-1 text-right font-semibold">10.0</td>
            <td class="py-1.5 px-1.5 text-right text-on-critical-bg">+2.2</td>
          </tr>
          <tr>
            <td class="py-1.5 px-1.5 font-body font-semibold">Urea</td>
            <td class="py-1.5 px-1 text-right text-on-surface-muted">92</td>
            <td class="py-1.5 px-1 text-right text-on-surface-muted">104</td>
            <td class="py-1.5 px-1 text-right text-on-surface-muted">110</td>
            <td class="py-1.5 px-1 text-right font-semibold">118</td>
            <td class="py-1.5 px-1.5 text-right text-on-critical-bg">+26</td>
          </tr>
          <tr>
            <td class="py-1.5 px-1.5 font-body font-semibold">Potassium</td>
            <td class="py-1.5 px-1 text-right text-on-surface-muted">4.8</td>
            <td class="py-1.5 px-1 text-right text-on-surface-muted">4.9</td>
            <td class="py-1.5 px-1 text-right text-on-surface-muted">5.0</td>
            <td class="py-1.5 px-1 text-right font-semibold">5.1</td>
            <td class="py-1.5 px-1.5 text-right text-on-warning-bg">Border</td>
          </tr>
          <tr>
            <td class="py-1.5 px-1.5 font-body font-semibold">Hemoglobin</td>
            <td class="py-1.5 px-1 text-right text-on-surface-muted">9.6</td>
            <td class="py-1.5 px-1 text-right text-on-surface-muted">9.5</td>
            <td class="py-1.5 px-1 text-right text-on-surface-muted">9.3</td>
            <td class="py-1.5 px-1 text-right font-semibold">9.4</td>
            <td class="py-1.5 px-1.5 text-right text-on-surface-muted">Stable</td>
          </tr>
          <tr>
            <td class="py-1.5 px-1.5 font-body font-semibold">eGFR</td>
            <td class="py-1.5 px-1 text-right text-on-surface-muted">16</td>
            <td class="py-1.5 px-1 text-right text-on-surface-muted">15</td>
            <td class="py-1.5 px-1 text-right text-on-surface-muted">13</td>
            <td class="py-1.5 px-1 text-right font-semibold">12</td>
            <td class="py-1.5 px-1.5 text-right text-on-critical-bg">Stg 5</td>
          </tr>
        </tbody>
      </table>
    </div>

    <p class="font-mono text-[10px] text-on-surface-muted pt-0.5">
      Generated offline from patient files. For OPD doctor review.
    </p>
  </article>

  <div class="flex flex-col gap-2">
    <button type="button" class="w-full py-2.5 px-4 bg-primary dark:bg-dark-primary text-on-primary dark:text-dark-on-primary hover:bg-primary-hover rounded-md font-label text-xs font-semibold">
      Print / Export 1-Page PDF
    </button>
    <button type="button" class="w-full py-2 px-4 bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border border-outline dark:border-dark-outline rounded-md font-label text-xs font-semibold">
      Save Offline Copy (Works without network)
    </button>
  </div>
</section>
```

---

### Screen 5: Fast Report Vault (`<5s` Search)

```html
<section class="px-4 py-4 flex flex-col gap-3.5">
  <!-- Search Input -->
  <input type="search" placeholder="Search by marker, date, or lab (e.g., 'Creatinine', 'Oct')" class="w-full px-3 py-2 bg-surface dark:bg-dark-surface border border-outline-strong dark:border-dark-outline-strong rounded-md text-xs text-on-surface dark:text-dark-on-surface placeholder:text-on-surface-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />

  <!-- Filter Chips -->
  <div class="flex flex-wrap gap-1.5">
    <button type="button" class="px-2.5 py-1 rounded-md bg-primary dark:bg-dark-primary text-on-primary dark:text-dark-on-primary font-label text-[11px] font-semibold">All</button>
    <button type="button" class="px-2.5 py-1 rounded-md bg-surface dark:bg-dark-surface border border-outline dark:border-dark-outline text-on-surface-muted font-label text-[11px] font-semibold">KFT</button>
    <button type="button" class="px-2.5 py-1 rounded-md bg-surface dark:bg-dark-surface border border-outline dark:border-dark-outline text-on-surface-muted font-label text-[11px] font-semibold">CBC</button>
    <button type="button" class="px-2.5 py-1 rounded-md bg-surface dark:bg-dark-surface border border-outline dark:border-dark-outline text-on-surface-muted font-label text-[11px] font-semibold">AIIMS Lab</button>
    <button type="button" class="px-2.5 py-1 rounded-md bg-surface dark:bg-dark-surface border border-outline dark:border-dark-outline text-on-surface-muted font-label text-[11px] font-semibold">Lal PathLabs</button>
  </div>

  <!-- Vault Result Cards -->
  <div class="flex flex-col gap-2">
    <div class="bg-surface dark:bg-dark-surface border border-outline dark:border-dark-outline rounded-lg p-2.5 flex flex-col gap-1.5">
      <span class="text-xs font-semibold text-on-surface dark:text-dark-on-surface">12 Nov 2026 – Lal PathLabs (KFT + CBC)</span>
      <p class="font-mono text-[11px] text-on-surface-muted tabular-nums">Creatinine: 10.0 | Urea: 118 | K+: 5.1 | Hb: 9.4</p>
      <div class="flex items-center gap-2 pt-0.5">
        <button type="button" class="px-2.5 py-1 bg-primary-tint dark:bg-dark-primary-tint text-on-primary-tint dark:text-dark-on-primary-tint rounded font-label text-[11px] font-semibold">View Values</button>
        <button type="button" class="px-2.5 py-1 bg-background dark:bg-dark-background border border-outline dark:border-dark-outline text-on-surface dark:text-dark-on-surface rounded font-label text-[11px] font-semibold">Export</button>
      </div>
    </div>
  </div>
</section>
```
````[cite: 1, 2, 4]