"use client"
import dynamic from 'next/dynamic'
import { useCallback } from 'react'

const Excalidraw = dynamic(async () => (await import('@excalidraw/excalidraw')).Excalidraw, { ssr: false })

export default function SketchCanvas({ onChange }: { onChange: (scene: any) => void }) {
  const handleChange = useCallback((elements: any, appState: any, files: any) => {
    onChange({ elements, appState, files })
  }, [onChange])

  return (
    <div className="h-[300px] border rounded">
      <Excalidraw onChange={handleChange} />
    </div>
  )
}