"use client"
import { useEffect, useRef, useState } from 'react'

export default function VoicePrompt({ onPrompt }: { onPrompt: (text: string) => void }) {
  const [isRecording, setIsRecording] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const recognitionRef = useRef<any>(null)

  useEffect(() => {
    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition()
      recognition.continuous = false
      recognition.interimResults = false
      recognition.lang = 'en-US'
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript
        onPrompt(transcript)
        setIsRecording(false)
      }
      recognition.onerror = (e: any) => {
        setError(e.error || 'Speech recognition error')
        setIsRecording(false)
      }
      recognitionRef.current = recognition
    }
  }, [onPrompt])

  const start = () => {
    setError(null)
    if (recognitionRef.current) {
      setIsRecording(true)
      recognitionRef.current.start()
    } else {
      setError('SpeechRecognition not supported in this browser')
    }
  }

  const stop = () => {
    recognitionRef.current?.stop()
    setIsRecording(false)
  }

  return (
    <div className="flex items-center gap-2">
      <button onClick={isRecording ? stop : start} className={`rounded px-3 py-2 text-white ${isRecording ? 'bg-red-600' : 'bg-brand-600 hover:bg-brand-700'}`}>
        {isRecording ? 'Stop' : 'Speak'}
      </button>
      {error && <span className="text-sm text-red-600">{error}</span>}
    </div>
  )
}