import {
  BIOMARKER_CATALOG,
  computeFlag,
  type BiomarkerKey,
  type BiomarkerReading,
  type LabReport,
  type LabSource,
} from '@/types/lab';

function detectLabSource(text: string): LabSource {
  const lower = text.toLowerCase();
  if (lower.includes('lal path') || lower.includes('dr. lal')) return 'Lal PathLabs';
  if (lower.includes('aiims')) return 'AIIMS Lab';
  if (lower.includes('srl')) return 'SRL';
  if (lower.includes('hospital')) return 'Hospital Lab';
  return 'Other';
}

function detectDate(text: string): string {
  const isoMatch = text.match(/\b(20\d{2})[-/](\d{1,2})[-/](\d{1,2})\b/);
  if (isoMatch) {
    const [, y, m, d] = isoMatch;
    return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
  }
  const dmyMatch = text.match(/\b(\d{1,2})[-/](\d{1,2})[-/](20\d{2})\b/);
  if (dmyMatch) {
    const [, d, m, y] = dmyMatch;
    return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
  }
  return new Date().toISOString().slice(0, 10);
}

function extractNumber(text: string, patterns: RegExp[]): number | null {
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match && match[1]) {
      const parsed = Number.parseFloat(match[1]);
      if (!Number.isNaN(parsed)) return parsed;
    }
  }
  return null;
}

export async function parseLabPdf(file: File): Promise<LabReport> {
  const pdfjs = await import('pdfjs-dist');
  pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

  const buffer = await file.arrayBuffer();
  const pdf = await pdfjs.getDocument({ data: buffer }).promise;

  let fullText = '';
  const maxPages = Math.min(pdf.numPages, 5);
  for (let i = 1; i <= maxPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const pageText = content.items
      .map((item) => ('str' in item ? item.str : ''))
      .join(' ');
    fullText += ` ${pageText}`;
  }

  const creatinineVal = extractNumber(fullText, [
    /(?:serum\s*)?creatinine[^\d]{0,25}(\d+(?:\.\d+)?)/i,
  ]);
  const ureaVal = extractNumber(fullText, [
    /(?:blood\s*)?urea(?:\s*nitrogen)?[^\d]{0,25}(\d+(?:\.\d+)?)/i,
  ]);
  const potassiumVal = extractNumber(fullText, [
    /potassium(?:\s*\(k\+?\))?[^\d]{0,25}(\d+(?:\.\d+)?)/i,
    /\bk\+\s*[:\-]?\s*(\d+(?:\.\d+)?)/i,
  ]);
  const hemoglobinVal = extractNumber(fullText, [
    /h(?:a)?emoglobin(?:\s*\(hb\))?[^\d]{0,25}(\d+(?:\.\d+)?)/i,
    /\bhb\b[^\d]{0,20}(\d+(?:\.\d+)?)/i,
  ]);
  const egfrVal = extractNumber(fullText, [
    /\begfr\b[^\d]{0,25}(\d+(?:\.\d+)?)/i,
  ]);

  const rawValues: Record<BiomarkerKey, number | null> = {
    creatinine: creatinineVal,
    urea: ureaVal,
    potassium: potassiumVal,
    hemoglobin: hemoglobinVal,
    egfr: egfrVal,
  };

  const readings = (Object.keys(BIOMARKER_CATALOG) as BiomarkerKey[]).reduce(
    (acc, key) => {
      const value = rawValues[key];
      acc[key] = {
        key,
        value,
        unit: BIOMARKER_CATALOG[key].unit,
        flag: computeFlag(key, value),
      };
      return acc;
    },
    {} as Record<BiomarkerKey, BiomarkerReading>
  );

  return {
    id: `rep-${Date.now()}`,
    fileName: file.name,
    labSource: detectLabSource(fullText),
    reportDate: detectDate(fullText),
    panel: 'Mixed',
    readings,
    createdAt: new Date().toISOString(),
    rawTextSnippet: fullText.trim().slice(0, 400),
  };
}
