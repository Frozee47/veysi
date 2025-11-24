import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateTeacherMessage = async (): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Öğretmenler Günü için sıradan bir kutlama mesajı değil, "Mensur Şiir" (Düzyazı Şiir) türünde, edebi değeri çok yüksek, felsefi ve lirik bir metin yaz.
      
      Tema: "Ruhun Mimarı".
      
      İçerik şu metaforları ve duyguları işlemeli:
      1. Bir heykeltıraşın taşı yontması gibi, bir ruhu nasıl ince ince işlediği.
      2. Kaosun içindeki pusula oluşu.
      3. Sadece bilgi değil, "varoluş" aşılayan bir güç olması.
      4. Cemal Süreya veya Nazım Hikmet derinliğinde, imgelerle dolu, sarsıcı bir minnet duygusu.
      
      Kritik: Metnin en sonunda, bir mühür gibi şu cümle tek başına yer almalı:
      "Sen her şeyinle öğretmensin."
      
      Biçim: 3 paragraf. Akıcı, şiirsel düzyazı. Markdown başlık kullanma.`,
      config: {
        temperature: 1, // Maksimum yaratıcılık
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 500,
      }
    });

    return response.text || "Bir tohumdum toprağa düşen, sen yağmur oldun.\nKaranlıktım, sen şafak oldun.\nRuhumun mimarı, yolumun ışığı...\nSen her şeyinle öğretmensin.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("İlham perileri şu an uzaklarda...");
  }
};