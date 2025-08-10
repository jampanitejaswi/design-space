"use client"
import { useCallback, useRef, useState } from 'react'
import SketchCanvas from './SketchCanvas'
import VoicePrompt from './VoicePrompt'

export default function UploadPanel({ onFiles, onSketch, onVoicePrompt }: {
  onFiles: (files: File[]) => void
  onSketch: (scene: any) => void
  onVoicePrompt: (text: string) => void
}) {
  const [isDragging, setIsDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const files = Array.from(e.dataTransfer.files).filter(f => /pdf|image\//.test(f.type))
    onFiles(files)
  }, [onFiles])

  const handleBrowse = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files) : []
    onFiles(files)
  }, [onFiles])

  return (
    <div className="space-y-4">
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`flex h-40 items-center justify-center rounded border-2 border-dashed ${isDragging ? 'border-brand-600 bg-brand-50' : 'border-gray-300'}`}
      >
        <div className="text-center">
          <p className="font-medium">Drag & drop floor plans (PDF/JPEG), room photos</p>
          <button className="mt-2 rounded border px-3 py-1 text-sm" onClick={() => inputRef.current?.click()}>Browse</button>
          <input ref={inputRef} type="file" multiple className="hidden" accept="application/pdf,image/*" onChange={handleBrowse} />
        </div>
      </div>

      <div>
        <p className="mb-2 font-medium">Hand-drawn sketch</p>
        <SketchCanvas onChange={onSketch} />
      </div>

      <div>
        <p className="mb-2 font-medium">Voice to prompt</p>
        <VoicePrompt onPrompt={onVoicePrompt} />
      </div>
    </div>
  )
}