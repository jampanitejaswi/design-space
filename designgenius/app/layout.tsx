import type { Metadata } from 'next'
import { ClerkProvider } from '@clerk/nextjs'
import './globals.css'
import Nav from '@/components/Nav'

export const metadata: Metadata = {
  title: 'DesignGenius',
  description: 'AI-powered interior design platform',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className="min-h-screen bg-white text-gray-900">
          <div className="mx-auto max-w-[1600px] px-4">
            <Nav />
            {children}
          </div>
        </body>
      </html>
    </ClerkProvider>
  )
}