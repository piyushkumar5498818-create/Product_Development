'use client';

import React from 'react';
import { Printer } from 'lucide-react';
import { BIOMARKER_CATALOG, type BiomarkerKey, type LabReport } from '@/types/lab';

interface OpdSummaryProps {
  reports: LabReport[];
}

export function OpdSummary({ reports }: OpdSummaryProps) {
  const columns = [...reports]
    .sort((a, b) => a.reportDate.localeCompare(b.reportDate))
    .slice(-6);

  return (
    <section className="border-2 border-[var(--border-primary)] bg-[var(--bg-surface)] p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[var(--border-primary)] pb-4 mb-5">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
            NEPHROLOGY OPD CONSULTATION SHEET
          </p>
          <h2 className="font-mono text-lg font-bold">
            1-Page Longitudinal Lab Matrix ({columns.length} Reports)
          </h2>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          disabled={columns.length === 0}
          className="no-print inline-flex items-center gap-2 border-2 border-[var(--border-primary)] bg-[var(--bg-inverse)] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--fg-inverse)] transition-transform duration-75 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[var(--accent-primary)] brutal-shadow disabled:opacity-40"
        >
          <Printer className="h-4 w-4" />
          Generate 1-Page OPD Summary
        </button>
      </div>

      {columns.length === 0 ? (
        <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 text-center font-mono text-xs text-[var(--fg-secondary)]">
          Add at least 1 report to generate the printable OPD summary.
        </div>
      ) : (
        <div className="overflow-x-auto border border-[var(--border-primary)]">
          <table className="w-full border-collapse font-mono text-xs">
            <thead>
              <tr className="bg-[var(--bg-surface-alt)] border-b-2 border-[var(--border-primary)] text-left uppercase">
                <th className="px-3 py-2 border-r border-[var(--border-primary)]">Biomarker (Ref)</th>
                {columns.map((col) => (
                  <th
                    key={col.id}
                    className="px-3 py-2 border-r border-[var(--border-subtle)] last:border-r-0 text-right tabular-nums"
                  >
                    <div>{col.reportDate}</div>
                    <div className="text-[10px] font-normal text-[var(--fg-secondary)]">{col.labSource}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(Object.keys(BIOMARKER_CATALOG) as BiomarkerKey[]).map((key) => {
                const meta = BIOMARKER_CATALOG[key];
                return (
                  <tr key={key} className="border-b border-[var(--border-subtle)] last:border-b-0">
                    <td className="px-3 py-2 border-r border-[var(--border-primary)] font-semibold">
                      <div>{meta.label}</div>
                      <div className="text-[10px] font-normal text-[var(--fg-muted)]">
                        {meta.refText}
                      </div>
                    </td>
                    {columns.map((col) => {
                      const reading = col.readings[key];
                      const isAbnormal = reading?.flag === 'HIGH' || reading?.flag === 'LOW';
                      return (
                        <td
                          key={col.id}
                          className={`px-3 py-2 border-r border-[var(--border-subtle)] last:border-r-0 text-right tabular-nums ${
                            isAbnormal ? 'font-bold text-[var(--status-error)]' : ''
                          }`}
                        >
                          {reading?.value !== null && reading?.value !== undefined ? (
                            <>
                              {reading.value}
                              {isAbnormal && (
                                <span className="ml-1 text-[10px] uppercase">[{reading.flag[0]}]</span>
                              )}
                            </>
                          ) : (
                            '—'
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
