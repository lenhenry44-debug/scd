import { GoogleGenAI, Type } from "@google/genai";
import { DailyContent, Language, AiResponseError } from '../types';

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found");
  }
  return new GoogleGenAI({ apiKey });
};

// Prompt templates
const SYSTEM_INSTRUCTION = `
You are a Catholic Liturgical Assistant for the Diocese of Simla-Chandigarh. 
Your task is to provide accurate Mass readings, Saint biographies, and spiritual reflections.
You must respect the Liturgical Calendar of the Catholic Church in India.
Output must be strictly in the requested JSON format.
Ensure translations for Hindi and Punjabi are respectful and religiously accurate.
`;

export const fetchDailyContent = async (date: Date, language: Language): Promise<DailyContent | AiResponseError> => {
  try {
    const ai = getAiClient();
    const dateString = date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    
    const prompt = `
      Provide the Catholic daily mass readings, the saint of the day, and a short reflection for ${dateString}.
      Language: ${language}.
      
      Requirements:
      1. Liturgical Color (e.g., Purple, Green, White, Red).
      2. First Reading, Responsorial Psalm, Second Reading (if applicable for Sunday/Feast), and Gospel. Include references (e.g., Mt 5:1-12).
      3. Saint of the Day: Name, short biography (approx 50 words), and a one-sentence lesson/reflection from their life.
      4. A generic daily spiritual reflection (approx 100 words) based on the Gospel.
      
      Return ONLY valid JSON with this schema:
      {
        "date": "string",
        "liturgicalColor": "string",
        "readings": {
          "firstReading": { "reference": "string", "text": "string" },
          "psalm": { "reference": "string", "text": "string" },
          "secondReading": { "reference": "string", "text": "string" } (optional, null if none),
          "gospel": { "reference": "string", "text": "string" }
        },
        "saint": {
          "name": "string",
          "bio": "string",
          "reflection": "string"
        },
        "dailyReflection": "string"
      }
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        // Using a defined schema to ensure type safety
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            date: { type: Type.STRING },
            liturgicalColor: { type: Type.STRING },
            readings: {
              type: Type.OBJECT,
              properties: {
                firstReading: { type: Type.OBJECT, properties: { reference: { type: Type.STRING }, text: { type: Type.STRING } } },
                psalm: { type: Type.OBJECT, properties: { reference: { type: Type.STRING }, text: { type: Type.STRING } } },
                secondReading: { type: Type.OBJECT, properties: { reference: { type: Type.STRING }, text: { type: Type.STRING } }, nullable: true },
                gospel: { type: Type.OBJECT, properties: { reference: { type: Type.STRING }, text: { type: Type.STRING } } },
              }
            },
            saint: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                bio: { type: Type.STRING },
                reflection: { type: Type.STRING },
              }
            },
            dailyReflection: { type: Type.STRING }
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as DailyContent;
    } else {
      throw new Error("Empty response from AI");
    }

  } catch (error) {
    console.error("Error fetching daily content:", error);
    return {
      error: "Failed to load content",
      message: "Please check your internet connection or try again later."
    };
  }
};

export const fetchHymnLyrics = async (title: string, language: Language): Promise<string> => {
  try {
    const ai = getAiClient();
    const prompt = `Provide the lyrics for the Catholic hymn titled "${title}". Language: ${language}. If the specific translation doesn't exist, provide the original English lyrics and a note. Return only the lyrics as plain text with stanzas separated by newlines.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "You are a hymnal assistant.",
      }
    });

    return response.text || "Lyrics not available.";
  } catch (error) {
    console.error("Error fetching lyrics", error);
    return "Could not retrieve lyrics at this time.";
  }
};