export const runtime = 'edge'

export async function POST(req: Request) {
  try {
    return new Response('Not implemented in Edge (use client Web Speech API)', { status: 501 })
  } catch (e: any) {
    return new Response(e.message || 'Error', { status: 500 })
  }
}