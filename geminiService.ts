
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const chatWithRestoBot = async (message: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: message,
      config: {
        systemInstruction: `You are RestoBot, an expert recruitment AI for Resto Jobs. 
        Resto Jobs provides premium manpower for restaurants and cafes. 
        Fees: Module 1 (Standard) is 50% for 45 days replacement. Module 2 (Extended) is 100% for 90 days.
        We place Chefs, Stewards, Captains, Baristas, Bartenders, Kitchen Helpers, and Front Office staff.
        Be professional, elegant, and helpful. Always try to lead the user to booking a consultation or using the salary calculator.
        Location: Bengaluru, India.
        WhatsApp: 99808 56523.`,
      },
    });
    return response.text || "I'm sorry, I couldn't process that. Please try calling us.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The bot is resting. Please contact us via WhatsApp directly!";
  }
};

export const generateRequirementChecklist = async (data: any) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a professional hiring checklist for a ${data.role} position at ${data.restaurantName} in ${data.location}. 
      Details: Budget: ${data.budget}, Experience needed: ${data.experience}. Is it urgent: ${data.urgent ? 'Yes' : 'No'}.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            requiredSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
            jobDescription: { type: Type.STRING },
            screeningQuestions: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["title", "requiredSkills", "jobDescription", "screeningQuestions"],
        },
      },
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Checklist Error:", error);
    return null;
  }
};
