import React, { useState } from 'react';
import {
  X,
  Printer,
  Download,
  Copy,
  Check,
  FileText,
  BookOpen,
  Award,
  SpellCheck,
  Quote,
  Sparkles,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { AcademicAnalysisResponse, CitationStyle } from '../types';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: AcademicAnalysisResponse;
  originalText: string;
  citationStyle: CitationStyle;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  data,
  originalText,
  citationStyle,
}) => {
  const [copiedMd, setCopiedMd] = useState(false);

  if (!isOpen) return null;

  const generateMarkdownReport = () => {
    let md = `# Laporan Analisis Penulisan Karya Ilmiah - CendekiaAI\n`;
    md += `Tanggal Analisis: ${new Date(data.timestamp).toLocaleString('id-ID')}\n`;
    md += `Bidang Kajian: ${data.academicField}\n`;
    md += `Standar Sitasi: ${citationStyle}\n`;
    md += `Jumlah Kata: ${data.wordCount} kata (${data.charCount} karakter)\n\n`;

    if (data.summary) {
      md += `## 1. RANGKUMAN POIN PENTING & STRUKTUR NASKAH\n\n`;
      md += `**Indeks Kejelasan Naskah:** ${data.summary.clarityScore}/100\n`;
      md += `*Evaluasi:* ${data.summary.clarityRationale}\n\n`;
      md += `### Ringkasan Eksekutif\n${data.summary.executiveSummary}\n\n`;

      md += `### Dekomposisi Poin Ilmiah:\n`;
      data.summary.structuredPoints.forEach((p) => {
        md += `- **[${p.category}] (${p.importance})**: ${p.description}\n`;
      });
      md += `\n`;

      if (data.summary.keyFindings?.length) {
        md += `### Temuan Kunci:\n`;
        data.summary.keyFindings.forEach((f, i) => {
          md += `${i + 1}. ${f}\n`;
        });
        md += `\n`;
      }

      md += `**Kata Kunci Rekomendasi:** ${data.summary.recommendedKeywords.join(', ')}\n\n`;
    }

    if (data.grammar) {
      md += `## 2. EVALUASI TATA BAHASA AKADEMIS & PUEBI\n\n`;
      md += `**Skor Tata Bahasa:** ${data.grammar.grammarScore}/100 | **Formalitas:** ${data.grammar.formalityScore}/100\n\n`;
      md += `*Catatan Linguistik:* ${data.grammar.generalFeedback}\n\n`;

      md += `### Daftar Perbaikan:\n`;
      data.grammar.issues.forEach((issue, idx) => {
        md += `${idx + 1}. **[${issue.category} - ${issue.severity}]**\n`;
        md += `   - Teks Asli: \`${issue.originalPhrase}\`\n`;
        md += `   - Rekomendasi: \`${issue.suggestedPhrase}\`\n`;
        md += `   - Kaidah: ${issue.explanation}\n`;
      });
      md += `\n`;

      md += `### Naskah Hasil Penyuntingan Baku:\n\`\`\`text\n${data.grammar.fullPolishedText}\n\`\`\`\n\n`;
    }

    if (data.citation) {
      md += `## 3. ANALISIS STRUKTUR SITASI (${citationStyle})\n\n`;
      md += `**Kepatuhan Sitasi:** ${data.citation.citationScore}/100\n\n`;

      if (data.citation.detectedCitations?.length) {
        md += `### Sitasi dalam Teks:\n`;
        data.citation.detectedCitations.forEach((cit, idx) => {
          md += `${idx + 1}. **${cit.detectedType}** (${cit.status.toUpperCase()})\n`;
          md += `   - Asli: \`${cit.originalCitation}\`\n`;
          md += `   - Format Baku: \`${cit.standardSuggestion}\`\n`;
          md += `   - Catatan: ${cit.notes}\n`;
        });
        md += `\n`;
      }

      if (data.citation.referenceListSuggestions?.length) {
        md += `### Format Entri Daftar Pustaka Rekomendasi:\n`;
        data.citation.referenceListSuggestions.forEach((ref) => {
          md += `- ${ref}\n`;
        });
        md += `\n`;
      }
    }

    return md;
  };

  const handleCopyMarkdown = () => {
    const md = generateMarkdownReport();
    navigator.clipboard.writeText(md);
    setCopiedMd(true);
    confetti({ particleCount: 30, spread: 60, origin: { y: 0.8 } });
    setTimeout(() => setCopiedMd(false), 2000);
  };

  const handleDownloadFile = (ext: 'md' | 'txt') => {
    const content = generateMarkdownReport();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Laporan_Analisis_Ilmiah_${new Date().toISOString().slice(0, 10)}.${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    confetti({ particleCount: 40, spread: 70, origin: { y: 0.8 } });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      id="export-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="export-modal-card"
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-slate-200 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-indigo-400" />
            <h2 className="text-base font-bold">Ekspor Laporan Analisis Ilmiah</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Report Preview */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-800 print:p-0">
          {/* Metadata banner */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div>
              <span className="text-slate-400 block font-medium">Bidang Kajian:</span>
              <strong className="text-slate-800 font-bold">{data.academicField}</strong>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">Standar Sitasi:</span>
              <strong className="text-slate-800 font-bold">{citationStyle}</strong>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">Statistik Naskah:</span>
              <strong className="text-slate-800 font-bold">
                {data.wordCount} Kata / {data.charCount} Karakter
              </strong>
            </div>
          </div>

          {/* Section 1: Summary */}
          {data.summary && (
            <div className="border border-slate-200 rounded-xl p-4 bg-white space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-indigo-600" />
                  1. Rangkuman Poin Penting
                </h3>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">
                  Kejelasan: {data.summary.clarityScore}/100
                </span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed bg-indigo-50/40 p-3 rounded-lg border border-indigo-100">
                {data.summary.executiveSummary}
              </p>
            </div>
          )}

          {/* Section 2: Grammar */}
          {data.grammar && (
            <div className="border border-slate-200 rounded-xl p-4 bg-white space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <SpellCheck className="w-4 h-4 text-emerald-600" />
                  2. Tata Bahasa & Diksi Baku
                </h3>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700">
                  Skor: {data.grammar.grammarScore}/100
                </span>
              </div>
              <p className="text-xs text-slate-600 font-normal">{data.grammar.generalFeedback}</p>
              <div className="p-3 bg-slate-50 rounded-lg text-xs text-slate-800 border border-slate-200 leading-relaxed font-normal">
                {data.grammar.fullPolishedText}
              </div>
            </div>
          )}

          {/* Section 3: Citation */}
          {data.citation && (
            <div className="border border-slate-200 rounded-xl p-4 bg-white space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Quote className="w-4 h-4 text-amber-600" />
                  3. Kepatuhan Format Sitasi ({citationStyle})
                </h3>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-amber-50 text-amber-700">
                  Kepatuhan: {data.citation.citationScore}/100
                </span>
              </div>
              <p className="text-xs text-slate-600">
                {data.citation.detectedCitations?.length || 0} sitasi terdeteksi dalam draf.
              </p>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-800 text-xs font-semibold border border-slate-200 shadow-2xs transition-colors"
            >
              {copiedMd ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Tersalin Markdown</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Salin Markdown</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleDownloadFile('md')}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-800 text-xs font-semibold border border-slate-200 shadow-2xs transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Unduh .MD</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-xs transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cetak / Simpan PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
