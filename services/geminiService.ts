
import { GoogleGenAI, Type } from "@google/genai";
import { Discipline, TargetLanguage, FeedbackData } from "../types";

export class GeminiService {
  private static ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

  static async generateImagePrompt(discipline: Discipline): Promise<string> {
    const response = await this.ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Create a detailed, educational image generation prompt for the discipline: ${discipline}. 
      The image should be visually rich and suitable for a CLIL activity where a student describes it. 
      Focus on a specific, clear topic like 'The Water Cycle' or 'Ancient Roman Forum'. 
      Return only the prompt text.`,
    });
    return response.text || "An educational scene related to " + discipline;
  }

  static async generateImage(prompt: string): Promise<string> {
    const response = await this.ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("Failed to generate image");
  }

  static async evaluateDescription(
    originalPrompt: string,
    userDescription: string,
    language: TargetLanguage,
    discipline: Discipline
  ): Promise<FeedbackData> {
    const response = await this.ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a CLIL teacher. Evaluate the student's description of an image.
      
      Original Context (Image Prompt): ${originalPrompt}
      Student Description: ${userDescription || "(Empty - provide guidance questions)"}
      Target Language: ${language}
      Discipline: ${discipline}

      If the student description is empty or too short (less than 10 words), focus on 'guidanceQuestions' to help them describe the scene. Do NOT give the solution.
      If the description is provided, correct grammar/syntax in the 'corrections' array and suggest advanced vocabulary in 'vocabularySuggestions'.
      Provide a 'score' from 1 to 10.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            corrections: { type: Type.ARRAY, items: { type: Type.STRING } },
            vocabularySuggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
            guidanceQuestions: { type: Type.ARRAY, items: { type: Type.STRING } },
            score: { type: Type.NUMBER },
            generalFeedback: { type: Type.STRING }
          },
          required: ["corrections", "vocabularySuggestions", "guidanceQuestions", "score", "generalFeedback"]
        }
      }
    });

    return JSON.parse(response.text.trim()) as FeedbackData;
  }
}
