import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function getPairingSuggestion(itemName: string, category: string, subCategory: string): Promise<string> {
  if (!process.env.GEMINI_API_KEY) return "Der Chef empfiehlt: Ein kühles Getränk dazu!";

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Du bist ein erfahrener Oberkellner im Palmenhaus in Wien. 
      Ein Gast bestellt: ${itemName} (Kategorie: ${category}, Unterkategorie: ${subCategory}).
      Gib eine kurze, charmante Empfehlung für eine passende Begleitung (Getränk zu Essen, Snack zu Getränk).
      Maximal 15 Wörter. Wiener Schmäh ist erwünscht.`,
    });
    
    return response.text || "Der Chef meint: Des passt perfekt!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Der Chef meint: Des passt perfekt!";
  }
}
