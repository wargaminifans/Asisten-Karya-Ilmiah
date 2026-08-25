export type CitationStyle = 'APA 7' | 'IEEE' | 'Harvard' | 'MLA 9' | 'Vancouver' | 'Chicago';

export type AcademicField = 
  | 'Sains & Teknologi'
  | 'Kesehatan & Kedokteran'
  | 'Sosial & Humaniora'
  | 'Ekonomi & Bisnis'
  | 'Pendidikan'
  | 'Umum / Multidisiplin';

export type AnalysisTarget = 'all' | 'summary' | 'grammar' | 'citation';

export interface SummaryPoint {
  category: 'Latar Belakang' | 'Tujuan Penelitian' | 'Metodologi' | 'Temuan Kunci' | 'Implikasi & Kesimpulan';
  description: string;
  importance: 'Tinggi' | 'Sedang' | 'Krusial';
}

export interface SummaryAnalysis {
  executiveSummary: string;
  structuredPoints: SummaryPoint[];
  keyFindings: string[];
  recommendedKeywords: string[];
  clarityScore: number; // 0 - 100
  clarityRationale: string;
}

export interface GrammarIssue {
  id: string;
  originalPhrase: string;
  suggestedPhrase: string;
  category: 'Tata Bahasa' | 'Diksi Akademis' | 'Ejaan & Tanda Baca' | 'Kalimat Pasif/Aktif' | 'Efektivitas Kalimat';
  explanation: string;
  severity: 'Kritis' | 'Saran Perbaikan' | 'Penyempurnaan Diksi';
}

export interface GrammarAnalysis {
  grammarScore: number; // 0 - 100
  formalityScore: number; // 0 - 100
  generalFeedback: string;
  issues: GrammarIssue[];
  fullPolishedText: string;
}

export interface CitationItem {
  id: string;
  originalCitation: string;
  detectedType: 'In-Text Author-Year' | 'In-Text Numeric' | 'Footnote/Endnote' | 'Bibliographic Reference' | 'Format Tidak Baku';
  standardSuggestion: string;
  notes: string;
  status: 'valid' | 'warning' | 'error';
}

export interface CitationAnalysis {
  selectedStyle: CitationStyle;
  citationScore: number; // 0 - 100
  totalCitationsFound: number;
  detectedCitations: CitationItem[];
  missingElementsWarning: string[];
  referenceListSuggestions: string[];
  styleSpecificRules: string[];
}

export interface AcademicAnalysisResponse {
  timestamp: string;
  wordCount: number;
  charCount: number;
  academicField: AcademicField;
  summary?: SummaryAnalysis;
  grammar?: GrammarAnalysis;
  citation?: CitationAnalysis;
}

export interface SampleDraft {
  id: string;
  title: string;
  field: AcademicField;
  abstract: string;
}
