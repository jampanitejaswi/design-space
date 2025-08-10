export async function generateImageFromPrompt(prompt: string, seed?: number) {
  const engineId = process.env.STABILITY_ENGINE ?? 'stable-diffusion-xl-1024-v1-0'
  const apiKey = process.env.STABILITY_API_KEY
  if (!apiKey) throw new Error('Missing STABILITY_API_KEY')

  const response = await fetch(`https://api.stability.ai/v1/generation/${engineId}/text-to-image`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      text_prompts: [{ text: prompt }],
      cfg_scale: 8,
      clip_guidance_preset: 'FAST_BLUE',
      height: 1024,
      width: 1024,
      samples: 1,
      steps: 30,
      seed: seed ?? Math.floor(Math.random() * 1_000_000),
    })
  })

  if (!response.ok) {
    const text = await response.text()
    throw new Error(`Stability error: ${response.status} ${text}`)
  }

  const data = await response.json() as any
  const base64 = data.artifacts?.[0]?.base64
  if (!base64) throw new Error('No image in response')
  return `data:image/png;base64,${base64}`
}