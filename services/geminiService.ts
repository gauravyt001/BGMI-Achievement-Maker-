import { GoogleGenAI, Modality } from "@google/genai";

// Ensure API key is present
const apiKey = process.env.API_KEY;
if (!apiKey) {
  console.error("API_KEY is missing from environment variables");
}

const ai = new GoogleGenAI({ apiKey: apiKey || 'DUMMY_KEY_FOR_BUILD' });

/**
 * Edits a badge image based on a text prompt using Gemini 2.5 Flash Image.
 * @param base64Image The base64 encoded string of the original badge image (without data:image/png;base64, prefix if possible, but we handle it).
 * @param prompt The text instruction for editing (e.g., "Add fire effects").
 * @returns A Promise resolving to the base64 string of the generated image.
 */
export const editBadgeWithGemini = async (base64Image: string, prompt: string): Promise<string> => {
  try {
    // Clean base64 string if it includes the data URL prefix
    const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg);base64,/, '');

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType: 'image/png',
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    const parts = response.candidates?.[0]?.content?.parts;
    if (parts && parts[0]?.inlineData) {
      return parts[0].inlineData.data;
    } else {
      throw new Error("No image data returned from Gemini.");
    }
  } catch (error) {
    console.error("Gemini Image Edit Error:", error);
    throw error;
  }
};
