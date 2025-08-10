"use client"
import { useEffect, useState } from 'react'
import { db } from '@/lib/firebase'
import { Battle } from '@/lib/types'
import { collection, doc, onSnapshot, orderBy, query, setDoc, updateDoc } from 'firebase/firestore'

export default function CommunityPage() {
  const [battles, setBattles] = useState<Battle[]>([])

  useEffect(() => {
    const q = query(collection(db, 'battles'), orderBy('createdAt', 'desc'))
    const unsub = onSnapshot(q, snap => {
      setBattles(snap.docs.map(d => ({ id: d.id, ...(d.data() as any) })))
    })
    return () => unsub()
  }, [])

  const vote = async (battleId: string, index: number) => {
    const ref = doc(db, 'battles', battleId)
    const battle = battles.find(b => b.id === battleId)
    if (!battle) return
    const key = String(index)
    const count = (battle.votes?.[key] ?? 0) + 1
    await updateDoc(ref, { [`votes.${key}`]: count } as any)
  }

  const seed = async () => {
    const id = crypto.randomUUID()
    await setDoc(doc(db, 'battles', id), {
      title: 'Mid-century vs Scandinavian living room',
      variantImageUrls: [
        'https://images.unsplash.com/photo-1549187774-b4e9b0445b41?q=80&w=800',
        'https://images.unsplash.com/photo-1505691723518-36a5ac3b2d8b?q=80&w=800'
      ],
      votes: {},
      createdBy: 'system',
      createdAt: Date.now(),
    })
  }

  return (
    <main className="py-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Community Battles</h1>
        <button className="rounded border px-3 py-1 text-sm" onClick={seed}>Seed Example</button>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {battles.map(b => (
          <div key={b.id} className="rounded border p-4">
            <h2 className="mb-3 text-lg font-medium">{b.title}</h2>
            <div className="grid grid-cols-2 gap-3">
              {b.variantImageUrls.map((url, i) => (
                <div key={i} className="space-y-2">
                  <img src={url} alt={`Variant ${i+1}`} className="w-full rounded" />
                  <button className="w-full rounded bg-brand-600 px-3 py-2 text-white" onClick={() => vote(b.id, i)}>
                    Vote ({b.votes?.[String(i)] ?? 0})
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}