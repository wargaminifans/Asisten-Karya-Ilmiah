import React from 'react';
import { X, BookOpen, ExternalLink, CheckCircle2 } from 'lucide-react';
import { CitationStyle } from '../types';

interface CitationGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentStyle: CitationStyle;
  onSelectStyle: (style: CitationStyle) => void;
}

export const CitationGuideModal: React.FC<CitationGuideModalProps> = ({
  isOpen,
  onClose,
  currentStyle,
  onSelectStyle,
}) => {
  if (!isOpen) return null;

  const styleGuides: Record<
    CitationStyle,
    {
      name: string;
      inTextExample: string;
      referenceExample: string;
      rule: string;
      bestFor: string;
    }
  > = {
    'APA 7': {
      name: 'American Psychological Association (7th Ed.)',
      inTextExample: '(Suryanto & Pratama, 2022) atau Suryanto dkk. (2023)',
      referenceExample:
        'Suryanto, B., & Pratama, A. (2022). Penerapan AI dalam diagnostik medis. Jurnal Ilmu Komputer, 15(2), 101–112. https://doi.org/10.1234/jik.2022.152',
      rule: 'Sistem Author-Date. Menggunakan "et al." (atau "dkk." pada artikel Indonesia) sejak sitasi pertama untuk naskah dengan 3 penulis atau lebih.',
      bestFor: 'Ilmu Sosial, Psikologi, Pendidikan, Keperawatan, Manajemen',
    },
    IEEE: {
      name: 'Institute of Electrical and Electronics Engineers',
      inTextExample: '[1] atau [1], [2] atau [1]–[3] untuk rentang sitasi berurutan',
      referenceExample:
        '[1] B. Suryanto and A. Pratama, "Deep learning applications in healthcare diagnostics," IEEE Trans. Med. Imaging, vol. 41, no. 4, pp. 101–112, Apr. 2022, doi: 10.1109/TMI.2022.12345.',
      rule: 'Sistem Numerik dalam tanda kurung siku [ ]. Referensi diurutkan berdasarkan kemunculan pertama kali dalam teks naskah.',
      bestFor: 'Teknik Elektro, Informatika, Robotika, Telekomunikasi, Ilmu Komputer',
    },
    Harvard: {
      name: 'Harvard Referencing System (Author-Date)',
      inTextExample: '(Suryanto and Pratama, 2022) atau Suryanto et al. (2023: 45)',
      referenceExample:
        'Suryanto, B. and Pratama, A. (2022) "Deep learning for clinical radiology", Journal of Computer Science, 15(2), pp. 101–112.',
      rule: 'Author-Date tanpa koma antara nama dan tahun di beberapa varian atau dengan koma. Judul artikel dalam tanda kutip.',
      bestFor: 'Ekonomi, Bisnis, Humaniora, Ilmu Sosial Inggris & Australia',
    },
    'MLA 9': {
      name: 'Modern Language Association (9th Ed.)',
      inTextExample: '(Suryanto and Pratama 101) atau (Suryanto et al. 45)',
      referenceExample:
        'Suryanto, Budi, and Andi Pratama. "Kajian Linguistik Komputasional." Jurnal Bahasa dan Sastra, vol. 15, no. 2, 2022, pp. 101–12.',
      rule: 'Sistem Author-Page. Tidak menggunakan tanda koma antara nama penulis dan nomor halaman pada sitasi dalam teks.',
      bestFor: 'Sastra, Bahasa, Kajian Budaya, Seni, Filsafat',
    },
    Vancouver: {
      name: 'Vancouver Style (Uniform Requirements)',
      inTextExample: '(1) atau nomor superskrip ¹ atau [1]',
      referenceExample:
        '1. Suryanto B, Pratama A. Artificial intelligence in thoracic radiology. J Med Imaging. 2022;15(2):101-12.',
      rule: 'Sistem Numerik medis. Nama jurnal disingkat sesuai format Medline/Index Medicus. Tidak menggunakan titik setelah inisial penulis.',
      bestFor: 'Kedokteran, Farmasi, Biologi Biomedis, Kesehatan Masyarakat',
    },
    Chicago: {
      name: 'Chicago Manual of Style (Author-Date / Notes)',
      inTextExample: '(Suryanto and Pratama 2022, 105)',
      referenceExample:
        'Suryanto, Budi, and Andi Pratama. 2022. "Deep Learning Frameworks." Journal of Information Systems 15 (2): 101–12. https://doi.org/10.1234/jis.2022.152.',
      rule: 'Gaya Author-Date dengan penulisan nama lengkap pada entri pertama bibliografi.',
      bestFor: 'Sejarah, Antropologi, Studi Kawasan, Ilmu Sosial',
    },
  };

  return (
    <div
      id="citation-guide-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="citation-guide-modal-card"
        className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-slate-200 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-indigo-400" />
            <h2 className="text-base font-bold">Pedoman Standar Sitasi Karya Ilmiah</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content list */}
        <div className="p-6 overflow-y-auto space-y-4">
          <p className="text-xs text-slate-500 mb-2">
            Pilih gaya sitasi di bawah untuk mengatur standar yang digunakan oleh asisten CendekiaAI saat memeriksa naskah Anda:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(Object.keys(styleGuides) as CitationStyle[]).map((style) => {
              const guide = styleGuides[style];
              const isSelected = currentStyle === style;

              return (
                <div
                  key={style}
                  onClick={() => onSelectStyle(style)}
                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-500/20 shadow-sm'
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/70'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <span className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
                      {style}
                      {isSelected && (
                        <span className="text-[10px] font-semibold bg-indigo-600 text-white px-2 py-0.5 rounded-full">
                          Aktif
                        </span>
                      )}
                    </span>
                    <span className="text-[11px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                      {guide.bestFor.split(',')[0]}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 font-medium mb-2">{guide.name}</p>

                  <div className="space-y-2 text-xs">
                    <div className="bg-white p-2 rounded-lg border border-slate-200/80">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        Sitasi dalam Teks:
                      </span>
                      <code className="text-indigo-900 font-mono text-[11px] block mt-0.5">
                        {guide.inTextExample}
                      </code>
                    </div>

                    <div className="bg-white p-2 rounded-lg border border-slate-200/80">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        Entri Daftar Pustaka:
                      </span>
                      <code className="text-slate-800 font-mono text-[11px] block mt-0.5 line-clamp-2">
                        {guide.referenceExample}
                      </code>
                    </div>

                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      <strong className="text-slate-700">Kaidah:</strong> {guide.rule}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-sm transition-colors"
          >
            Tutup Pedoman
          </button>
        </div>
      </div>
    </div>
  );
};
