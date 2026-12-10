'use client';

import React, { useMemo, useState } from 'react';
import { Search, Trash2 } from 'lucide-react';
import { BIOMARKER_CATALOG, type BiomarkerKey, type LabReport } from '@/types/lab';

interface ReportVaultProps {
  reports: LabReport[];
  onDeleteReport: (id: string) => void;
}

const FILTER_CHIPS = ['All', 'KFT', 'CBC', 'AIIMS Lab', 'Lal PathLabs'] as const;
type FilterChip = (typeof FILTER_CHIPS)[number];

export function ReportVault({ reports, onDeleteReport }: ReportVaultProps) {
  const [query, setQuery] = useState('');
  const [activeChip, setActiveChip] = useState<FilterChip>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return reports.filter((r) => {
      if (activeChip === 'KFT' || activeChip === 'CBC') {
        if (r.panel !== activeChip && r.panel !== 'Mixed') return false;
      } else if (activeChip === 'AIIMS Lab' || activeChip === 'Lal PathLabs') {
        if (r.labSource !== activeChip) return false;
      }

      if (!q) return true;

      const haystack = [
        r.fileName,
        r.labSource,
        r.reportDate,
        r.panel,
        ...(Object.keys(BIOMARKER_CATALOG) as BiomarkerKey[]).map((k) => {
          const val = r.readings[k]?.value;
          return `${BIOMARKER_CATALOG[k].label} ${val ?? ''}`;
        }),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [reports, query, activeChip]);

  return (
    <section className="no-print border-2 border-[var(--border-primary)] bg-[var(--bg-surface)] p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[var(--border-primary)] pb-4 mb-5">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
            FAST REPORT VAULT (&lt;5S LOOKUP)
          </p>
          <h2 className="font-mono text-lg font-bold">
            Stored Reports ({filtered.length} / {reports.length})
          </h2>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[var(--fg-muted)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search lab, date, creatinine..."
            className="w-full border border-[var(--border-primary)] bg-[var(--bg-canvas)] py-2 pl-9 pr-3 font-mono text-xs"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-5">
        {FILTER_CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => setActiveChip(chip)}
            className={`border border-[var(--border-primary)] px-3 py-1 font-mono text-xs font-semibold uppercase ${
              activeChip === chip
                ? 'bg-[var(--bg-inverse)] text-[var(--fg-inverse)]'
                : 'bg-[var(--bg-surface-alt)] text-[var(--fg-primary)]'
            }`}
          >
            {chip}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 text-center font-mono text-xs text-[var(--fg-secondary)]">
          No matching reports found in local vault.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((r) => (
            <div
              key={r.id}
              className="flex flex-wrap items-center justify-between gap-3 border border-[var(--border-primary)] bg-[var(--bg-canvas)] p-3"
            >
              <div className="font-mono text-xs">
                <div className="font-bold text-sm">
                  {r.reportDate} · {r.labSource}
                  <span className="ml-2 border border-[var(--border-primary)] bg-[var(--bg-surface)] px-1.5 py-0.5 text-[10px] uppercase">
                    {r.panel}
                  </span>
                </div>
                <div className="mt-1 text-[var(--fg-secondary)] tabular-nums">
                  Cr: {r.readings.creatinine.value ?? '—'} · Urea: {r.readings.urea.value ?? '—'} · K+: {r.readings.potassium.value ?? '—'} · Hb: {r.readings.hemoglobin.value ?? '—'} · eGFR: {r.readings.egfr.value ?? '—'}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onDeleteReport(r.id)}
                aria-label={`Delete ${r.fileName}`}
                className="inline-flex items-center gap-1 border border-[var(--border-primary)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-xs font-semibold text-[var(--status-error)] hover:bg-[var(--status-error)] hover:text-[var(--fg-inverse)]"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
