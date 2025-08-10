"use client"
import { useCallback, useMemo, useState } from 'react'
import UploadPanel from '@/components/UploadPanel'
import StyleStudio from '@/components/StyleStudio'
import ARPreview from '@/components/ARPreview'
import DNARadialChart from '@/components/DNARadialChart'
import ThreePreview from '@/components/ThreePreview'
import type { StylePreferences } from '@/lib/types'
import AIDesignCritic from './ai-critic'

export default function DesignPage() {
  const [uploaded, setUploaded] = useState<File[]>([])
  const [sketch, setSketch] = useState<any>(null)
  const [voice, setVoice] = useState<string>('')
  const [generated, setGenerated] = useState<string | null>(null)
  const [dnaBins, setDnaBins] = useState<number[]>(new Array(12).fill(0.2))

  const onFiles = useCallback((files: File[]) => {
    setUploaded(files)
  }, [])

  const onSketch = useCallback((scene: any) => {
    setSketch(scene)
  }, [])

  const onVoicePrompt = useCallback((text: string) => {
    setVoice(text)
  }, [])

  const handleGenerate = useCallback(async (prompt: string, prefs: StylePreferences) => {
    const merged = voice ? `${voice}. ${prompt}` : prompt
    const res = await fetch('/api/generate', { method: 'POST', body: JSON.stringify({ prompt: merged }) })
    if (!res.ok) { console.error(await res.text()); return }
    const data = await res.json()
    setGenerated(data.image)
    const bins = [...dnaBins]
    bins[Math.floor(Math.random()*bins.length)] = Math.random()
    setDnaBins(bins)
  }, [voice, dnaBins])

  const panelClass = useMemo(() => 'rounded border p-4 bg-white', [])

  return (
    <main className="grid grid-cols-1 gap-4 py-6 lg:grid-cols-3">
      <section className={panelClass}>
        <h2 className="mb-3 text-lg font-semibold">Upload</h2>
        <UploadPanel onFiles={onFiles} onSketch={onSketch} onVoicePrompt={onVoicePrompt} />
        <div className="mt-4">
          <ThreePreview />
        </div>
      </section>

      <section className={panelClass}>
        <h2 className="mb-3 text-lg font-semibold">Style Studio</h2>
        <StyleStudio onGenerate={handleGenerate} />
        {generated && (
          <div className="mt-4">
            <img src={generated} alt="Generated design" className="w-full rounded" />
          </div>
        )}
        <div className="mt-4">
          <h3 className="mb-2 font-medium">Style DNA</h3>
          <DNARadialChart bins={dnaBins} />
        </div>
        <div className="mt-4">
          <AIDesignCritic />
        </div>
      </section>

      <section className={panelClass}>
        <h2 className="mb-3 text-lg font-semibold">AR Preview</h2>
        <ARPreview designImage={generated ?? undefined} />
      </section>
    </main>
  )
}