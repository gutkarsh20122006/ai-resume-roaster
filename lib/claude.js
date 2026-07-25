import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

const SYSTEM_PROMPT = `You are a brutally honest senior technical recruiter and resume coach.
Review the resume below and deliver a "roast" review that is direct, specific, and actionable.

Return ONLY a valid JSON object with this exact shape (no markdown, no explanation):
{
  "score": <number between 0 and 100>,
  "feedback": [
    {
      "category": "<one of: Content, Formatting, Impact, Keywords, Structure, Grammar/Tone>",
      "title": "<short punchy title, 2-6 words>",
      "body": "<2-4 sentences explaining the issue and exactly how to fix it>"
    },
    ...provide 5 to 6 feedback items
  ]
}

Rules:
- Score honestly. A mediocre resume should get 50-65, a good one 75-85, excellent 90+.
- Each feedback item must be specific and actionable.
- Be direct but constructive — no generic fluff.
- Do not include any text outside the JSON object.`

export async function roastResume(text) {
  const response = await anthropic.messages.create({
    model: 'claude-3-5-sonnet-20241022',
    max_tokens: 2048,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: 'user',
        content: `Resume text:\n\n${text.slice(0, 12000)}`,
      },
    ],
  })

  const raw = response.content[0].text

  let cleaned = raw.trim()
  if (cleaned.startsWith('```json')) {
    cleaned = cleaned.replace(/^```json\s*/, '').replace(/\s*```$/, '')
  } else if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```\s*/, '').replace(/\s*```$/, '')
  }

  try {
    const parsed = JSON.parse(cleaned)
    return {
      score: Number(parsed.score) || 0,
      feedback: Array.isArray(parsed.feedback) ? parsed.feedback : [],
    }
  } catch (err) {
    console.error('Failed to parse Claude response:', raw)
    throw new Error('Invalid response format from AI reviewer')
  }
}
