import { getOpenAI, OPENAI_MODEL } from '@/lib/openai'

export const runtime = 'edge'

export async function POST(req: Request) {
  try {
    const { imageUrls, question } = await req.json()
    if (!Array.isArray(imageUrls) || imageUrls.length === 0) return new Response('Missing imageUrls', { status: 400 })

    const messages: any[] = [
      { role: 'user', content: [
        { type: 'text', text: question ?? 'Analyze style, color palette, and furniture characteristics.' },
        ...imageUrls.map((url: string) => ({ type: 'image_url', image_url: { url } }))
      ]}
    ]

    const openai = getOpenAI()
    const resp = await openai.chat.completions.create({
      model: OPENAI_MODEL,
      messages,
      temperature: 0.2,
    } as any)

    const text = resp.choices?.[0]?.message?.content ?? ''
    return Response.json({ analysis: text })
  } catch (e: any) {
    return new Response(e.message || 'Error', { status: 500 })
  }
}