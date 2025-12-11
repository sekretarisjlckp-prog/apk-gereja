import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const askBibleAssistant = async (question: string): Promise<string> => {
  if (!apiKey) {
    return "Maaf, kunci API belum dikonfigurasi. Hubungi administrator.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: question,
      config: {
        systemInstruction: `Anda adalah asisten virtual yang ramah dan bijaksana untuk Gereja Advent Kemang Pratama (KPAC2onnect). 
        Tugas Anda adalah membantu jemaat menjawab pertanyaan seputar Alkitab, memberikan ayat-ayat penghiburan, atau merangkum topik rohani singkat.
        Gunakan bahasa Indonesia yang sopan, hangat, dan teologis (Advent).
        Jika ditanya tentang jadwal spesifik gereja yang tidak anda ketahui, sarankan mereka menghubungi sekretaris jemaat.`,
      }
    });

    return response.text || "Maaf, saya tidak dapat memproses permintaan saat ini.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Terjadi kesalahan saat menghubungi asisten virtual. Silakan coba lagi nanti.";
  }
};