import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { SYSTEM_INSTRUCTION } from '../constants';

// Initialize the API client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateChatResponse = async (
  history: { role: 'user' | 'model'; text: string }[],
  newMessage: string
): Promise<string> => {
  try {
    // Construct the chat history for the model
    // Note: In a real app, we would use ai.chats.create() for stateful history,
    // but for simplicity in this stateless service wrapper, we'll append context manually
    // or just use a single turn generation with history in context if needed.
    // However, Gemini 2.5 supports multi-turn well via the chat API. Let's use that.
    
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const response: GenerateContentResponse = await chat.sendMessage({
      message: newMessage
    });

    return response.text || "I'm having trouble retrieving that shot. Try again?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm taking a hydration break. Please try again later.";
  }
};