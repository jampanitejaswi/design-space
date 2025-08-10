import { getOpenAI, OPENAI_MODEL } from '@/lib/openai'

export const runtime = 'edge'

export async function POST() {
  try {
    const system = 'You are an expert interior design critic. Provide concise, actionable feedback about layout, lighting, color harmony, and furniture scale.'
    const user = 'Critique the current design. Focus on natural lighting pathways, functional flow, and suggestions for improvements.'
    const openai = getOpenAI()
    const resp = await openai.chat.completions.create({
      model: OPENAI_MODEL,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ],
      temperature: 0.4,
    } as any)
  
    const feedback = resp.choices?.[0]?.message?.content ?? 'No feedback'
    return Response.json({ feedback })
  } catch (e: any) {
    return new Response(e.message || 'Error', { status: 500 })
  }
}