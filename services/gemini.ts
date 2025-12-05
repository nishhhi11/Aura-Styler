import { GoogleGenAI, Type, Schema } from "@google/genai";
import { UserProfile, StylistResponse, MoodResponse, ApprovalResponse, RoastResponse, CringeResponse, BudgetResponse, GlowUpResponse, SocialResponse, SkincareResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Reuseable schemas
const outfitItemSchema = {
  type: Type.OBJECT,
  properties: {
    top: { type: Type.STRING },
    bottom: { type: Type.STRING },
    layer: { type: Type.STRING },
    shoes: { type: Type.STRING },
    accessories: { type: Type.STRING },
    colorPalette: { type: Type.STRING },
    reason: { type: Type.STRING },
  },
  required: ["top", "bottom", "shoes", "accessories", "colorPalette", "reason"],
};

const fullStyleSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    casualOutfits: { type: Type.ARRAY, items: outfitItemSchema },
    formalOutfits: { type: Type.ARRAY, items: outfitItemSchema },
    hairStyles: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          reason: { type: Type.STRING },
          maintenance: { type: Type.STRING, enum: ["Easy", "Medium", "Hard"] },
        },
        required: ["name", "reason", "maintenance"],
      },
    },
    shoeRecommendations: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          type: { type: Type.STRING },
          occasion: { type: Type.STRING, enum: ["Daily", "College", "Sports", "Formal"] },
          reason: { type: Type.STRING },
        },
        required: ["type", "occasion", "reason"],
      },
    },
    colorAnalysis: {
      type: Type.OBJECT,
      properties: {
        tops: { type: Type.ARRAY, items: { type: Type.STRING } },
        bottoms: { type: Type.ARRAY, items: { type: Type.STRING } },
        jackets: { type: Type.ARRAY, items: { type: Type.STRING } },
        shoes: { type: Type.ARRAY, items: { type: Type.STRING } },
        accessories: { type: Type.ARRAY, items: { type: Type.STRING } },
        bestPalettes: { type: Type.ARRAY, items: { type: Type.STRING } },
        avoidColors: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: ["tops", "bottoms", "jackets", "shoes", "accessories", "bestPalettes", "avoidColors"],
    },
    proTips: { type: Type.ARRAY, items: { type: Type.STRING } },
    shoppingAdvice: {
      type: Type.OBJECT,
      properties: {
        buy: { type: Type.ARRAY, items: { type: Type.STRING } },
        avoid: { type: Type.ARRAY, items: { type: Type.STRING } },
        hacks: { type: Type.ARRAY, items: { type: Type.STRING } },
        brands: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: ["buy", "avoid", "hacks", "brands"],
    },
  },
  required: ["casualOutfits", "formalOutfits", "hairStyles", "shoeRecommendations", "colorAnalysis", "proTips", "shoppingAdvice"],
};

// Helper to construct profile string
const profileStr = (p: UserProfile) => 
  `Name: ${p.name || 'User'}, Gender: ${p.gender}, Body: ${p.bodyType}, Skin: ${p.skinTone}, Hair: ${p.hairColor} (${p.hairLength}), Height: ${p.height}`;

// 0. MAIN STYLIST
export const getStyleAdvice = async (profile: UserProfile): Promise<StylistResponse> => {
  const prompt = `
    You are "AuraStyler", the ultimate Gen Z AI Fashion Stylist.
    User Profile: ${profileStr(profile)}.
    Requirements: 5 Casual Outfits, 3 Formal Outfits, 4 Hairstyles, 4 Shoes, Color Analysis, 5 Pro Tips, Shopping Advice.
    Tone: Trendy, hype, confident, Gen Z slang.
  `;
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: { responseMimeType: "application/json", responseSchema: fullStyleSchema },
  });
  return JSON.parse(response.text!) as StylistResponse;
};

// 1. MOOD MIRROR
export const getMoodBasedFit = async (profile: UserProfile, mood: string): Promise<MoodResponse> => {
  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      outfit: outfitItemSchema,
      hairstyle: { type: Type.STRING },
      perfume: { type: Type.STRING },
      vibeDescription: { type: Type.STRING },
    },
    required: ["outfit", "hairstyle", "perfume", "vibeDescription"],
  };

  const prompt = `User Profile: ${profileStr(profile)}. Mood: ${mood}.
  Generate a FULL outfit that perfectly captures this mood. Suggest a specific perfume scent type (e.g. Woody, Citrus, Vanilla) and a hairstyle tweak.`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: { responseMimeType: "application/json", responseSchema: schema },
  });
  return JSON.parse(response.text!) as MoodResponse;
};

