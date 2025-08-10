"use client"
import { useMemo, useState } from 'react'
import type { StylePreferences } from '@/lib/types'

export default function StyleStudio({ onGenerate }: { onGenerate: (prompt: string, prefs: StylePreferences) => void }) {
  const [prefs, setPrefs] = useState<StylePreferences>({
    selectedStyle: 'mid-century',
    preferredColors: ['walnut', 'emerald'],
    occupancy: 'family',
    sustainabilityPref: true,
  })

  const prompt = useMemo(() => {
    const colors = prefs.preferredColors.join(', ')
    return `A ${prefs.selectedStyle} room with:\n- ${colors} palette\n- ${prefs.occupancy === 'family' ? 'child-safe furniture' : ''}\n- ${prefs.sustainabilityPref ? 'eco-friendly materials' : ''}`
  }, [prefs])

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <label className="col-span-2">
          <span className="text-sm text-gray-600">Style</span>
          <input className="mt-1 w-full rounded border px-3 py-2" value={prefs.selectedStyle} onChange={(e) => setPrefs({ ...prefs, selectedStyle: e.target.value })} />
        </label>
        <label className="col-span-2">
          <span className="text-sm text-gray-600">Preferred colors (comma-separated)</span>
          <input className="mt-1 w-full rounded border px-3 py-2" value={prefs.preferredColors.join(', ')} onChange={(e) => setPrefs({ ...prefs, preferredColors: e.target.value.split(',').map(v => v.trim()).filter(Boolean) })} />
        </label>
        <label>
          <span className="text-sm text-gray-600">Occupancy</span>
          <select className="mt-1 w-full rounded border px-3 py-2" value={prefs.occupancy} onChange={(e) => setPrefs({ ...prefs, occupancy: e.target.value as any })}>
            <option value="single">single</option>
            <option value="couple">couple</option>
            <option value="family">family</option>
            <option value="studio">studio</option>
          </select>
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={prefs.sustainabilityPref} onChange={(e) => setPrefs({ ...prefs, sustainabilityPref: e.target.checked })} />
          <span>Use eco-friendly materials</span>
        </label>
      </div>

      <div>
        <p className="text-sm text-gray-600">Prompt</p>
        <pre className="mt-1 whitespace-pre-wrap rounded border bg-gray-50 p-3 text-sm">{prompt}</pre>
      </div>

      <button className="rounded bg-brand-600 px-4 py-2 font-medium text-white hover:bg-brand-700" onClick={() => onGenerate(prompt, prefs)}>Generate with SDXL</button>
    </div>
  )
}