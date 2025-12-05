

export type Gender = 'Male' | 'Female' | 'Unisex';

export type BodyType = 
  | 'Tall' 
  | 'Skinny' 
  | 'Short' 
  | 'Muscular' 
  | 'Average' 
  | 'Curvy' 
  | 'Athletic';

export type SkinTone = 'Fair' | 'Light' | 'Medium' | 'Olive' | 'Tan' | 'Dark' | 'Deep';
export type HairLength = 'Bald' | 'Short' | 'Medium' | 'Long';
export type HairColor = 'Black' | 'Brown' | 'Blonde' | 'Red' | 'Gray' | 'White' | 'Colorful';
export type EyeColor = 'Brown' | 'Blue' | 'Green' | 'Hazel' | 'Gray' | 'Amber';

export interface UserProfile {
  name?: string;
  gender: Gender;
  bodyType: BodyType;
  height?: string;
  weight?: string;
  skinTone?: SkinTone;
  hairLength?: HairLength;
  hairColor?: HairColor;
  eyeColor?: EyeColor;
}

// Gemini Response Structure
export interface OutfitItem {
  top: string;
  bottom: string;
  layer?: string;
  shoes: string;
  accessories: string;
  colorPalette: string;
  reason: string;
  costBreakdown?: string; // e.g. "Top: ₹300, Jeans: ₹500"
  outfitCost?: string; // e.g. "₹800"
}

export interface HairStyleItem {
  name: string;
  reason: string;
  maintenance: 'Easy' | 'Medium' | 'Hard';
}

export interface ShoeItem {
  type: string;
  occasion: 'Daily' | 'College' | 'Sports' | 'Formal';
  reason: string;
}

export interface ColorAdvice {
  tops: string[];
  bottoms: string[];
  jackets: string[];
  shoes: string[];
  accessories: string[];
  bestPalettes: string[];
  avoidColors: string[];
}

export interface StylistResponse {
  casualOutfits: OutfitItem[];
  formalOutfits: OutfitItem[];
  hairStyles: HairStyleItem[];
  shoeRecommendations: ShoeItem[];
  colorAnalysis: ColorAdvice;
  proTips: string[];
  shoppingAdvice: {
    buy: string[];
    avoid: string[];
    hacks: string[];
    brands: string[];
  };
}

// --- NEW FEATURE TYPES ---

export interface MoodResponse {
  outfit: OutfitItem;
  hairstyle: string;
  perfume: string;
  vibeDescription: string;
}

export interface ApprovalResponse {
  outfit: OutfitItem;
  groomingTips: string[];
  teacherVerdict: string;
}

export interface RoastResponse {
  roast: string;
  improvementTips: string[];
  score: number; // 1-10
}

export interface CringeResponse {
  verdict: 'Cringe' | 'Outdated' | 'Overdressed' | 'Underdressed' | 'Elegant' | 'Fire';
  explanation: string;
  alternatives: string[];
}

export interface BudgetResponse {
  outfits: OutfitItem[];
  totalCostEstimate: string;
  moneySavingHacks: string[];
}

export interface GlowUpResponse {
  week1: string[];
  week2: string[];
  week3: string[];
  week4: string[];
  groomingChecklist: string[];
}

export interface SocialResponse {
  outfit: OutfitItem;
  bestPose: string;
  lightingTip: string;
  cameraAngle: string;
}

export interface SkincareResponse {
  morningRoutine: string[];
  eveningRoutine: string[];
  weeklyTreatments: string[];
  productRecommendations: string[];
  dosAndDonts: string[];
}