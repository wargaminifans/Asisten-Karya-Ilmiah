import React, { useRef, useState } from 'react';
import {
  Sparkles,
  FileText,
  Trash2,
  Upload,
  CheckCircle2,
  FileCheck2,
  SpellCheck,
  Quote,
  Zap,
} from 'lucide-react';
import { AcademicField, CitationStyle, SampleDraft } from '../types';
import { SAMPLE_DRAFTS } from '../data/samples';

interface InputPanelProps {
  text: string;
  onChangeText: (newText: string) => void;
  selectedField: AcademicField;
  onChangeField: (newField: AcademicField) => void;
  citationStyle: CitationStyle;
  isLoading: boolean;
  onAnalyze: (target: 'all' | 'summary' | 'grammar' | 'citation') => void;
}

export const InputPanel: React.FC<InputPanelProps> = ({
  text,
  onChangeText,
  selectedField,
  onChangeField,
  citationStyle,
  isLoading,
  onAnalyze,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedSampleId, setSelectedSampleId] = useState<string>('');

  const fields: AcademicField[] = [
    'Umum / Multidisiplin',
    'Sains & Teknologi',
    'Kesehatan & Kedokteran',
    'Sosial & Humaniora',
    'Ekonomi & Bisnis',
    'Pendidikan',
  ];

  // Calculated metrics
  const words = text.trim() ? text.trim().split(/\s+/).filter(Boolean).length : 0;
  const chars = text.length;
  const paragraphs = text.trim() ? text.split(/\n+/).filter((p) => p.trim().length > 0).length : 0;

  const handleSelectSample = (sample: SampleDraft) => {
    setSelectedSampleId(sample.id);
    onChangeText(sample.abstract);
    onChangeField(sample.field);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        onChangeText(content);
        setSelectedSampleId('');
      }
    };
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleClear = () => {
    onChangeText('');
    setSelectedSampleId('');
  };

  return (
    <section
      id="input-form-section"
      className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col"
    >
      {/* Top Header of the Editor Card */}
      <div className="flex items-center justify-between mb-3 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <span className="w-1 h-4 bg-indigo-600 rounded-full" />
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800">
            Naskah Abstrak / Artikel
          </h2>
        </div>

        <div className="flex items-center gap-3">
          {/* Bidang Kajian Selector */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <span className="font-semibold text-slate-600 hidden sm:inline">Bidang:</span>
            <select
              id="academic-field-select"
              value={selectedField}
              onChange={(e) => onChangeField(e.target.value as AcademicField)}
              className="text-xs font-semibold bg-slate-50 text-slate-800 border border-slate-200 rounded-md px-2 py-1 focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
            >
              {fields.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

          <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
            {words} Words
          </span>
        </div>
      </div>

      {/* Preset Academic Drafts Bar */}
      <div className="mb-3 py-2 px-3 bg-slate-50 rounded-lg border border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
          <span>Contoh Draf:</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {SAMPLE_DRAFTS.map((sample) => (
            <button
              key={sample.id}
              type="button"
              onClick={() => handleSelectSample(sample)}
              className={`text-xs px-2 py-0.5 rounded-md border transition-all ${
                selectedSampleId === sample.id
                  ? 'bg-indigo-600 text-white border-indigo-600 font-semibold shadow-xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {sample.title.length > 28 ? sample.title.substring(0, 28) + '...' : sample.title}
            </button>
          ))}
        </div>
      </div>

      {/* Main Text Area */}
      <div className="relative flex-1">
        <textarea
          id="academic-text-input"
          value={text}
          onChange={(e) => {
            onChangeText(e.target.value);
            setSelectedSampleId('');
          }}
          placeholder="Tempelkan draf artikel ilmiah atau abstrak di sini..."
          rows={9}
          spellCheck={false}
          className="w-full p-4 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 leading-relaxed resize-y focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-normal focus:bg-white min-h-[200px]"
        />

        {/* Live Counters & Action Utilities */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <span>{chars} Karakter</span>
            <span className="hidden sm:inline">• {paragraphs} Paragraf</span>
            <span className="hidden md:inline">• Standar: <strong className="text-slate-700">{citationStyle}</strong></span>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept=".txt,.md"
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-1 px-2.5 py-1 rounded border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors text-xs font-medium"
              title="Unggah berkas naskah .txt atau .md"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Unggah</span>
            </button>

            {text && (
              <button
                type="button"
                onClick={handleClear}
                className="flex items-center gap-1 px-2.5 py-1 rounded border border-slate-200 text-rose-600 hover:bg-rose-50 hover:border-rose-200 transition-colors text-xs font-medium"
                title="Hapus naskah"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Kosongkan</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Analysis Actions */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            id="btn-run-summary"
            type="button"
            disabled={isLoading || !text.trim()}
            onClick={() => onAnalyze('summary')}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-2xs disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <FileCheck2 className="w-3.5 h-3.5 text-indigo-600" />
            <span>Rangkuman</span>
          </button>

          <button
            id="btn-run-grammar"
            type="button"
            disabled={isLoading || !text.trim()}
            onClick={() => onAnalyze('grammar')}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-2xs disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <SpellCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Tata Bahasa</span>
          </button>

          <button
            id="btn-run-citation"
            type="button"
            disabled={isLoading || !text.trim()}
            onClick={() => onAnalyze('citation')}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-2xs disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Quote className="w-3.5 h-3.5 text-amber-600" />
            <span>Sitasi</span>
          </button>
        </div>

        {/* Primary Comprehensive Button */}
        <button
          id="btn-run-comprehensive"
          type="button"
          disabled={isLoading || !text.trim()}
          onClick={() => onAnalyze('all')}
          className="w-full sm:w-auto bg-slate-900 text-white py-2.5 px-5 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-black transition-colors shadow-xs text-xs sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Memproses Naskah...</span>
            </>
          ) : (
            <>
              <Zap className="w-4 h-4 text-indigo-400" />
              <span>Analisis dengan Gemini API</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
};

