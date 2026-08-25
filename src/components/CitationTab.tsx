import React, { useState } from 'react';
import {
  Quote,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Copy,
  Check,
  BookOpen,
  HelpCircle,
  Layers,
  Sparkles,
} from 'lucide-react';
import { CitationAnalysis, CitationItem, CitationStyle } from '../types';

interface CitationTabProps {
  citation: CitationAnalysis;
  currentStyle: CitationStyle;
  onOpenGuide: () => void;
}

export const CitationTab: React.FC<CitationTabProps> = ({
  citation,
  currentStyle,
  onOpenGuide,
}) => {
  const [copiedBib, setCopiedBib] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopyBib = () => {
    if (!citation.referenceListSuggestions?.length) return;
    navigator.clipboard.writeText(citation.referenceListSuggestions.join('\n\n'));
    setCopiedBib(true);
    setTimeout(() => setCopiedBib(false), 2000);
  };

  const handleCopySingleRef = (ref: string, idx: number) => {
    navigator.clipboard.writeText(ref);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const getStatusBadge = (status: CitationItem['status']) => {
    switch (status) {
      case 'valid':
        return (
          <span className="flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-100">
            <CheckCircle2 className="w-3 h-3" />
            Valid
          </span>
        );
      case 'warning':
        return (
          <span className="flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-100">
            <AlertTriangle className="w-3 h-3" />
            Perlu Penyesuaian
          </span>
        );
      case 'error':
        return (
          <span className="flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-100">
            <AlertCircle className="w-3 h-3" />
            Format Tidak Baku
          </span>
        );
    }
  };

  return (
    <div id="citation-tab-content" className="space-y-6 animate-in fade-in duration-300">
      {/* Top Banner: Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="p-3.5 border border-slate-200 rounded-lg bg-white shadow-2xs">
          <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
            Kepatuhan Sitasi
          </span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold text-slate-900">
              {citation.citationScore}
            </span>
            <span className="text-xs text-slate-400 font-semibold">/100</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">
            Standar {citation.selectedStyle || currentStyle}
          </p>
        </div>

        <div className="p-3.5 border border-slate-200 rounded-lg bg-white shadow-2xs">
          <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
            Sitasi Terdeteksi
          </span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold text-indigo-600">
              {citation.detectedCitations?.length || 0}
            </span>
            <span className="text-xs text-slate-500 font-semibold">Kutipan</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Dalam naskah artikel</p>
        </div>

        <div className="p-3.5 border border-slate-200 rounded-lg bg-white shadow-2xs">
          <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
            Daftar Pustaka
          </span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold text-slate-900">
              {citation.referenceListSuggestions?.length || 0}
            </span>
            <span className="text-xs text-slate-500 font-semibold">Entri</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Siap disalin ke bibliografi</p>
        </div>
      </div>

      {/* Warnings & Missing Elements */}
      {citation.missingElementsWarning && citation.missingElementsWarning.length > 0 && (
        <div className="p-3.5 rounded-lg bg-amber-50/70 border border-amber-200 text-xs">
          <div className="flex items-center gap-1.5 text-amber-900 font-bold mb-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
            <span>Peringatan Kelengkapan Elemen Sitasi:</span>
          </div>
          <ul className="list-disc list-inside space-y-1 text-amber-950 font-normal">
            {citation.missingElementsWarning.map((warn, i) => (
              <li key={i}>{warn}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Detected Citations List */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <span className="w-1 h-4 bg-amber-500 rounded-full" />
            Analisis Sitasi Dalam Teks ({citation.selectedStyle || currentStyle})
          </h3>
          <button
            type="button"
            onClick={onOpenGuide}
            className="flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Pedoman Sitasi</span>
          </button>
        </div>

        {!citation.detectedCitations || citation.detectedCitations.length === 0 ? (
          <div className="py-6 text-center bg-white rounded-lg border border-dashed border-slate-200">
            <HelpCircle className="w-6 h-6 text-slate-400 mx-auto mb-1.5" />
            <p className="text-xs font-semibold text-slate-700">
              Tidak ditemukan sitasi formal dalam draf ini.
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Tambahkan rujukan ilmiah dalam teks seperti (Penulis, Tahun) atau [1].
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {citation.detectedCitations.map((item, idx) => (
              <div
                key={item.id || idx}
                className="p-3.5 rounded-lg border border-slate-200 bg-white shadow-2xs space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-indigo-700">{item.detectedType}</span>
                  {getStatusBadge(item.status)}
                </div>

                {/* Citation Comparison */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded bg-slate-50 border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Kutipan Asli:
                    </span>
                    <code className="text-xs text-slate-800 font-mono block mt-0.5">
                      "{item.originalCitation}"
                    </code>
                  </div>

                  <div className="p-2.5 rounded bg-indigo-50/60 border border-indigo-100">
                    <span className="text-[10px] font-bold text-indigo-700 uppercase tracking-wider block">
                      Format Baku ({citation.selectedStyle || currentStyle}):
                    </span>
                    <code className="text-xs text-indigo-950 font-bold font-mono block mt-0.5">
                      "{item.standardSuggestion}"
                    </code>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  <strong className="text-slate-800 font-semibold">Catatan:</strong> {item.notes}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Generated Reference List Template */}
      {citation.referenceListSuggestions && citation.referenceListSuggestions.length > 0 && (
        <div className="border border-slate-200 rounded-lg bg-white p-4 shadow-2xs space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-indigo-600" />
              Format Entri Daftar Pustaka Rekomendasi ({citation.selectedStyle || currentStyle})
            </h3>
            <button
              type="button"
              onClick={handleCopyBib}
              className="flex items-center gap-1 px-2.5 py-1 rounded border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-medium transition-colors"
            >
              {copiedBib ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-600 font-semibold">Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Salin Semua</span>
                </>
              )}
            </button>
          </div>

          <div className="space-y-2">
            {citation.referenceListSuggestions.map((ref, i) => (
              <div
                key={i}
                className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex items-start justify-between gap-3 text-xs"
              >
                <div className="font-serif leading-relaxed text-slate-800 flex-1">{ref}</div>
                <button
                  type="button"
                  onClick={() => handleCopySingleRef(ref, i)}
                  className="p-1 rounded hover:bg-white text-slate-500 hover:text-slate-900 transition-colors shrink-0"
                  title="Salin entri"
                >
                  {copiedIndex === i ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Style Specific Rules Summary */}
      {citation.styleSpecificRules && citation.styleSpecificRules.length > 0 && (
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-indigo-600" />
            Kaidah Inti Standar {citation.selectedStyle || currentStyle}
          </h4>
          <ul className="list-disc list-inside space-y-1 text-xs text-slate-600 leading-relaxed font-normal">
            {citation.styleSpecificRules.map((rule, idx) => (
              <li key={idx}>{rule}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

