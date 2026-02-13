
import { GoogleGenAI, Type } from "@google/genai";

export const getAIInsights = async (context: any) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze the following academic fee and loan data and provide 3 key business insights for a finance team. Data context: ${JSON.stringify(context)}`,
    config: {
      temperature: 0.7,
      topK: 40,
      topP: 0.95,
    },
  });
  return response.text;
};

export const chatWithGemini = async (message: string, history: any[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const chat = ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: 'You are EduFinance Pro AI, a specialist in University Fee analysis, loan structures, and commissions. Help users analyze their dashboard data.',
    },
  });

  const response = await chat.sendMessage({ message });
  return response.text;
};
