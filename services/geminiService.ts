
import { GoogleGenAI } from "@google/genai";
import type { GroundingChunk } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const parseKeywords = (text: string): string[] => {
  return text
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.startsWith('-') || line.startsWith('*'))
    .map(line => line.substring(1).trim())
    .filter(Boolean);
};

export const findKeywordGaps = async (topic: string): Promise<{ keywords: string[], sources: GroundingChunk[] }> => {
  const prompt = `
    As an expert SEO and market research analyst, your task is to identify content gaps for a given topic.
    The user is looking for questions people are asking online for which there are no clear, definitive, or sufficient solutions.

    Based on your analysis of Google Search results for the topic "${topic}", generate a list of question-based keywords.
    These keywords should start with interrogative words like "what", "how", "when", "where", "why", "who", "are", "can", "do", "is".

    Focus on questions that imply a problem, a need for a tutorial, or a lack of information.

    The topic is: "${topic}"

    Please format your response as a simple markdown bulleted list. Each bullet point should be a single question keyword.
    For example:
    - How to fix a specific problem related to the topic
    - What is the best way to achieve something in the topic
    - When to avoid a common pitfall in the topic
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const keywordsText = response.text;
    if (!keywordsText) {
      throw new Error("Received an empty response from the API.");
    }
    
    const keywords = parseKeywords(keywordsText);
    const sources = (response.candidates?.[0]?.groundingMetadata?.groundingChunks as GroundingChunk[]) || [];

    if (keywords.length === 0) {
        console.warn("Could not parse any keywords from the response:", keywordsText);
        return { keywords: ["The model couldn't find specific question gaps, but you can explore the sources below for insights."], sources };
    }

    return { keywords, sources };
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to communicate with the Gemini API. Please check your connection and API key.");
  }
};
