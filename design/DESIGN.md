# Design System Specification — Neo-Brutalist / Technical Mono

> **Strict Adherence Contract:** Every UI component, page, and layout in this project MUST conform to the tokens, rules, and constraints defined in this document. Deviations, "softening," or generic SaaS styling are prohibited.

---

## 1. Core Aesthetic & Philosophy

- **Model:** Neo-Brutalist / Technical Mono
- **Principles:**
  - **Raw Utility:** Structure is exposed, never hidden behind decorative blurs or gradients.
  - **Sharp Geometry:** Zero rounded corners by default (`0px`).
  - **High-Contrast Legibility:** Stark foreground/background separation; no washed-out grays on gray.
  - **Monospace Authority:** Technical data, labels, metadata, and actions use monospace typography with tabular numerals.
  - **Hard Boundaries:** 1px–2px solid borders define hierarchy instead of drop shadows or glassmorphism.

---

## 2. Color Tokens (Strict Palette)

Use CSS variables / Tailwind theme tokens mapped 1:1 to these exact values. Do not invent intermediate shades.

### Light Mode (Default)
| Token | Hex | Usage |
|---|---|---|
| `--bg-canvas` | `#F4F4F0` | Primary page background (raw off-white/paper) |
| `--bg-surface` | `#FFFFFF` | Cards, panels, inputs, modals |
| `--bg-surface-alt` | `#E8E8E2` | Table headers, zebra rows, secondary containers |
| `--bg-inverse` | `#0A0A0A` | Primary buttons, active tabs, inverted badges |
| `--fg-primary` | `#0A0A0A` | Primary text, headings, icons |
| `--fg-secondary` | `#4A4A46` | Supporting copy, descriptions |
| `--fg-muted` | `#73736D` | Placeholders, timestamps, disabled text |
| `--fg-inverse` | `#F4F4F0` | Text on `--bg-inverse` |
| `--border-primary` | `#0A0A0A` | Structural borders, inputs, active containers |
| `--border-subtle` | `#C8C8C0` | Internal dividers, table gridlines |
| `--accent-primary` | `#FF3B00` | Primary CTA highlight, active indicators, focus rings |
| `--accent-secondary` | `#0055FF` | Links, info states |
| `--status-success` | `#008A2E` | Success text/borders |
| `--status-warning` | `#B86E00` | Warning text/borders |
| `--status-error` | `#D90000` | Error text/borders, destructive actions |

### Dark Mode (Optional / High-Contrast Terminal)
| Token | Hex | Usage |
|---|---|---|
| `--bg-canvas` | `#0A0A0A` | Primary page background |
| `--bg-surface` | `#141414` | Cards, panels, inputs |
| `--bg-surface-alt` | `#1F1F1F` | Table headers, secondary containers |
| `--bg-inverse` | `#F4F4F0` | Primary buttons, active tabs |
| `--fg-primary` | `#F4F4F0` | Primary text |
| `--fg-secondary` | `#A8A8A0` | Supporting copy |
| `--border-primary` | `#F4F4F0` | Structural borders |
| `--border-subtle` | `#2E2E2A` | Internal dividers |
| `--accent-primary` | `#FF4D00` | Primary CTA highlight, focus rings |

---

## 3. Typography

- **Primary / UI / Technical Font:** `'JetBrains Mono'`, `'IBM Plex Mono'`, `ui-monospace`, `SFMono-Regular`, `monospace`
- **Display / Editorial Contrast (Optional for H1/H2 only):** `'Space Grotesk'`, `'Inter'`, `sans-serif` (only when paired with mono metadata)
- **Numeric Style:** `font-variant-numeric: tabular-nums;` on all numbers, prices, dates, IDs, and metrics.

### Type Scale
| Role | Size | Weight | Line Height | Tracking | Case |
|---|---|---|---|---|---|
| `display` | `2.25rem` (36px) | `700` | `1.1` | `-0.02em` | Sentence |
| `h1` | `1.5rem` (24px) | `700` | `1.2` | `-0.01em` | Sentence |
| `h2` | `1.125rem` (18px) | `700` | `1.3` | `0` | Sentence |
| `label` | `0.75rem` (12px) | `600` | `1.2` | `0.08em` | `UPPERCASE` |
| `body` | `0.875rem` (14px) | `400` | `1.5` | `0` | Sentence |
| `caption` | `0.75rem` (12px) | `400` | `1.4` | `0.02em` | Sentence |

---

## 4. Layout, Spacing & Borders

- **Spacing Unit:** Strict `4px` base grid (`4, 8, 12, 16, 24, 32, 48, 64`).
- **Border Radius:** `0px` everywhere. No `rounded-md`, `rounded-lg`, or `rounded-full` (except explicit status indicator dots if `4px` square or `2px`).
- **Borders:**
  - Primary containers & inputs: `1px solid var(--border-primary)` or `2px solid var(--border-primary)`.
  - Dividers: `1px solid var(--border-subtle)`.
- **Elevation / Shadows:**
  - **No soft/blurred shadows** (`box-shadow: 0 4px 20px ...` is banned).
  - Hard offset shadow allowed ONLY for interactive/elevated elements (buttons, modals, popovers):
    `box-shadow: 4px 4px 0px var(--border-primary);`

---

## 5. Component Rules

- **Buttons:**
  - Sharp `0px` corners, `1px` or `2px` solid border.
  - Uppercase monospace label (`12px`, `tracking: 0.08em`, `font-weight: 600`).
  - Hover state: instant background/foreground inversion or `translate(-2px, -2px)` with `4px 4px 0px` hard shadow.
  - Active state: `translate(0, 0)` with `0px` shadow.
- **Inputs & Forms:**
  - `0px` radius, `1px solid var(--border-primary)`, `bg-surface`.
  - Focus state: `outline: 2px solid var(--accent-primary); outline-offset: 2px;` (never remove focus outlines).
  - Labels sit above inputs in `UPPERCASE` `12px` mono.
- **Cards & Panels:**
  - `1px solid var(--border-primary)` with `0px` radius.
  - Optional header bar separated by `1px solid var(--border-primary)` and `bg-surface-alt`.
- **Tables & Data:**
  - Exposed `1px` gridlines (`var(--border-subtle)`).
  - Dense padding (`8px 12px`), `tabular-nums`, left-aligned text, right-aligned numbers.

---

## 6. Motion & Interaction

- **Duration:** `0ms` to `100ms` max. Instantaneous, mechanical feel.
- **Easing:** `linear` or `steps(2)`. No bouncy springs or `cubic-bezier` floaty transitions.

---

## 7. Anti-Sloppification Checklist (Prohibited Patterns)

The following are **strictly forbidden** in this codebase:
- [ ] No `border-radius > 0px` on cards, buttons, inputs, or modals.
- [ ] No `backdrop-filter: blur(...)` or glassmorphism.
- [ ] No linear/radial gradients on backgrounds or buttons.
- [ ] No soft/blurred `box-shadow`s.
- [ ] No generic SaaS pastel badges or pill-shaped tags.
- [ ] No unstyled default browser scrollbars or unaligned grid gaps.
- [ ] No decorative illustrations or stock-style hero blobs.
