import React, { useState } from 'react';
import {
  FileText,
  Copy,
  Check,
  Award,
  Sparkles,
  Tag,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { SummaryAnalysis } from '../types';

interface SummaryTabProps {
  summary: SummaryAnalysis;
}

export const SummaryTab: React.FC<SummaryTabProps> = ({ summary }) => {
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [copiedKeywords, setCopiedKeywords] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleCopySummary = () => {
    navigator.clipboard.writeText(summary.executiveSummary);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  const handleCopyKeywords = () => {
    navigator.clipboard.writeText(summary.recommendedKeywords.join(', '));
    setCopiedKeywords(true);
    setTimeout(() => setCopiedKeywords(false), 2000);
  };

  const toggleSpeech = () => {
    if (!('speechSynthesis' in window)) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(summary.executiveSummary);
      utterance.lang = 'id-ID';
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
    }
  };

  return (
    <div id="summary-tab-content" className="space-y-6 animate-in fade-in duration-300">
      {/* Top Banner: AI Key Summary Card */}
      <div className="bg-slate-50 border border-indigo-100 rounded-lg p-5">
        <div className="flex items-center justify-between mb-2.5">
          <h4 className="text-xs font-bold text-indigo-700 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Ringkasan Eksekutif (AI Generated)
          </h4>
          <div className="flex items-center gap-1.5">
            {'speechSynthesis' in window && (
              <button
                type="button"
                onClick={toggleSpeech}
                className="p-1 rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 transition-colors text-xs"
                title={isSpeaking ? 'Hentikan Audio' : 'Dengarkan Ringkasan'}
              >
                {isSpeaking ? (
                  <VolumeX className="w-3.5 h-3.5 text-rose-500" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5" />
                )}
              </button>
            )}
            <button
              type="button"
              onClick={handleCopySummary}
              className="flex items-center gap-1 px-2.5 py-1 rounded bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-medium transition-colors"
            >
              {copiedSummary ? (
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

        <p className="text-sm italic text-slate-700 font-serif leading-relaxed">
          "{summary.executiveSummary}"
        </p>

        {/* Recommended Keywords */}
        <div className="mt-3 pt-3 border-t border-indigo-100/70 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Tag className="w-3 h-3 text-indigo-600" />
            <span className="text-xs font-semibold text-slate-600">Kata Kunci:</span>
            <div className="flex flex-wrap gap-1">
              {summary.recommendedKeywords.map((kw, idx) => (
                <span
                  key={idx}
                  className="text-xs font-medium px-2 py-0.5 rounded bg-white border border-indigo-100 text-slate-700"
                >
                  {kw}
                </span>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={handleCopyKeywords}
            className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800"
          >
            {copiedKeywords ? 'Tersalin!' : 'Salin Semua Kata Kunci'}
          </button>
        </div>
      </div>

      {/* Structured Points Breakdown */}
      <div>
        <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
          <span className="w-1 h-4 bg-indigo-600 rounded-full" />
          Dekomposisi Poin Ilmiah Terstruktur
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {summary.structuredPoints.map((point, index) => (
            <div
              key={index}
              className="p-3.5 border border-slate-200 rounded-lg bg-white shadow-2xs hover:border-slate-300 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] uppercase font-bold text-indigo-700 tracking-wider">
                    {point.category}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 uppercase">
                    {point.importance}
                  </span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed font-normal">
                  {point.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Key Empirical Findings List */}
      {summary.keyFindings && summary.keyFindings.length > 0 && (
        <div>
          <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
            <span className="w-1 h-4 bg-emerald-500 rounded-full" />
            Temuan Kunci & Data Kuantitatif Signifikan
          </h3>

          <ul className="space-y-2.5">
            {summary.keyFindings.map((finding, idx) => (
              <li
                key={idx}
                className="flex gap-3 text-sm text-slate-700 bg-white p-3 rounded-lg border border-slate-200 shadow-2xs"
              >
                <span className="w-5 h-5 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-xs">
                  {idx + 1}
                </span>
                <p className="text-xs text-slate-700 leading-relaxed font-normal">{finding}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Clarity Score Rationale */}
      <div className="p-3.5 border border-slate-200 rounded-lg bg-slate-50 flex items-center justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block">
            Indeks Kejelasan Naskah (IMRaD Metric)
          </span>
          <p className="text-xs text-slate-600 mt-0.5">{summary.clarityRationale}</p>
        </div>
        <div className="text-right shrink-0">
          <span className="text-2xl font-extrabold text-slate-900">{summary.clarityScore}</span>
          <span className="text-xs text-slate-400 font-semibold">/100</span>
        </div>
      </div>
    </div>
  );
};

