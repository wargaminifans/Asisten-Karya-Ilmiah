import React, { useState } from 'react';
import {
  SpellCheck,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  Sparkles,
  SlidersHorizontal,
  RefreshCw,
} from 'lucide-react';
import { GrammarAnalysis, GrammarIssue } from '../types';

interface GrammarTabProps {
  grammar: GrammarAnalysis;
  onApplyPolishedText: (text: string) => void;
}

export const GrammarTab: React.FC<GrammarTabProps> = ({ grammar, onApplyPolishedText }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [appliedDraft, setAppliedDraft] = useState(false);

  const categories = [
    'Semua',
    'Tata Bahasa',
    'Diksi Akademis',
    'Ejaan & Tanda Baca',
    'Kalimat Pasif/Aktif',
    'Efektivitas Kalimat',
  ];

  const filteredIssues =
    selectedCategory === 'Semua'
      ? grammar.issues
      : grammar.issues.filter((issue) => issue.category === selectedCategory);

  const handleCopyDraft = () => {
    navigator.clipboard.writeText(grammar.fullPolishedText);
    setCopiedDraft(true);
    setTimeout(() => setCopiedDraft(false), 2000);
  };

  const handleApplyDraft = () => {
    onApplyPolishedText(grammar.fullPolishedText);
    setAppliedDraft(true);
    setTimeout(() => setAppliedDraft(false), 2000);
  };

  return (
    <div id="grammar-tab-content" className="space-y-6 animate-in fade-in duration-300">
      {/* Metrics Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="p-3.5 border border-slate-200 rounded-lg bg-white shadow-2xs">
          <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
            Skor Tata Bahasa
          </span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold text-slate-900">{grammar.grammarScore}</span>
            <span className="text-xs text-slate-400 font-semibold">/100</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Kesesuaian PUEBI / Register</p>
        </div>

        <div className="p-3.5 border border-slate-200 rounded-lg bg-white shadow-2xs">
          <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
            Tingkat Formalitas
          </span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold text-indigo-600">{grammar.formalityScore}</span>
            <span className="text-xs text-slate-400 font-semibold">/100</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Kepadatan nada objektif</p>
        </div>

        <div className="p-3.5 border border-slate-200 rounded-lg bg-white shadow-2xs">
          <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
            Poin Perbaikan
          </span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold text-slate-900">{grammar.issues.length}</span>
            <span className="text-xs text-slate-500 font-semibold">Item</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">
            {grammar.issues.filter((i) => i.severity === 'Kritis').length} kritis, sisanya saran
          </p>
        </div>
      </div>

      {/* General Feedback Box */}
      <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
        <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
          <SpellCheck className="w-3.5 h-3.5 text-indigo-600" />
          Evaluasi Linguistik
        </h4>
        <p className="text-xs text-slate-700 leading-relaxed font-normal">
          {grammar.generalFeedback}
        </p>
      </div>

      {/* Line-by-line Issues Filter & List */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-3">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <span className="w-1 h-4 bg-emerald-500 rounded-full" />
            Daftar Perbaikan Tata Bahasa & Diksi ({filteredIssues.length})
          </h3>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center gap-1">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs px-2.5 py-0.5 rounded-md border transition-all ${
                  selectedCategory === cat
                    ? 'bg-slate-900 text-white border-slate-900 font-semibold shadow-2xs'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filteredIssues.length === 0 ? (
          <div className="py-6 text-center bg-white rounded-lg border border-dashed border-slate-200">
            <CheckCircle2 className="w-6 h-6 text-emerald-500 mx-auto mb-1.5" />
            <p className="text-xs font-semibold text-slate-700">
              Tidak ada masalah tata bahasa dalam kategori ini.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredIssues.map((issue) => (
              <div
                key={issue.id}
                className="p-3.5 rounded-lg border border-slate-200 bg-white shadow-2xs space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-indigo-700">
                    {issue.category}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 uppercase">
                    {issue.severity}
                  </span>
                </div>

                {/* Phrase Comparison */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded bg-rose-50/50 border border-rose-100">
                    <span className="text-[10px] font-bold text-rose-600 uppercase tracking-wider block">
                      Teks Asli:
                    </span>
                    <p className="text-rose-950 line-through font-mono mt-0.5">
                      "{issue.originalPhrase}"
                    </p>
                  </div>

                  <div className="p-2.5 rounded bg-emerald-50/50 border border-emerald-100">
                    <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider block">
                      Rekomendasi Baku:
                    </span>
                    <p className="text-emerald-950 font-bold font-mono mt-0.5">
                      "{issue.suggestedPhrase}"
                    </p>
                  </div>
                </div>

                {/* Explanation */}
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  <strong className="text-slate-800 font-semibold">Kaidah:</strong>{' '}
                  {issue.explanation}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Full Polished Draft Preview */}
      <div className="border border-slate-200 rounded-lg bg-white p-4 shadow-2xs space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            Naskah Hasil Penyuntingan Penuh
          </h3>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleApplyDraft}
              className="flex items-center gap-1 px-2.5 py-1 rounded bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-semibold transition-colors"
            >
              {appliedDraft ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Diterapkan</span>
                </>
              ) : (
                <>
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Gunakan di Editor</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleCopyDraft}
              className="flex items-center gap-1 px-2.5 py-1 rounded border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-medium transition-colors"
            >
              {copiedDraft ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-600 font-semibold">Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Salin</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-normal">
          {grammar.fullPolishedText}
        </div>
      </div>
    </div>
  );
};

