import { generateImageFromPrompt } from '@/lib/stability'

export const runtime = 'edge'

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json()
    if (!prompt) return new Response('Missing prompt', { status: 400 })
    const image = await generateImageFromPrompt(prompt)
    return Response.json({ image })
  } catch (e: any) {
    return new Response(e.message || 'Error', { status: 500 })
  }
}