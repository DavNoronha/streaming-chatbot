import { generateText } from 'ai';
import { anthropic } from '@ai-sdk/anthropic';
// modelo barato e rápido pra estudar: anthropic('claude-haiku-4-5')

type Message = {
  role: 'user' | 'assistant'
  content: string
}

export async function POST(request: Request) {
  const { messages }: { messages: Message[] } = await request.json()

  try {
    const result = await generateText({
      model: anthropic('claude-haiku-4-5'),
      messages,
    });

    return Response.json({ message: result.text })
  } catch (error) {
    console.error('Error generating text:', error)
    return Response.json({ error: 'Failed to generate text' }, { status: 500 })
  }
}
