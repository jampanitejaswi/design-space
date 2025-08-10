"use client"
import { db } from '@/lib/firebase'
import { DesignDocument } from '@/lib/types'
import { doc, onSnapshot, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore'
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

interface CollabContextValue {
  design: DesignDocument | null
  update: (patch: Partial<DesignDocument>) => Promise<void>
}

const CollabContext = createContext<CollabContextValue | null>(null)

export function useDesignCollab() {
  const ctx = useContext(CollabContext)
  if (!ctx) throw new Error('useDesignCollab must be used within DesignCollabProvider')
  return ctx
}

export default function DesignCollabProvider({ designId, initial }: { designId: string, initial: DesignDocument }) {
  const [design, setDesign] = useState<DesignDocument | null>(initial)

  useEffect(() => {
    const ref = doc(db, 'designs', designId)
    const unsub = onSnapshot(ref, s => {
      if (s.exists()) setDesign(s.data() as DesignDocument)
      else setDoc(ref, { ...initial, createdAt: Date.now(), updatedAt: Date.now() } as any)
    })
    return () => unsub()
  }, [designId, initial])

  const update = useCallback(async (patch: Partial<DesignDocument>) => {
    const ref = doc(db, 'designs', designId)
    await updateDoc(ref, { ...patch, updatedAt: Date.now() } as any)
  }, [designId])

  const value = useMemo(() => ({ design, update }), [design, update])
  return <CollabContext.Provider value={value}>{/* children come from page layout */}
    {design && (typeof (globalThis as any).React !== 'undefined') && (arguments as any)[0].children}
  </CollabContext.Provider>
}