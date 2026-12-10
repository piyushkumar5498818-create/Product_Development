'use client';

import React, { useMemo, useState } from 'react';
import { BIOMARKER_CATALOG, type BiomarkerKey, type LabReport } from '@/types/lab';

interface TrendsViewProps {
  reports: LabReport[];
}

type RangeFilter = '3M' | '6M' | '1Y';

export function TrendsView({ reports }: TrendsViewProps) {
  const [selectedKey, setSelectedKey] = useState<BiomarkerKey>('creatinine');
  const [range, setRange] = useState<RangeFilter>('6M');

  const meta = BIOMARKER_CATALOG[selectedKey];

  const points = useMemo(() => {
    const valid = [...reports]
      .filter((r) => r.readings[selectedKey]?.value !== null)
      .sort((a, b) => a.reportDate.localeCompare(b.reportDate));

    if (valid.length === 0) return [];

    const months = range === '3M' ? 3 : range === '6M' ? 6 : 12;
    const latestDate = new Date(valid[valid.length - 1].reportDate);
    latestDate.setMonth(latestDate.getMonth() - months);
    const cutoffIso = latestDate.toISOString().slice(0, 10);

    return valid
      .filter((r) => r.reportDate >= cutoffIso)
      .map((r) => ({
        id: r.id,
        date: r.reportDate,
        lab: r.labSource,
        value: r.readings[selectedKey].value as number,
        flag: r.readings[selectedKey].flag,
      }));
  }, [reports, selectedKey, range]);

  const chartGeometry = useMemo(() => {
    if (points.length === 0) return null;
    const width = 640;
    const height = 220;
    const padX = 48;
    const padY = 24;

    const values = points.map((p) => p.value);
    const minVal = Math.min(...values, meta.refMin) * 0.85;
    const maxVal = Math.max(...values, meta.refMax) * 1.1;
    const span = maxVal - minVal || 1;

    const coords = points.map((p, idx) => {
      const x =
        points.length === 1
          ? width / 2
          : padX + (idx / (points.length - 1)) * (width - padX * 2);
      const y = height - padY - ((p.value - minVal) / span) * (height - padY * 2);
      return { ...p, x, y };
    });

    const refTop = height - padY - ((meta.refMax - minVal) / span) * (height - padY * 2);
    const refBottom = height - padY - ((meta.refMin - minVal) / span) * (height - padY * 2);

    const polyline = coords.map((c) => `${c.x},${c.y}`).join(' ');
    return { width, height, padX, padY, coords, polyline, refTop, refBottom };
  }, [points, meta]);

  return (
    <section className="border-2 border-[var(--border-primary)] bg-[var(--bg-surface)] p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[var(--border-primary)] pb-4 mb-5">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
            LAB-NORMALIZED MULTI-MONTH TRENDS
          </p>
          <h2 className="font-mono text-lg font-bold">
            {meta.label} ({meta.unit}) — Ref: {meta.refText}
          </h2>
        </div>

        <div className="flex items-center gap-1">
          {(['3M', '6M', '1Y'] as RangeFilter[]).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={`border border-[var(--border-primary)] px-3 py-1 font-mono text-xs font-bold uppercase ${
                range === r
                  ? 'bg-[var(--bg-inverse)] text-[var(--fg-inverse)]'
                  : 'bg-[var(--bg-surface-alt)] text-[var(--fg-primary)]'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-5">
        {(Object.keys(BIOMARKER_CATALOG) as BiomarkerKey[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setSelectedKey(key)}
            className={`border border-[var(--border-primary)] px-3 py-1.5 font-mono text-xs font-semibold uppercase ${
              selectedKey === key
                ? 'bg-[var(--accent-primary)] text-[var(--fg-inverse)]'
                : 'bg-[var(--bg-canvas)] text-[var(--fg-primary)] hover:bg-[var(--bg-surface-alt)]'
            }`}
          >
            {BIOMARKER_CATALOG[key].label}
          </button>
        ))}
      </div>

      {!chartGeometry ? (
        <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-8 text-center font-mono text-xs text-[var(--fg-secondary)]">
          No readings for {meta.label} in the selected {range} window. Upload a PDF or load the sample dataset.
        </div>
      ) : (
        <div className="space-y-5">
          <div className="border border-[var(--border-primary)] bg-[var(--bg-canvas)] p-3 overflow-x-auto">
            <svg
              viewBox={`0 0 ${chartGeometry.width} ${chartGeometry.height}`}
              className="w-full min-w-[480px] h-56"
              role="img"
              aria-label={`${meta.label} trajectory chart`}
            >
              <rect
                x={chartGeometry.padX}
                y={Math.max(0, chartGeometry.refTop)}
                width={chartGeometry.width - chartGeometry.padX * 2}
                height={Math.max(4, chartGeometry.refBottom - chartGeometry.refTop)}
                fill="#E8E8E2"
              />
              <polyline
                fill="none"
                stroke="#0A0A0A"
                strokeWidth="2.5"
                points={chartGeometry.polyline}
              />
              {chartGeometry.coords.map((c) => (
                <g key={c.id}>
                  <rect
                    x={c.x - 4}
                    y={c.y - 4}
                    width="8"
                    height="8"
                    fill={c.flag === 'NORMAL' ? '#008A2E' : '#FF3B00'}
                    stroke="#0A0A0A"
                    strokeWidth="1.5"
                  />
                  <text
                    x={c.x}
                    y={c.y - 10}
                    textAnchor="middle"
                    className="fill-[#0A0A0A] font-mono text-[10px] font-bold"
                  >
                    {c.value}
                  </text>
                  <text
                    x={c.x}
                    y={chartGeometry.height - 6}
                    textAnchor="middle"
                    className="fill-[#4A4A46] font-mono text-[9px]"
                  >
                    {c.date.slice(5)}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className="overflow-x-auto border border-[var(--border-primary)]">
            <table className="w-full border-collapse font-mono text-xs">
              <thead>
                <tr className="bg-[var(--bg-surface-alt)] border-b border-[var(--border-primary)] text-left uppercase">
                  <th className="px-3 py-2 border-r border-[var(--border-subtle)]">Date</th>
                  <th className="px-3 py-2 border-r border-[var(--border-subtle)]">Lab Source</th>
                  <th className="px-3 py-2 border-r border-[var(--border-subtle)] text-right">Value</th>
                  <th className="px-3 py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {points.map((p) => (
                  <tr key={p.id} className="border-b border-[var(--border-subtle)] last:border-b-0">
                    <td className="px-3 py-2 border-r border-[var(--border-subtle)] tabular-nums">{p.date}</td>
                    <td className="px-3 py-2 border-r border-[var(--border-subtle)]">{p.lab}</td>
                    <td className="px-3 py-2 border-r border-[var(--border-subtle)] text-right font-bold tabular-nums">
                      {p.value} {meta.unit}
                    </td>
                    <td
                      className={`px-3 py-2 font-bold ${
                        p.flag === 'NORMAL' ? 'text-[var(--status-success)]' : 'text-[var(--status-error)]'
                      }`}
                    >
                      {p.flag}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
