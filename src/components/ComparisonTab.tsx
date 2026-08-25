import React, { useState } from 'react';
import {
  GitCompare,
  Copy,
  Check,
  RefreshCw,
  Sparkles,
  Columns2,
  Rows2,
} from 'lucide-react';
import { GrammarAnalysis } from '../types';

interface ComparisonTabProps {
  originalText: string;
  grammar?: GrammarAnalysis;
  onApplyRevised: (text: string) => void;
}

export const ComparisonTab: React.FC<ComparisonTabProps> = ({
  originalText,
  grammar,
  onApplyRevised,
}) => {
  const [viewMode, setViewMode] = useState<'sideBySide' | 'stacked'>('sideBySide');
  const [copied, setCopied] = useState(false);
  const [applied, setApplied] = useState(false);

  const revisedText = grammar?.fullPolishedText || originalText;

  const origWords = originalText.trim().split(/\s+/).filter(Boolean).length;
  const revWords = revisedText.trim().split(/\s+/).filter(Boolean).length;
  const wordDiff = revWords - origWords;

  const handleCopy = () => {
    navigator.clipboard.writeText(revisedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleApply = () => {
    onApplyRevised(revisedText);
    setApplied(true);
    setTimeout(() => setApplied(false), 2000);
  };

  return (
    <div id="comparison-tab-content" className="space-y-6 animate-in fade-in duration-300">
      {/* Top Banner with Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <span className="w-1 h-4 bg-indigo-600 rounded-full" />
          Komparasi Naskah (Asli vs Baku)
        </h3>

        <div className="flex flex-wrap items-center gap-2">
          {/* View Mode Toggle */}
          <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200">
            <button
              type="button"
              onClick={() => setViewMode('sideBySide')}
              className={`px-2 py-1 rounded text-xs font-semibold flex items-center gap-1 transition-colors ${
                viewMode === 'sideBySide'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Columns2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Berdampingan</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('stacked')}
              className={`px-2 py-1 rounded text-xs font-semibold flex items-center gap-1 transition-colors ${
                viewMode === 'stacked'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Rows2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Bertumpuk</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleApply}
            className="flex items-center gap-1 px-2.5 py-1 rounded bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-semibold transition-colors"
          >
            {applied ? (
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
            onClick={handleCopy}
            className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-2xs transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>Tersalin</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Salin Revisi</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Metric comparison cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3 border border-slate-200 rounded-lg bg-white shadow-2xs">
          <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
            Kata Asli
          </span>
          <span className="text-xl font-extrabold text-slate-900">{origWords}</span>
        </div>
        <div className="p-3 border border-slate-200 rounded-lg bg-white shadow-2xs">
          <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
            Kata Revisi
          </span>
          <span className="text-xl font-extrabold text-indigo-600">{revWords}</span>
        </div>
        <div className="p-3 border border-slate-200 rounded-lg bg-white shadow-2xs">
          <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
            Selisih Kata
          </span>
          <span
            className={`text-xl font-extrabold ${
              wordDiff <= 0 ? 'text-emerald-600' : 'text-slate-900'
            }`}
          >
            {wordDiff > 0 ? `+${wordDiff}` : wordDiff}
          </span>
        </div>
        <div className="p-3 border border-slate-200 rounded-lg bg-white shadow-2xs">
          <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
            Efisiensi
          </span>
          <span className="text-xl font-extrabold text-emerald-600">Optimal</span>
        </div>
      </div>

      {/* Comparison Display */}
      {viewMode === 'sideBySide' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Left: Original Draft */}
          <div className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-2xs flex flex-col">
            <div className="p-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs">
              <span className="font-bold text-slate-700 uppercase tracking-wider">
                1. Naskah Asli
              </span>
              <span className="font-semibold text-slate-500">{origWords} kata</span>
            </div>
            <div className="p-4 text-slate-700 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-normal overflow-y-auto max-h-[450px] flex-1">
              {originalText}
            </div>
          </div>

          {/* Right: Polished Draft */}
          <div className="bg-white rounded-lg border border-indigo-200 overflow-hidden shadow-2xs flex flex-col">
            <div className="p-2.5 bg-indigo-50/70 border-b border-indigo-100 flex items-center justify-between text-xs">
              <span className="font-bold text-indigo-900 uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                2. Naskah Hasil Penyuntingan
              </span>
              <span className="font-semibold text-indigo-700">{revWords} kata</span>
            </div>
            <div className="p-4 text-slate-900 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-normal overflow-y-auto max-h-[450px] flex-1 bg-indigo-50/15">
              {revisedText}
            </div>
          </div>
        </div>
      ) : (
        /* Stacked View */
        <div className="space-y-4">
          <div className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-2xs">
            <div className="p-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs">
              <span className="font-bold text-slate-700 uppercase tracking-wider">
                Naskah Asli
              </span>
              <span className="font-semibold text-slate-500">{origWords} kata</span>
            </div>
            <div className="p-4 text-slate-700 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-normal">
              {originalText}
            </div>
          </div>

          <div className="bg-white rounded-lg border border-indigo-200 overflow-hidden shadow-2xs">
            <div className="p-2.5 bg-indigo-50/70 border-b border-indigo-100 flex items-center justify-between text-xs">
              <span className="font-bold text-indigo-900 uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                Naskah Hasil Penyuntingan
              </span>
              <span className="font-semibold text-indigo-700">{revWords} kata</span>
            </div>
            <div className="p-4 text-slate-900 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-normal bg-indigo-50/15">
              {revisedText}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

