import React from 'react';
import { BookOpen, Sparkles, HelpCircle, Layers, Download, CheckCircle2 } from 'lucide-react';
import { CitationStyle } from '../types';

interface HeaderProps {
  selectedStyle: CitationStyle;
  onSelectStyle: (style: CitationStyle) => void;
  onOpenGuide: () => void;
  onOpenExport?: () => void;
  hasAnalysis?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  selectedStyle,
  onSelectStyle,
  onOpenGuide,
  onOpenExport,
  hasAnalysis,
}) => {
  const styles: CitationStyle[] = ['APA 7', 'IEEE', 'Harvard', 'MLA 9', 'Vancouver', 'Chicago'];

  return (
    <header
      id="academic-header"
      className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between flex-shrink-0 sticky top-0 z-40"
    >
      {/* Brand & Identity */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center shadow-xs">
          <BookOpen className="w-5 h-5 text-white" />
        </div>
        <div className="flex items-center gap-2.5">
          <span className="text-lg sm:text-xl font-bold tracking-tight text-slate-800">
            CendekiaAI
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-100">
            <Sparkles className="w-3 h-3 text-indigo-600" />
            Gemini 3.7
          </span>
        </div>
      </div>

      {/* Global Controls & Status */}
      <div className="flex items-center gap-3 sm:gap-5">
        {/* Standar Sitasi Picker */}
        <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs">
          <Layers className="w-3.5 h-3.5 text-slate-500 hidden sm:inline" />
          <span className="font-semibold text-slate-600 hidden md:inline">Standar:</span>
          <select
            id="citation-style-select"
            value={selectedStyle}
            onChange={(e) => onSelectStyle(e.target.value as CitationStyle)}
            className="bg-transparent text-xs font-bold text-indigo-700 focus:outline-none cursor-pointer pr-1"
          >
            {styles.map((style) => (
              <option key={style} value={style}>
                {style}
              </option>
            ))}
          </select>
        </div>

        {/* Citation Guide Button */}
        <button
          id="citation-guide-button"
          onClick={onOpenGuide}
          type="button"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 transition-colors"
          title="Buka Cheatsheet Pedoman Sitasi"
        >
          <HelpCircle className="w-3.5 h-3.5 text-slate-500" />
          <span className="hidden sm:inline">Pedoman Sitasi</span>
        </button>

        {/* Export Button if available */}
        {hasAnalysis && onOpenExport && (
          <button
            id="header-export-btn"
            onClick={onOpenExport}
            type="button"
            className="bg-indigo-600 text-white px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-md text-xs sm:text-sm font-semibold hover:bg-indigo-700 transition-colors flex items-center gap-1.5 shadow-xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Ekspor</span>
          </button>
        )}
      </div>
    </header>
  );
};

