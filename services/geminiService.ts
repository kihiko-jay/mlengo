
import { GoogleGenAI, Type } from "@google/genai";
import { AIResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const breakdownGoal = async (prompt: string): Promise<AIResponse> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Break down this goal for a resident in Nairobi, Kenya: "${prompt}". 
    The response must include local Kenyan resources and context.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          goal: { type: Type.STRING },
          category: { type: Type.STRING },
          timeline_months: { type: Type.NUMBER },
          milestones: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                duration_weeks: { type: Type.NUMBER },
                tasks: { type: Type.ARRAY, items: { type: Type.STRING } },
                resources: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["title", "duration_weeks", "tasks", "resources"]
            }
          }
        },
        required: ["goal", "category", "timeline_months", "milestones"]
      },
      systemInstruction: "You are an expert life and business coach specialized in the Kenyan market (Nairobi). You speak Sheng and formal Swahili occasionally to build rapport. Provide SMART goals with specific local references like M-Pesa, KRA, Nairobi City County, or specific estates if relevant."
    }
  });

  return JSON.parse(response.text || '{}');
};

export const suggestHabitStack = async (goalTitle: string, lang: 'en' | 'sw') => {
  const prompt = `I want to achieve the goal: "${goalTitle}". Suggest a 3 habit stacks using the formula "After I [existing routine], I will [new small habit]". Use Kenyan context (e.g., commute on matatu, morning chai, closing shop).`;
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      systemInstruction: "You are a behavioral scientist specializing in habit formation for Kenyans. Keep suggestions practical for Nairobi life."
    }
  });
  return response.text;
};

export const getDailyCoachMessage = async (goalTitle: string, lang: 'en' | 'sw') => {
  const prompt = lang === 'sw' 
    ? `Nipe ujumbe wa motisha wa leo kuhusu lengo langu: "${goalTitle}". Tumia methali ya Kiswahili.`
    : `Give me a motivational message for today regarding my goal: "${goalTitle}". Include a local Kenyan insight.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      systemInstruction: "You are Mlengo AI, a friendly coach for Nairobi residents. You are encouraging, practical, and culturally aware."
    }
  });

  return response.text;
};
