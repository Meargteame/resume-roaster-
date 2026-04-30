import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize with API key
const apiKey = process.env.GEMINI_API_KEY || '';

if (!apiKey) {
  console.error('❌ GEMINI_API_KEY is not set!');
}

const genAI = new GoogleGenerativeAI(apiKey);

export interface RoastResult {
  score: number;
  verdict: string;
  severity: string;
  roast: string;
  fixes: string[];
  reviewTime: number;
}

export async function analyzeResume(base64Pdf: string): Promise<RoastResult> {
  const startTime = Date.now();

  try {
    const modelName = 'gemini-1.5-flash';
    console.log(`🤖 Using model: ${modelName}`);
    
    // Use gemini-1.5-flash for better availability and lower cost
    const model = genAI.getGenerativeModel({ 
      model: modelName,
    });

    const prompt = `You are a brutally honest resume critic. Analyze this resume and provide:

1. A score from 0-100 (be harsh but fair)
2. A verdict label (2-3 words like "AGGRESSIVELY VAGUE", "PAINFULLY GENERIC", "SURPRISINGLY SOLID", etc.)
3. A severity badge: "Needs work" (0-40), "Getting there" (41-70), "Pretty good" (71-85), "Excellent" (86-100)
4. A roast (2-3 sentences, witty and pointed, calling out specific weak points)
5. Three concrete fixes with specific examples

Format your response as JSON:
{
  "score": 31,
  "verdict": "AGGRESSIVELY VAGUE",
  "severity": "Needs work",
  "roast": "Your roast here...",
  "fixes": [
    "Fix 1 with specific example",
    "Fix 2 with specific example", 
    "Fix 3 with specific example"
  ]
}

Be specific, be harsh where needed, but be constructive. Focus on: weak verbs, missing metrics, vague descriptions, formatting issues, irrelevant skills, and lack of impact.`;

    const result = await model.generateContent([
      {
        inlineData: {
          mimeType: 'application/pdf',
          data: base64Pdf,
        },
      },
      { text: prompt },
    ]);

    const response = await result.response;
    const text = response.text();

    const endTime = Date.now();
    const reviewTime = Math.round((endTime - startTime) / 1000);

    // Extract JSON from response (Gemini might wrap it in markdown)
    let jsonText = text.trim();
    if (jsonText.startsWith('```json')) {
      jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
    } else if (jsonText.startsWith('```')) {
      jsonText = jsonText.replace(/```\n?/g, '');
    }

    const parsedResult = JSON.parse(jsonText);

    return {
      ...parsedResult,
      reviewTime,
    };
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    
    // Provide more helpful error messages
    if (error.status === 403) {
      throw new Error('Gemini API key is invalid or API is not enabled. Please check your API key at https://aistudio.google.com/app/apikey');
    }
    
    throw new Error(`Failed to analyze resume with Gemini: ${error.message || 'Unknown error'}`);
  }
}
