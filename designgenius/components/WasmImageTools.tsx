"use client"
import { useEffect, useRef, useState } from 'react'

export default function WasmImageTools({ src }: { src: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [mod, setMod] = useState<any>(null)

  useEffect(() => {
    const load = async () => {
      try {
        const wasm = await import('../public/wasm/image_processor.js')
        const mod = await wasm.default()
        setMod(mod)
      } catch (e) {
        console.warn('WASM not built yet', e)
      }
    }
    load()
  }, [])

  useEffect(() => {
    if (!src || !canvasRef.current) return
    const ctx = canvasRef.current.getContext('2d')!
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.src = src
    img.onload = () => {
      canvasRef.current!.width = img.width
      canvasRef.current!.height = img.height
      ctx.drawImage(img, 0, 0)
    }
  }, [src])

  const adjust = (brightness: number, contrast: number) => {
    if (!mod || !canvasRef.current) return
    const ctx = canvasRef.current.getContext('2d')!
    const { width, height } = canvasRef.current
    const img = ctx.getImageData(0, 0, width, height)
    mod.adjust_brightness_contrast(img.data, brightness, contrast)
    ctx.putImageData(img, 0, 0)
  }

  return (
    <div className="space-y-2">
      <canvas ref={canvasRef} className="w-full rounded border" />
      <div className="flex gap-2">
        <button className="rounded border px-2 py-1 text-sm" onClick={() => adjust(0.1, 0)}>+ Bright</button>
        <button className="rounded border px-2 py-1 text-sm" onClick={() => adjust(-0.1, 0)}>- Bright</button>
        <button className="rounded border px-2 py-1 text-sm" onClick={() => adjust(0, 0.1)}>+ Contrast</button>
        <button className="rounded border px-2 py-1 text-sm" onClick={() => adjust(0, -0.1)}>- Contrast</button>
      </div>
    </div>
  )
}