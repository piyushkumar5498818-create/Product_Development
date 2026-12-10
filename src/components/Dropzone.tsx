'use client';

import React, { useRef, useState } from 'react';
import { Upload, FileText, Database, ShieldCheck } from 'lucide-react';

interface DropzoneProps {
  onFileSelected: (file: File) => void;
  onLoadSampleData: () => void;
  isProcessing?: boolean;
  reportCount: number;
}

export function Dropzone({
  onFileSelected,
  onLoadSampleData,
  isProcessing = false,
  reportCount,
}: DropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setError('ONLY DIGITAL PDF FILES (.PDF) ARE SUPPORTED.');
      return;
    }
    setError(null);
    onFileSelected(file);
  };

  return (
    <section className="border-2 border-[var(--border-primary)] bg-[var(--bg-surface)] p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4 mb-5">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-[var(--status-success)]" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider">
            0 BYTES CLOUD · OFFLINE READY · INDEXEDDB ({reportCount} REPORTS)
          </span>
        </div>
        <button
          type="button"
          onClick={onLoadSampleData}
          disabled={isProcessing}
          className="inline-flex items-center gap-2 border border-[var(--border-primary)] bg-[var(--bg-surface-alt)] px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--fg-primary)] transition-transform duration-75 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[var(--bg-inverse)] hover:text-[var(--fg-inverse)] brutal-shadow disabled:opacity-50"
        >
          <Database className="h-3.5 w-3.5" />
          Load Sample Demo Dataset
        </button>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFile(e.dataTransfer.files?.[0]);
        }}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        className={`cursor-pointer border-2 border-dashed p-8 text-center transition-colors duration-75 ${
          isDragging
            ? 'border-[var(--accent-primary)] bg-[var(--bg-surface-alt)]'
            : 'border-[var(--border-primary)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-surface-alt)]'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="hidden"
          onChange={(e) => {
            handleFile(e.target.files?.[0]);
            e.target.value = '';
          }}
        />
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center border border-[var(--border-primary)] bg-[var(--bg-surface)]">
          {isProcessing ? (
            <FileText className="h-6 w-6 animate-pulse text-[var(--accent-primary)]" />
          ) : (
            <Upload className="h-6 w-6 text-[var(--fg-primary)]" />
          )}
        </div>
        <p className="font-mono text-sm font-bold uppercase tracking-wider text-[var(--fg-primary)]">
          {isProcessing ? 'PARSING PDF LOCALLY...' : '+ UPLOAD LAB PDF (LAL PATHLABS / AIIMS / SRL)'}
        </p>
        <p className="mt-1 font-mono text-xs text-[var(--fg-secondary)]">
          Drag & drop or tap to select a digital lab report. Processed 100% on-device.
        </p>
      </div>

      {error && (
        <p className="mt-3 border border-[var(--status-error)] bg-[var(--bg-surface-alt)] px-3 py-2 font-mono text-xs font-semibold text-[var(--status-error)]">
          {error}
        </p>
      )}
    </section>
  );
}
