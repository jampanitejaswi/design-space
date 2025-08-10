export const runtime = 'edge'

export async function GET() {
  const stream = new ReadableStream({
    start(controller) {
      const encoder = new TextEncoder()
      let i = 0
      const timer = setInterval(() => {
        const data = `data: {"type":"ping","t":${Date.now()},"i":${i++}}\n\n`
        controller.enqueue(encoder.encode(data))
      }, 5000)
      return () => clearInterval(timer)
    }
  })
  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive'
    }
  })
}