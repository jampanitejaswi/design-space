"use client"
import { useState } from 'react'

export default function AIDesignCritic() {
  const [feedback, setFeedback] = useState<string>('')
  const [loading, setLoading] = useState(false)

  const critique = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/critic', { method: 'POST' })
      const data = await res.json()
      setFeedback(data.feedback)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-2">
      <button className="rounded border px-3 py-2 text-sm" onClick={critique} disabled={loading}>{loading ? 'Analyzing…' : 'AI Critique'}</button>
      {feedback && <div className="rounded border bg-gray-50 p-3 text-sm whitespace-pre-wrap">{feedback}</div>}
    </div>
  )
}