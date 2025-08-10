import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="py-12">
      <h1 className="text-4xl font-bold tracking-tight">DesignGenius</h1>
      <p className="mt-2 text-gray-600">AI-powered interior design: upload, style, and preview instantly.</p>
      <div className="mt-8 flex gap-4">
        <Link className="rounded bg-brand-600 px-4 py-2 font-medium text-white hover:bg-brand-700" href="/design">Open Studio</Link>
        <Link className="rounded border px-4 py-2 font-medium hover:bg-gray-50" href="/community">Community Battles</Link>
      </div>
    </main>
  )
}