// 2. TEACHER APPROVED
export const getApprovedFit = async (profile: UserProfile, context: string): Promise<ApprovalResponse> => {
  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      outfit: outfitItemSchema,
      groomingTips: { type: Type.ARRAY, items: { type: Type.STRING } },
      teacherVerdict: { type: Type.STRING },
    },
    required: ["outfit", "groomingTips", "teacherVerdict"],
  };

  const prompt = `User Profile: ${profileStr(profile)}. Context: ${context} (School/College/Tuition).
  Generate a smart, disciplined, modest, but stylish outfit approved by strict teachers/parents. Focus on neatness.`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: { responseMimeType: "application/json", responseSchema: schema },
  });
  return JSON.parse(response.text!) as ApprovalResponse;
};

// 3. AI ROAST
export const getRoast = async (profile: UserProfile, outfitDesc: string): Promise<RoastResponse> => {
  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      roast: { type: Type.STRING },
      improvementTips: { type: Type.ARRAY, items: { type: Type.STRING } },
      score: { type: Type.NUMBER },
    },
    required: ["roast", "improvementTips", "score"],
  };

  const prompt = `User Profile: ${profileStr(profile)}. User is wearing: "${outfitDesc}".
  ROAST them. Be funny, savage, Gen Z style, but not abusive. Then give actual helpful tips to fix it.`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: { responseMimeType: "application/json", responseSchema: schema },
  });
  return JSON.parse(response.text!) as RoastResponse;
};

// 4. CRINGE DETECTOR
export const checkCringe = async (profile: UserProfile, outfitDesc: string): Promise<CringeResponse> => {
  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      verdict: { type: Type.STRING, enum: ['Cringe', 'Outdated', 'Overdressed', 'Underdressed', 'Elegant', 'Fire'] },
      explanation: { type: Type.STRING },
      alternatives: { type: Type.ARRAY, items: { type: Type.STRING } },
    },
    required: ["verdict", "explanation", "alternatives"],
  };

  const prompt = `User Profile: ${profileStr(profile)}. Outfit: "${outfitDesc}".
  Analyze if this is Cringe, Outdated, or Fire. Be honest.`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: { responseMimeType: "application/json", responseSchema: schema },
  });
  return JSON.parse(response.text!) as CringeResponse;
};

// 5. BUDGET STYLIST
export const getBudgetFits = async (profile: UserProfile, budget: string): Promise<BudgetResponse> => {
  const budgetOutfitSchema = {
    type: Type.OBJECT,
    properties: {
      top: { type: Type.STRING },
      bottom: { type: Type.STRING },
      layer: { type: Type.STRING },
      shoes: { type: Type.STRING },
      accessories: { type: Type.STRING },
      colorPalette: { type: Type.STRING },
      reason: { type: Type.STRING },
      costBreakdown: { type: Type.STRING },
      outfitCost: { type: Type.STRING }
    },
    required: ["top", "bottom", "shoes", "accessories", "colorPalette", "reason", "costBreakdown", "outfitCost"],
  };

  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      outfits: { type: Type.ARRAY, items: budgetOutfitSchema },
      totalCostEstimate: { type: Type.STRING },
      moneySavingHacks: { type: Type.ARRAY, items: { type: Type.STRING } },
    },
    required: ["outfits", "totalCostEstimate", "moneySavingHacks"],
  };

  const prompt = `User Profile: ${profileStr(profile)}. Budget: ${budget}.
  Create 5 to 8 stylish outfits that fit within this specific budget. 
  Focus on affordable alternatives, specific budget-friendly brands (if applicable to the region or generic affordable types like 'Thrifted', 'Uniqlo basic', 'H&M sale', 'Local Market'), and mix-and-match tricks to maximize the budget.
  Provide a total cost estimate for the wardrobe.
  IMPORTANT: For EACH outfit, provide a 'costBreakdown' string listing the estimated price of each item AND an 'outfitCost' string using the currency implied by the budget.
  Provide specific money-saving hacks.`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: { responseMimeType: "application/json", responseSchema: schema },
  });
  return JSON.parse(response.text!) as BudgetResponse;
};

