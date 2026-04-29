import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    if (file.type !== 'application/pdf') {
      return NextResponse.json({ error: 'Only PDF files are accepted' }, { status: 400 });
    }

    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: 'File size must be under 10MB' }, { status: 400 });
    }

    // Convert file to base64
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const base64 = buffer.toString('base64');

    // Call Claude API with PDF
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
                data: base64,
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
  ],
  "reviewTime": 34
}

Be specific, be harsh where needed, but be constructive. Focus on: weak verbs, missing metrics, vague descriptions, formatting issues, irrelevant skills, and lack of impact.`,
            },
          ],
        },
      ],
    });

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

    return NextResponse.json(result);
  } catch (error) {
    console.error('Error processing resume:', error);
    return NextResponse.json(
      { error: 'Failed to process resume. Please try again.' },
      { status: 500 }
    );
  }
}
