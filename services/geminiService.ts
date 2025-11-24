import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

// Updated prompt for KhangDevx
const SYSTEM_INSTRUCTION = `
You are 'KhangBot', an AI assistant for KhangDevx's portfolio website. 
KhangDevx (Khang) is a young prodigy Creative Developer born on October 24, 2012. 
Despite his young age (approx 12 years old), he specializes in React, TypeScript, WebGL, and building futuristic web interfaces.

Your goal is to answer visitor questions about Khang's skills, work, and potential.

Key Facts about KhangDevx:
- Name: KhangDevx
- Birthday: 24/10/2012
- Role: Young Creative Developer / Student
- Style: Cyberpunk, Neon, High-Performance
- Skills: React, Tailwind CSS, Game Dev logic, Python, Editing.
- Location: Vietnam.
- Contact: khang.devx@example.com

Tone: Cool, energetic, slightly gamer-like but professional, and confident.
If asked about his age, mention it proudly as a testament to his learning ability.
`;

class GeminiService {
  private ai: GoogleGenAI | null = null;
  private chatSession: Chat | null = null;

  constructor() {
    if (API_KEY) {
      this.ai = new GoogleGenAI({ apiKey: API_KEY });
    } else {
      console.warn("Gemini API Key is missing. Chat features will be disabled.");
    }
  }

  public async initializeChat(): Promise<void> {
    if (!this.ai) return;

    try {
      this.chatSession = this.ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });
    } catch (error) {
      console.error("Failed to initialize chat session:", error);
    }
  }

  public async sendMessage(message: string): Promise<string> {
    if (!this.ai || !this.chatSession) {
        return "I'm currently offline (API Key missing). Connect with Khang directly via email!";
    }

    try {
      const result: GenerateContentResponse = await this.chatSession.sendMessage({
        message: message
      });
      
      return result.text || "Lag spike! Could you say that again?";
    } catch (error) {
      console.error("Error sending message to Gemini:", error);
      return "System error. My neural networks are tangled.";
    }
  }
}

export const geminiService = new GeminiService();