// 6. GLOW UP TIMELINE
export const getGlowUpPlan = async (profile: UserProfile, currentStyle: string): Promise<GlowUpResponse> => {
  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      week1: { type: Type.ARRAY, items: { type: Type.STRING } },
      week2: { type: Type.ARRAY, items: { type: Type.STRING } },
      week3: { type: Type.ARRAY, items: { type: Type.STRING } },
      week4: { type: Type.ARRAY, items: { type: Type.STRING } },
      groomingChecklist: { type: Type.ARRAY, items: { type: Type.STRING } },
    },
    required: ["week1", "week2", "week3", "week4", "groomingChecklist"],
  };

  const prompt = `User Profile: ${profileStr(profile)}. Current Style: ${currentStyle}.
  Create a 30-day Glow Up plan (4 weeks). Focus on improving fashion, grooming, posture, and confidence.`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: { responseMimeType: "application/json", responseSchema: schema },
  });
  return JSON.parse(response.text!) as GlowUpResponse;
};

// 7. SOCIAL IMAGE ANALYZER
export const getSocialFit = async (profile: UserProfile, event: string): Promise<SocialResponse> => {
  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      outfit: outfitItemSchema,
      bestPose: { type: Type.STRING },
      lightingTip: { type: Type.STRING },
      cameraAngle: { type: Type.STRING },
    },
    required: ["outfit", "bestPose", "lightingTip", "cameraAngle"],
  };

  const prompt = `User Profile: ${profileStr(profile)}. Event: ${event}.
  Generate an outfit that looks best ON CAMERA. Give tips for lighting and posing for Instagram/Photos.`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: { responseMimeType: "application/json", responseSchema: schema },
  });
  return JSON.parse(response.text!) as SocialResponse;
};

// 8. SKINCARE COACH
export const getSkincareRoutine = async (profile: UserProfile, skinType: string, concerns: string[], gender: string, skinTone: string): Promise<SkincareResponse> => {
  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      morningRoutine: { type: Type.ARRAY, items: { type: Type.STRING } },
      eveningRoutine: { type: Type.ARRAY, items: { type: Type.STRING } },
      weeklyTreatments: { type: Type.ARRAY, items: { type: Type.STRING } },
      productRecommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
      dosAndDonts: { type: Type.ARRAY, items: { type: Type.STRING } },
    },
    required: ["morningRoutine", "eveningRoutine", "weeklyTreatments", "productRecommendations", "dosAndDonts"],
  };

  const prompt = `User Profile: Name: ${profile.name}.
  Specific Skincare Profile: Gender: ${gender}, Skin Tone: ${skinTone}, Skin Type: ${skinType}, Concerns: ${concerns.join(', ')}.
  
  Create a personalized Skincare Routine.
  IMPORTANT considerations:
  - If gender is Male, include advice on shaving/beard care if relevant.
  - If skin tone is Dark/Deep, ensure sunscreen recommendations specify "no white cast" or "invisible" formulas, and address hyperpigmentation safely.
  - If skin tone is Fair, emphasize high SPF.
  
  Include specific product ingredients (e.g. 'Vitamin C Serum', 'Niacinamide') suited for this specific combination of skin type and concerns.`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: { responseMimeType: "application/json", responseSchema: schema },
  });
  return JSON.parse(response.text!) as SkincareResponse;
};

// --- IMAGE GENERATION ---
export const generateOutfitImage = async (
  description: string,
  profile: UserProfile
): Promise<string> => {
  const details = [
    profile.skinTone ? `${profile.skinTone} skin tone` : '',
    profile.hairLength && profile.hairLength !== 'Bald' ? `${profile.hairLength}` : '',
    profile.hairColor ? `${profile.hairColor} hair` : '',
    profile.hairLength === 'Bald' ? 'bald head' : '',
    profile.eyeColor ? `${profile.eyeColor} eyes` : '',
    profile.height ? `height approx ${profile.height}` : '',
  ].filter(Boolean).join(", ");

  const prompt = `High-end street style photography of a ${profile.gender} model with a ${profile.bodyType} body type. Features: ${details}. Wearing: ${description}. The image should be cinematic, trendy, aesthetic lighting, 8k resolution, photorealistic, fashion editorial style.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [{ text: prompt }] },
      config: { imageConfig: { aspectRatio: "3:4" } }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image data found in response");
  } catch (error) {
    console.error("Image Gen Error:", error);
    throw error;
  }
};