import Anthropic from '@anthropic-ai/sdk';

// Debug: Check API key
if (!process.env.ANTHROPIC_API_KEY) {
  console.error('❌ ANTHROPIC_API_KEY is not set in environment variables');
  throw new Error('ANTHROPIC_API_KEY is required');
}

console.log('✅ Anthropic API Key found, length:', process.env.ANTHROPIC_API_KEY.length);

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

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

  const message = await anthropic.messages.create({
    model: 'claude-3-5-sonnet-20241022',
    max_tokens: 2000,
    messages: [
      {
        role: 'user',
        content: [
          {
            type: 'document',
            source: {
              type: 'base64',
              media_type: 'application/pdf',
              data: base64Pdf,
            },
          },
          {
            type: 'text',
            text: `You are a brutally honest resume critic. Analyze this resume and provide:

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

Be specific, be harsh where needed, but be constructive. Focus on: weak verbs, missing metrics, vague descriptions, formatting issues, irrelevant skills, and lack of impact.`,
          },
        ],
      },
    ],
  });

  const endTime = Date.now();
  const reviewTime = Math.round((endTime - startTime) / 1000);

  // Parse Claude's response
  const textContent = message.content.find((block) => block.type === 'text');
  if (!textContent || textContent.type !== 'text') {
    throw new Error('No text response from Claude');
  }

  // Extract JSON from response (Claude might wrap it in markdown)
  let jsonText = textContent.text.trim();
  if (jsonText.startsWith('```json')) {
    jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
  } else if (jsonText.startsWith('```')) {
    jsonText = jsonText.replace(/```\n?/g, '');
  }

  const result = JSON.parse(jsonText);
  
  return {
    ...result,
    reviewTime,
  };
}
