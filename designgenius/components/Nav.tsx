"use client"
import Link from 'next/link'
import { UserButton } from '@clerk/nextjs'

export default function Nav() {
  return (
    <nav className="flex items-center justify-between py-4">
      <Link href="/" className="text-xl font-semibold">DesignGenius</Link>
      <div className="flex items-center gap-4">
        <Link href="/design" className="text-sm">Studio</Link>
        <Link href="/community" className="text-sm">Community</Link>
        <UserButton afterSignOutUrl="/" />
      </div>
    </nav>
  )
}