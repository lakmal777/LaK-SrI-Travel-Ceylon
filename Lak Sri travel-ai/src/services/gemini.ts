import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;
const genAI = new GoogleGenAI({ apiKey: apiKey || "" });

export interface Itinerary {
  destination: string;
  summary: string;
  highlights: string[];
  days: {
    day: number;
    title: string;
    activities: {
      time: string;
      description: string;
      location: string;
    }[];
  }[];
  packingList: string[];
}

export async function generateItinerary(prompt: string): Promise<Itinerary> {
  const model = genAI.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [{ role: "user", parts: [{ text: `Create a detailed travel itinerary for: ${prompt}. Return the data in a structured JSON format.` }] }],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          destination: { type: Type.STRING },
          summary: { type: Type.STRING },
          highlights: { type: Type.ARRAY, items: { type: Type.STRING } },
          days: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                day: { type: Type.NUMBER },
                title: { type: Type.STRING },
                activities: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      time: { type: Type.STRING },
                      description: { type: Type.STRING },
                      location: { type: Type.STRING },
                    },
                    required: ["time", "description", "location"],
                  },
                },
              },
              required: ["day", "title", "activities"],
            },
          },
          packingList: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["destination", "summary", "highlights", "days", "packingList"],
      },
    },
  });

  const result = await model;
  return JSON.parse(result.text || "{}");
}
