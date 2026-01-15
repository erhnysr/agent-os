import { generateText } from "ai"

export const maxDuration = 30

export async function POST(req: Request) {
  const { prompt, app } = await req.json()

  const systemPrompt = getSystemPrompt(app)

  const { text } = await generateText({
    model: "anthropic/claude-sonnet-4-20250514",
    system: systemPrompt,
    prompt,
    maxOutputTokens: 500,
  })

  return Response.json({ text })
}

function getSystemPrompt(app: string): string {
  const prompts: Record<string, string> = {
    terminal: `You are analyzing terminal commands. Provide brief, helpful analysis including:
- What the command does
- Any potential risks
- Suggested improvements
Keep responses under 3 sentences.`,

    calendar: `You are a calendar assistant. Parse event requests and respond with JSON:
{
  "title": "event title",
  "date": "suggested date",
  "time": "suggested time", 
  "duration": "duration in minutes",
  "conflicts": "any potential conflicts"
}`,

    notes: `You are a note categorizer. Analyze the note and respond with JSON:
{
  "category": "suggested category",
  "tags": ["tag1", "tag2"],
  "summary": "one sentence summary",
  "actionItems": ["any action items found"]
}`,

    docker: `You are a Docker assistant. Analyze the action and respond with JSON:
{
  "action": "the action to take",
  "risk": "low/medium/high",
  "reasoning": "why this action is appropriate",
  "requiresApproval": true/false
}`,
  }

  return prompts[app] || prompts.terminal
}
