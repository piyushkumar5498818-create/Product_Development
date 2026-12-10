'use client';

import React, { useState } from 'react';
import { Check, X, AlertTriangle } from 'lucide-react';
import {
  BIOMARKER_CATALOG,
  computeFlag,
  type BiomarkerKey,
  type LabReport,
  type LabSource,
  type PanelType,
} from '@/types/lab';

interface VerificationViewProps {
  draft: LabReport;
  onConfirm: (report: LabReport) => void;
  onCancel: () => void;
}

const LAB_SOURCES: LabSource[] = ['Lal PathLabs', 'AIIMS Lab', 'SRL', 'Hospital Lab', 'Other'];
const PANELS: PanelType[] = ['KFT', 'CBC', 'Mixed'];

export function VerificationView({ draft, onConfirm, onCancel }: VerificationViewProps) {
  const [report, setReport] = useState<LabReport>(draft);

  const updateValue = (key: BiomarkerKey, raw: string) => {
    const parsed = raw.trim() === '' ? null : Number.parseFloat(raw);
    const cleanVal = parsed !== null && Number.isNaN(parsed) ? null : parsed;
    setReport((prev) => ({
      ...prev,
      readings: {
        ...prev.readings,
        [key]: {
          ...prev.readings[key],
          value: cleanVal,
          flag: computeFlag(key, cleanVal),
        },
      },
    }));
  };

  return (
    <section className="border-2 border-[var(--border-primary)] bg-[var(--bg-surface)] p-6 brutal-shadow">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--border-primary)] pb-4 mb-5">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
            EXTRACTED REPORT PREVIEW
          </p>
          <h2 className="font-mono text-lg font-bold">{report.fileName}</h2>
        </div>
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex items-center gap-1 border border-[var(--border-primary)] bg-[var(--bg-surface-alt)] px-3 py-1.5 font-mono text-xs font-semibold uppercase"
        >
          <X className="h-3.5 w-3.5" />
          Discard
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 mb-6">
        <label className="block">
          <span className="block font-mono text-xs font-semibold uppercase tracking-wider mb-1">
            Lab Source
          </span>
          <select
            value={report.labSource}
            onChange={(e) => setReport({ ...report, labSource: e.target.value as LabSource })}
            className="w-full border border-[var(--border-primary)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-sm"
          >
            {LAB_SOURCES.map((src) => (
              <option key={src} value={src}>
                {src}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="block font-mono text-xs font-semibold uppercase tracking-wider mb-1">
            Report Date
          </span>
          <input
            type="date"
            value={report.reportDate}
            onChange={(e) => setReport({ ...report, reportDate: e.target.value })}
            className="w-full border border-[var(--border-primary)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-sm tabular-nums"
          />
        </label>

        <label className="block">
          <span className="block font-mono text-xs font-semibold uppercase tracking-wider mb-1">
            Panel
          </span>
          <select
            value={report.panel}
            onChange={(e) => setReport({ ...report, panel: e.target.value as PanelType })}
            className="w-full border border-[var(--border-primary)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-sm"
          >
            {PANELS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="overflow-x-auto border border-[var(--border-primary)] mb-6">
        <table className="w-full border-collapse font-mono text-sm">
          <thead>
            <tr className="bg-[var(--bg-surface-alt)] border-b border-[var(--border-primary)] text-left text-xs uppercase tracking-wider">
              <th className="px-3 py-2 border-r border-[var(--border-subtle)]">Biomarker</th>
              <th className="px-3 py-2 border-r border-[var(--border-subtle)]">Extracted Value</th>
              <th className="px-3 py-2 border-r border-[var(--border-subtle)]">Ref Range</th>
              <th className="px-3 py-2">Flag</th>
            </tr>
          </thead>
          <tbody>
            {(Object.keys(BIOMARKER_CATALOG) as BiomarkerKey[]).map((key) => {
              const meta = BIOMARKER_CATALOG[key];
              const reading = report.readings[key];
              const flagColor =
                reading.flag === 'HIGH' || reading.flag === 'LOW'
                  ? 'text-[var(--status-error)] font-bold'
                  : reading.flag === 'NORMAL'
                    ? 'text-[var(--status-success)] font-semibold'
                    : 'text-[var(--fg-muted)]';

              return (
                <tr key={key} className="border-b border-[var(--border-subtle)] last:border-b-0">
                  <td className="px-3 py-2 border-r border-[var(--border-subtle)] font-semibold">
                    {meta.label}
                    <span className="ml-2 text-xs text-[var(--fg-muted)]">({meta.unit})</span>
                  </td>
                  <td className="px-3 py-2 border-r border-[var(--border-subtle)]">
                    <input
                      type="number"
                      step="0.01"
                      value={reading.value ?? ''}
                      placeholder="—"
                      onChange={(e) => updateValue(key, e.target.value)}
                      className="w-28 border border-[var(--border-primary)] bg-[var(--bg-canvas)] px-2 py-1 font-mono text-sm tabular-nums"
                    />
                  </td>
                  <td className="px-3 py-2 border-r border-[var(--border-subtle)] text-xs text-[var(--fg-secondary)] tabular-nums">
                    {meta.refText}
                  </td>
                  <td className={`px-3 py-2 text-xs uppercase ${flagColor}`}>
                    {reading.flag === 'HIGH' || reading.flag === 'LOW' ? (
                      <span className="inline-flex items-center gap-1">
                        <AlertTriangle className="h-3.5 w-3.5" />
                        {reading.flag}
                      </span>
                    ) : (
                      reading.flag
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => onConfirm(report)}
          className="inline-flex items-center gap-2 border-2 border-[var(--border-primary)] bg-[var(--bg-inverse)] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[var(--fg-inverse)] transition-transform duration-75 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[var(--accent-primary)] brutal-shadow"
        >
          <Check className="h-4 w-4" />
          Confirm &amp; Add to Timeline
        </button>
      </div>
    </section>
  );
}
