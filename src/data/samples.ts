import { SampleDraft } from '../types';

export const SAMPLE_DRAFTS: SampleDraft[] = [
  {
    id: 'sample-ai-medis',
    title: 'Penerapan Deep Learning pada Citra Rontgen Thorax',
    field: 'Kesehatan & Kedokteran',
    abstract: `Penelitian ini menguji pemanfaatan model Convolutional Neural Network (CNN) dengan arsitektur ResNet-50 untuk mendeteksi pneumonia pada citra rontgen dada (X-ray). Kami mengumpulkan dataset sebanyak 5.856 gambar rontgen dari pasien pediatrik. Model dilatih dengan optimasi Adam dan loss function binary cross-entropy. Hasil eksperimen kami menunjukkan akurasi mencapai 94.8% dengan sensitivitas 96.2% dan spesifisitas 93.1%. Menurut penelitian terdahulu yang dilakukan oleh Rahman et al. (2020) serta Rajpurkar et al., akurasi deteksi pneumonia biasanya berkisar antara 88-92%. Perbedaan ini disebabkan oleh augmentasi data rotasi dan CLAHE (Contrast Limited Adaptive Histogram Equalization) yang kami terapkan. Kesimpulannya, model ini sangat berpotensi menjadi asisten dokter dalam triase gawat darurat, namun pengujian klinis prospektif lebih lanjut masih dibutuhkan untuk validasi lapangan (Kermany 2018; Wang dkk 2019).`
  },
  {
    id: 'sample-sosial-pendidikan',
    title: 'Dampak Pembelajaran Hybrid terhadap Efikasi Diri Mahasiswa',
    field: 'Pendidikan',
    abstract: `Artikel ini menganalisis pengaruh penerapan model hybrid learning pascapandemi terhadap tingkat academic self-efficacy dan hasil belajar mahasiswa di perguruan tinggi. Menggunakan metode kuantitatif korelasional dengan sampel 320 mahasiswa, data dikumpulkan melalui kuesioner berskala Likert 5-poin dan nilai akhir semester. Analisis regresi linier berganda mengindikasikan bahwa fleksibilitas akses materi (p = 0.002) dan interaksi synchronous (p = 0.015) berpengaruh positif dan signifikan terhadap efikasi diri akademik. Temuan ini sejalan dengan teori konstruktivisme sosial (Vygotsky, 1978) dan riset Garrison et al 2000 mengenai Community of Inquiry. Akan tetapi, ada beberapa mahasiswa yang mengalami kebingungan manajemen waktu mandiri. Maka dari itu, institusi pendidikan disarankan untuk menyediakan modul orientasi self-regulated learning sebelum perkuliahan dimulai.`
  },
  {
    id: 'sample-teknik-energi',
    title: 'Optimalisasi Efisiensi Panel Surya Menggunakan Nanofluida TiO2',
    field: 'Sains & Teknologi',
    abstract: `Sistem pendingin fotovoltaik termal (PV/T) berbasis nanofluida TiO2-air dikembangkan untuk mereduksi degradasi efisiensi termal akibat panas berlebih pada panel surya. Konsentrasi fraksi volume 0.05% hingga 0.2% dialirkan melalui pipa tembaga serpentin pada bagian belakang modul PV berkapasitas 100 Wp. Pengukuran dilakukan di bawah radiasi matahari rata-rata 850 W/m². Data menunjukkan penurunan temperatur permukaan panel rata-rata sebesar 14.3°C dan peningkatan efisiensi elektrik sebesar 2.8% dibandingkan pendinginan konvensional (Sopian et al., 2019; Tyagi 2013). Temuan ini membuktikan bahwa nanofluida titanium dioksida memiliki konduktivitas termal yang memadai untuk mitigasi overheating pada instalasi fotovoltaik berskala komersial.`
  },
  {
    id: 'sample-ekonomi-digital',
    title: 'Adopsi Dompet Digital pada UMKM Sektor Kuliner',
    field: 'Ekonomi & Bisnis',
    abstract: `Penelitian ini bertujuan untuk mengeksplorasi faktor-faktor penentu adopsi Quick Response Code Indonesian Standard (QRIS) oleh 150 pelaku Usaha Mikro, Kecil, dan Menengah (UMKM) kuliner di wilayah perkotaan. Mengadopsi kerangka Technology Acceptance Model (TAM) yang diperluas dengan variabel perceived security, data dianalisis menggunakan Structural Equation Modeling Partial Least Squares (PLS-SEM). Hasil menunjukkan perceived usefulness (β = 0.38, p < 0.001) dan perceived ease of use (β = 0.29, p = 0.004) memiliki pengaruh langsung paling dominan, sedangkan persepsi keamanan masih menimbulkan keraguan di kalangan pedagang tradisional (Davis, 1989; Venkatesh et al. 2012). Rekomendasi penelitian berfokus pada sosialisasi perlindungan konsumen dan insentif biaya MDR (Merchant Discount Rate) oleh regulator perbankan.`
  }
];
