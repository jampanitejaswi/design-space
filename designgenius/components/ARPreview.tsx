"use client"
import { useEffect, useRef } from 'react'

export default function ARPreview({ designImage }: { designImage?: string }) {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_8THWALL_APP_KEY) return
    // Inject 8th Wall script once
    const existing = document.getElementById('xr-8thwall')
    if (existing) return
    const script = document.createElement('script')
    script.id = 'xr-8thwall'
    script.type = 'module'
    script.src = `https://apps.8thwall.com/xrweb?appKey=${process.env.NEXT_PUBLIC_8THWALL_APP_KEY}`
    document.head.appendChild(script)
  }, [])

  return (
    <div className="space-y-2">
      <div ref={containerRef} className="h-64 w-full rounded border bg-black/80 text-white flex items-center justify-center">
        <span>AR Preview will appear here</span>
      </div>
      {designImage && (
        <div className="text-xs text-gray-500">Using design variant for AR projection</div>
      )}
    </div>
  )
}