import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Lazy initialization for Google GenAI client
let aiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is missing.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    hasApiKey: Boolean(process.env.GEMINI_API_KEY),
    timestamp: new Date().toISOString(),
  });
});

// Academic Analysis API Endpoint (Server-Side Gemini Integration)
app.post("/api/academic/analyze", async (req, res) => {
  try {
    const { text, field = "Umum / Multidisiplin", target = "all", citationStyle = "APA 7" } = req.body;

    if (!text || typeof text !== "string" || text.trim().length === 0) {
      return res.status(400).json({ error: "Teks abstrak atau draf artikel ilmiah tidak boleh kosong." });
    }

    const ai = getGenAI();

    const systemInstruction = `Anda adalah Asisten Penulisan Karya Ilmiah AI (CendekiaAI) terkemuka untuk publikasi jurnal bereputasi tinggi (Scopus Q1/Q2 dan SINTA 1/2).
Tugas Anda adalah menganalisis teks draf/abstrak karya ilmiah dalam Bahasa Indonesia atau Inggris dengan standar akademik yang sangat ketat, objektif, dan presisi.

Bidang Keilmuan: ${field}
Gaya Sitasi Target: ${citationStyle}
Fokus Analisis: ${target}

Berikan respons HANYA dalam format JSON valid tanpa tanda kutip markdown pembungkus di luar JSON. Struktur JSON harus memiliki properti berikut sesuai kebutuhan:
{
  "summary": {
    "executiveSummary": "Ringkasan eksekutif padat 2-3 kalimat",
    "structuredPoints": [
      {
        "category": "Latar Belakang" | "Tujuan Penelitian" | "Metodologi" | "Temuan Kunci" | "Implikasi & Kesimpulan",
        "description": "Uraian rinci poin ilmiah",
        "importance": "Krusial" | "Tinggi" | "Sedang"
      }
    ],
    "keyFindings": ["Temuan 1 beserta nilai/data kuantitatif jika ada", "Temuan 2"],
    "recommendedKeywords": ["Kata Kunci 1", "Kata Kunci 2", "Kata Kunci 3", "Kata Kunci 4", "Kata Kunci 5"],
    "clarityScore": 88, // integer 0-100
    "clarityRationale": "Penjelasan mengapa skor tersebut diberikan dan aspek kelengkapan IMRaD (Introduction, Methods, Results, and Discussion)."
  },
  "grammar": {
    "grammarScore": 85, // integer 0-100
    "formalityScore": 90, // integer 0-100
    "generalFeedback": "Evaluasi komprehensif tentang register bahasa akademis, kebakuan istilah, kalimat efektif, dan kepatuhan PUEBI/EBI atau Academic English.",
    "issues": [
      {
        "id": "iss-1",
        "originalPhrase": "frasa/kata yang perlu diperbaiki",
        "suggestedPhrase": "frasa pengganti yang baku dan akademis",
        "category": "Tata Bahasa" | "Diksi Akademis" | "Ejaan & Tanda Baca" | "Kalimat Pasif/Aktif" | "Efektivitas Kalimat",
        "explanation": "Alasan linguistik mengapa perubahan ini diperlukan menurut kaidah penulisan ilmiah.",
        "severity": "Kritis" | "Saran Perbaikan" | "Penyempurnaan Diksi"
      }
    ],
    "fullPolishedText": "Versi draf lengkap yang telah disunting secara menyeluruh, bebas salah ketik, dengan diksi ilmiah prima, siap untuk submit jurnal."
  },
  "citation": {
    "selectedStyle": "${citationStyle}",
    "citationScore": 82, // integer 0-100
    "totalCitationsFound": 3,
    "detectedCitations": [
      {
        "id": "cit-1",
        "originalCitation": "teks sitasi yang terdeteksi dalam draf",
        "detectedType": "In-Text Author-Year" | "In-Text Numeric" | "Footnote/Endnote" | "Bibliographic Reference" | "Format Tidak Baku",
        "standardSuggestion": "format sitasi yang benar sesuai aturan ${citationStyle}",
        "notes": "Penjelasan ketidaksesuaian atau aturan spesifik ${citationStyle} (misalnya et al. vs dkk., penggunaan tanda kurung, koma, tahun)",
        "status": "valid" | "warning" | "error"
      }
    ],
    "missingElementsWarning": [
      "Peringatan elemen yang hilang (contoh: sitasi tanpa tahun, referensi tanpa DOI, dsb.)"
    ],
    "referenceListSuggestions": [
      "Contoh format entri daftar pustaka yang sesuai dengan sitasi yang terdeteksi menurut ${citationStyle}"
    ],
    "styleSpecificRules": [
      "Aturan utama penulisan ${citationStyle} yang relevan dengan naskah ini"
    ]
  }
}`;

    const userPrompt = `Analisis draf karya ilmiah berikut secara profesional:

--- TEKS DRAF / ABSTRAK ---
${text}
--- AKHIR TEKS ---

Pastikan:
1. Ringkasan poin penting memetakan struktur artikel ilmiah (Latar Belakang, Tujuan, Metode, Temuan, Implikasi).
2. Pemeriksaan tata bahasa mengidentifikasi kesalahan ejaan, pilihan kata tidak formal, keborosan kata, atau struktur kalimat tidak efektif, serta menyediakan "fullPolishedText" yang siap pakai.
3. Struktur sitasi diuji ketat terhadap standar ${citationStyle}. Identifikasi sitasi dalam teks (seperti nama-tahun atau nomor kurung siku), beri koreksi jika tidak baku, dan berikan template referensi daftar pustaka.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        temperature: 0.2,
      },
    });

    const responseText = response.text || "{}";
    let parsedData;
    try {
      parsedData = JSON.parse(responseText);
    } catch (parseError) {
      // Fallback in case there are surrounding tags
      const cleaned = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
      parsedData = JSON.parse(cleaned);
    }

    const words = text.trim().split(/\s+/).filter(Boolean).length;
    const chars = text.length;

    return res.json({
      timestamp: new Date().toISOString(),
      wordCount: words,
      charCount: chars,
      academicField: field,
      ...parsedData,
    });
  } catch (error: any) {
    console.error("Error in academic analysis:", error);
    return res.status(500).json({
      error: error?.message || "Terjadi kesalahan saat memproses analisis ilmiah.",
    });
  }
});

// Vite middleware and static serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Academic Writing Assistant server running on http://localhost:${PORT}`);
  });
}

startServer();
