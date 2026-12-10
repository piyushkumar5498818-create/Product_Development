'use client';

import React, { useEffect, useState } from 'react';
import { Dropzone } from '@/components/Dropzone';
import { OpdSummary } from '@/components/OpdSummary';
import { ReportVault } from '@/components/ReportVault';
import { TrendsView } from '@/components/TrendsView';
import { VerificationView } from '@/components/VerificationView';
import { deleteReport, getAllReports, saveManyReports, saveReport } from '@/lib/db';
import { parseLabPdf } from '@/lib/pdf-parser';
import { SAMPLE_REPORTS } from '@/lib/sample-data';
import type { LabReport } from '@/types/lab';

export default function HomePage() {
  const [reports, setReports] = useState<LabReport[]>([]);
  const [draftReport, setDraftReport] = useState<LabReport | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    getAllReports()
      .then(setReports)
      .catch(() => setStatusMessage('IndexedDB unavailable in this browser.'));
  }, []);

  const handleLoadSampleData = async () => {
    await saveManyReports(SAMPLE_REPORTS);
    const updated = await getAllReports();
    setReports(updated);
    setStatusMessage(`Loaded ${SAMPLE_REPORTS.length} sample reports into local IndexedDB.`);
  };

  const handleFileSelected = async (file: File) => {
    setIsProcessing(true);
    setStatusMessage(null);
    try {
      const parsed = await parseLabPdf(file);
      setDraftReport(parsed);
    } catch (err) {
      const detail = err instanceof Error ? err.message : 'Unknown error';
      setStatusMessage(`Could not parse "${file.name}": ${detail}`);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleConfirmDraft = async (confirmed: LabReport) => {
    await saveReport(confirmed);
    const updated = await getAllReports();
    setReports(updated);
    setDraftReport(null);
    setStatusMessage(`Saved "${confirmed.fileName}" (${confirmed.labSource}) to local IndexedDB.`);
  };

  const handleDeleteReport = async (id: string) => {
    await deleteReport(id);
    const updated = await getAllReports();
    setReports(updated);
    setStatusMessage('Removed report from local IndexedDB.');
  };

  return (
    <main className="min-h-screen bg-[var(--bg-canvas)] text-[var(--fg-primary)] px-4 py-8 md:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="border-2 border-[var(--border-primary)] bg-[var(--bg-surface)] p-6 brutal-shadow">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
                VITALSLENS // LOCAL-FIRST CKD LAB VAULT
              </p>
              <h1 className="mt-1 font-mono text-2xl font-bold tracking-tight">
                Multi-Lab Trajectory &amp; 1-Page OPD Summary
              </h1>
            </div>
            <div className="border border-[var(--border-primary)] bg-[var(--bg-surface-alt)] px-3 py-1.5 font-mono text-xs font-semibold uppercase">
              NO LOGIN · 100% ON-DEVICE
            </div>
          </div>
        </header>

        <Dropzone
          onFileSelected={handleFileSelected}
          onLoadSampleData={handleLoadSampleData}
          isProcessing={isProcessing}
          reportCount={reports.length}
        />

        {draftReport && (
          <VerificationView
            draft={draftReport}
            onConfirm={handleConfirmDraft}
            onCancel={() => setDraftReport(null)}
          />
        )}

        {statusMessage && (
          <div className="border border-[var(--border-primary)] bg-[var(--bg-surface)] px-4 py-3 font-mono text-xs">
            {statusMessage}
          </div>
        )}

        <TrendsView reports={reports} />

        <OpdSummary reports={reports} />

        <ReportVault reports={reports} onDeleteReport={handleDeleteReport} />
      </div>
    </main>
  );
}
