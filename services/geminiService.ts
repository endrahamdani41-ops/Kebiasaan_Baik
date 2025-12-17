
import { GoogleGenAI } from "@google/genai";
import { JournalEntry } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getJournalFeedback = async (entry: JournalEntry): Promise<string> => {
  try {
    const prompt = `
      Bertindaklah sebagai guru SMP yang suportif, positif, dan gaul.
      Berikan komentar singkat (maksimal 2 kalimat) untuk siswa bernama ${entry.studentName} (Kelas ${entry.studentClass}) berdasarkan jurnal harian "7 Kebiasaan Anak Indonesia Hebat".
      
      Data berikut adalah waktu (jam) dimana siswa melakukan kegiatan tersebut (Check-in Realtime):
      
      - Bangun Pagi: ${entry.wakeTime || 'Belum diisi'}
      - Beribadah: ${entry.ibadah || 'Belum diisi'}
      - Sholat 5 Waktu: ${entry.worship || 'Belum diisi'}
      - Olahraga: ${entry.exercise || 'Belum diisi'}
      - Makan Sehat: ${entry.healthyFood || 'Belum diisi'}
      - Belajar: ${entry.study || 'Belum diisi'}
      - Bermasyarakat: ${entry.social || 'Belum diisi'}
      - Tidur Malam: ${entry.sleepTime || 'Belum diisi'}
      
      Berikan apresiasi atas kedisiplinan waktu mereka. Jika ada waktu yang tidak wajar (misal tidur larut atau bangun siang), berikan saran lembut. Gunakan bahasa yang memotivasi dan emoji.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Terus semangat mengejar cita-cita! 🌟";
  } catch (error) {
    console.error("Error fetching AI feedback:", error);
    return "Jurnal berhasil disimpan! Tetap konsisten ya! 👍";
  }
};
