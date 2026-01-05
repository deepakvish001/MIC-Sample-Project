import { GoogleGenAI, Type } from "@google/genai";

// Initialize Gemini API with the required apiKey format from environment variables.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getBusinessInsights = async (context: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze the following retail data and provide strategic recommendations for a social commerce platform. Focus on reducing RTO (Return to Origin) and improving reseller margins.
      
      Data Context: ${context}
      
      Return a JSON object with:
      - insights (array of strings)
      - recommendedDynamicPricingAdjustment (percentage)
      - riskAssessment (low, medium, high)
      - topSellingCategories (array of strings)`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            insights: { type: Type.ARRAY, items: { type: Type.STRING } },
            recommendedDynamicPricingAdjustment: { type: Type.NUMBER },
            riskAssessment: { type: Type.STRING },
            topSellingCategories: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["insights", "recommendedDynamicPricingAdjustment", "riskAssessment", "topSellingCategories"]
        }
      }
    });

    // Directly access the .text property from the response object.
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini API Error:", error);
    return null;
  }
};

export const predictRTO = async (orderData: any) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Predict the probability of RTO (Return to Origin) for this social commerce order. 
      Factors: Customer location tier, payment mode, reseller track record, category.
      Order Data: ${JSON.stringify(orderData)}`,
      config: {
        // Using responseSchema for deterministic structured output.
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            probability: { 
              type: Type.NUMBER, 
              description: "A single number between 0 and 100 representing probability percentage." 
            }
          },
          required: ["probability"]
        },
        thinkingConfig: { thinkingBudget: 0 }
      }
    });

    // Parsing the JSON response text to get the probability.
    const result = JSON.parse(response.text || '{"probability": 15}');
    return result.probability;
  } catch (error) {
    console.error("Gemini API RTO Prediction Error:", error);
    return 20; // Default safety fallback
  }
};