
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateArticleSummary(content: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Tolong buatkan ringkasan singkat dalam satu kalimat dari artikel berikut: ${content}`,
    });
    return response.text || "Ringkasan tidak tersedia.";
  } catch (error) {
    console.error("Error generating summary:", error);
    return content.substring(0, 100) + "...";
  }
}

export async function enhanceArticle(title: string, content: string): Promise<{ content: string; excerpt: string }> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Gunakan artikel ini dan tingkatkan kualitas bahasanya agar lebih menarik bagi pembaca umum. Judul: ${title}. Konten: ${content}. Berikan output dalam format JSON dengan key 'content' (artikel yang diperbaiki) dan 'excerpt' (ringkasan 2 kalimat).`,
      config: {
        responseMimeType: "application/json"
      }
    });
    
    const result = JSON.parse(response.text);
    return {
      content: result.content,
      excerpt: result.excerpt
    };
  } catch (error) {
    console.error("Error enhancing article:", error);
    return {
      content,
      excerpt: content.substring(0, 100) + "..."
    };
  }
}
