import React, { useState } from 'react';
import {
  FileText,
  SpellCheck,
  Quote,
  GitCompare,
  Sparkles,
  Download,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  Layers,
  ChevronRight,
  GraduationCap,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Header } from './components/Header';
import { InputPanel } from './components/InputPanel';
import { SummaryTab } from './components/SummaryTab';
import { GrammarTab } from './components/GrammarTab';
import { CitationTab } from './components/CitationTab';
import { ComparisonTab } from './components/ComparisonTab';
import { CitationGuideModal } from './components/CitationGuideModal';
import { ExportModal } from './components/ExportModal';
import {
  AcademicAnalysisResponse,
  AcademicField,
  CitationStyle,
} from './types';
import { SAMPLE_DRAFTS } from './data/samples';

export default function App() {
  // Application State
  const [text, setText] = useState<string>(SAMPLE_DRAFTS[0].abstract);
  const [selectedField, setSelectedField] = useState<AcademicField>('Kesehatan & Kedokteran');
  const [citationStyle, setCitationStyle] = useState<CitationStyle>('APA 7');

  const [activeTab, setActiveTab] = useState<'summary' | 'grammar' | 'citation' | 'comparison'>('summary');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Analysis result state
  const [analysisResult, setAnalysisResult] = useState<AcademicAnalysisResponse | null>(null);

  // Modals state
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);
  const [isExportOpen, setIsExportOpen] = useState<boolean>(false);

  const handleAnalyze = async (target: 'all' | 'summary' | 'grammar' | 'citation') => {
    if (!text.trim()) {
      setErrorMessage('Silakan masukkan draf teks abstrak atau artikel ilmiah terlebih dahulu.');
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    // Dynamic loading status messages
    setLoadingStep('Mengirim naskah ke Gemini 3.7 API...');
    const stepTimer1 = setTimeout(() => {
      setLoadingStep('Mengevaluasi struktur naskah & poin penting...');
    }, 1200);
    const stepTimer2 = setTimeout(() => {
      setLoadingStep('Memeriksa tata bahasa akademis, PUEBI & diksi...');
    }, 2500);
    const stepTimer3 = setTimeout(() => {
      setLoadingStep(`Memverifikasi kepatuhan standar sitasi ${citationStyle}...`);
    }, 4000);

    try {
      const response = await fetch('/api/academic/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text,
          field: selectedField,
          target,
          citationStyle,
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || `Gagal menganalisis naskah (${response.status})`);
      }

      const data: AcademicAnalysisResponse = await response.json();
      setAnalysisResult(data);

      // Auto switch to relevant tab if single target was requested
      if (target === 'summary') setActiveTab('summary');
      else if (target === 'grammar') setActiveTab('grammar');
      else if (target === 'citation') setActiveTab('citation');
      else setActiveTab('summary');

      // Celebration effect on complete analysis
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
      });
    } catch (err: any) {
      console.error('Analysis error:', err);
      setErrorMessage(err.message || 'Terjadi gangguan komunikasi dengan server.');
    } finally {
      clearTimeout(stepTimer1);
      clearTimeout(stepTimer2);
      clearTimeout(stepTimer3);
      setIsLoading(false);
      setLoadingStep('');
    }
  };

  const handleApplyPolishedText = (polishedText: string) => {
    setText(polishedText);
  };

  return (
    <div id="academic-app" className="min-h-screen bg-slate-100/70 text-slate-900 flex flex-col font-sans antialiased">
      {/* Top Application Header */}
      <Header
        selectedStyle={citationStyle}
        onSelectStyle={setCitationStyle}
        onOpenGuide={() => setIsGuideOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        
        {/* Error Alert Box */}
        {errorMessage && (
          <div
            id="error-alert-banner"
            className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 flex items-start gap-3 shadow-xs animate-in fade-in"
          >
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div className="flex-1 text-xs">
              <strong className="font-bold block mb-0.5">Terjadi Kesalahan Analisis</strong>
              <p>{errorMessage}</p>
            </div>
            <button
              onClick={() => setErrorMessage(null)}
              className="text-rose-600 hover:text-rose-800 text-xs font-semibold px-2 py-1 rounded"
            >
              Tutup
            </button>
          </div>
        )}

        {/* Input Form Section */}
        <InputPanel
          text={text}
          onChangeText={setText}
          selectedField={selectedField}
          onChangeField={setSelectedField}
          citationStyle={citationStyle}
          isLoading={isLoading}
          onAnalyze={handleAnalyze}
        />

        {/* Loading Progress State */}
        {isLoading && (
          <div className="p-8 bg-white rounded-2xl border border-indigo-100 shadow-sm text-center space-y-4 animate-in fade-in">
            <div className="relative w-16 h-16 mx-auto">
              <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-indigo-600 animate-pulse" />
              </div>
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Memproses Draf Karya Ilmiah dengan Gemini 3.7
              </h3>
              <p className="text-xs text-indigo-600 font-medium mt-1">
                {loadingStep || 'Menganalisis naskah secara mendalam...'}
              </p>
              <p className="text-[11px] text-slate-400 mt-2 max-w-md mx-auto">
                Melakukan ekstraksi poin IMRaD, pengujian tata bahasa akademis, dan validasi struktur sitasi {citationStyle}.
              </p>
            </div>
          </div>
        )}

        {/* Analysis Results Multi-Tab Interface */}
        {analysisResult && !isLoading && (
          <section id="analysis-results-section" className="space-y-4">
            {/* Tab Navigation Bar & Export Action */}
            <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              {/* Tab Navigation Buttons */}
              <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto p-1">
                {/* Tab 1: Summary */}
                <button
                  id="tab-btn-summary"
                  type="button"
                  onClick={() => setActiveTab('summary')}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'summary'
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>1. Rangkuman Poin</span>
                  {analysisResult.summary && (
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                        activeTab === 'summary'
                          ? 'bg-white/20 text-white'
                          : 'bg-indigo-100 text-indigo-700 font-semibold'
                      }`}
                    >
                      {analysisResult.summary.clarityScore}
                    </span>
                  )}
                </button>

                {/* Tab 2: Grammar */}
                <button
                  id="tab-btn-grammar"
                  type="button"
                  onClick={() => setActiveTab('grammar')}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'grammar'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <SpellCheck className="w-3.5 h-3.5" />
                  <span>2. Tata Bahasa</span>
                  {analysisResult.grammar && (
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                        activeTab === 'grammar'
                          ? 'bg-white/20 text-white'
                          : 'bg-emerald-100 text-emerald-800 font-semibold'
                      }`}
                    >
                      {analysisResult.grammar.issues.length}
                    </span>
                  )}
                </button>

                {/* Tab 3: Citation */}
                <button
                  id="tab-btn-citation"
                  type="button"
                  onClick={() => setActiveTab('citation')}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'citation'
                      ? 'bg-amber-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Quote className="w-3.5 h-3.5" />
                  <span>3. Struktur Sitasi</span>
                  {analysisResult.citation && (
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                        activeTab === 'citation'
                          ? 'bg-white/20 text-white'
                          : 'bg-amber-100 text-amber-800 font-semibold'
                      }`}
                    >
                      {analysisResult.citation.detectedCitations?.length || 0}
                    </span>
                  )}
                </button>

                {/* Tab 4: Comparison */}
                <button
                  id="tab-btn-comparison"
                  type="button"
                  onClick={() => setActiveTab('comparison')}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'comparison'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <GitCompare className="w-3.5 h-3.5" />
                  <span>Komparasi Draf</span>
                </button>
              </div>

              {/* Export Full Report Button */}
              <div className="flex items-center justify-end px-2">
                <button
                  id="btn-open-export"
                  type="button"
                  onClick={() => setIsExportOpen(true)}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-xs transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-indigo-300" />
                  <span>Ekspor Laporan</span>
                </button>
              </div>
            </div>

            {/* Tab Content Panels */}
            <div>
              {activeTab === 'summary' && analysisResult.summary && (
                <SummaryTab summary={analysisResult.summary} />
              )}

              {activeTab === 'grammar' && analysisResult.grammar && (
                <GrammarTab
                  grammar={analysisResult.grammar}
                  onApplyPolishedText={handleApplyPolishedText}
                />
              )}

              {activeTab === 'citation' && analysisResult.citation && (
                <CitationTab
                  citation={analysisResult.citation}
                  currentStyle={citationStyle}
                  onOpenGuide={() => setIsGuideOpen(true)}
                />
              )}

              {activeTab === 'comparison' && (
                <ComparisonTab
                  originalText={text}
                  grammar={analysisResult.grammar}
                  onApplyRevised={handleApplyPolishedText}
                />
              )}
            </div>
          </section>
        )}

        {/* Empty / Initial State Prompt when not yet analyzed */}
        {!analysisResult && !isLoading && (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 text-center shadow-xs">
            <div className="max-w-xl mx-auto space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto border border-indigo-100">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                Siap Menganalisis Naskah Karya Ilmiah Anda
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                Pilih salah satu contoh draf di atas atau masukkan naskah Anda sendiri, lalu klik{' '}
                <strong className="text-indigo-600 font-semibold">"Analisis Lengkap (3-in-1)"</strong> untuk menghasilkan rangkuman poin penting, pemeriksaan tata bahasa akademis, dan validasi struktur sitasi.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 text-left">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center gap-2 text-indigo-700 font-bold text-xs mb-1">
                    <FileText className="w-4 h-4" />
                    <span>(1) Rangkuman Poin</span>
                  </div>
                  <p className="text-[11px] text-slate-600">
                    Memetakan IMRaD, temuan empiris, implikasi, dan kata kunci jurnal.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs mb-1">
                    <SpellCheck className="w-4 h-4" />
                    <span>(2) Tata Bahasa</span>
                  </div>
                  <p className="text-[11px] text-slate-600">
                    Pemeriksaan PUEBI, nada objektif, kehematan kata, dan versi revisi siap pakai.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center gap-2 text-amber-700 font-bold text-xs mb-1">
                    <Quote className="w-4 h-4" />
                    <span>(3) Struktur Sitasi</span>
                  </div>
                  <p className="text-[11px] text-slate-600">
                    Audit sitasi APA 7th, IEEE, Harvard, MLA, Vancouver, dan format daftar pustaka.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Citation Style Cheatsheet Modal */}
      <CitationGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        currentStyle={citationStyle}
        onSelectStyle={(newStyle) => {
          setCitationStyle(newStyle);
          setIsGuideOpen(false);
        }}
      />

      {/* Export Report Modal */}
      {analysisResult && (
        <ExportModal
          isOpen={isExportOpen}
          onClose={() => setIsExportOpen(false)}
          data={analysisResult}
          originalText={text}
          citationStyle={citationStyle}
        />
      )}

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            CendekiaAI • Asisten Penulisan Karya Ilmiah berbasis Google Gemini API
          </span>
          <span className="text-slate-400">
            Mendukung Standar Jurnal Terindeks Scopus & SINTA
          </span>
        </div>
      </footer>
    </div>
  );
}
