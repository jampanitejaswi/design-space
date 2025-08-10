# DesignGenius

AI-powered interior design platform built with Next.js 14, TypeScript, Tailwind CSS.

## Features
- Multi-modal input: uploads (PDF/JPEG), Excalidraw sketches, voice-to-prompt
- Hyper-personalized AI: SDXL via Stability API, GPT-4o Vision analysis
- Design DNA scanner (k-means) and D3 radial visualization
- AR Instant Preview with 8th Wall, Three.js preview
- Real-time collaboration via Firebase Firestore
- Rust WASM image processing (brightness/contrast)

## Setup
1. Copy `.env.example` to `.env.local` and fill values.
2. Install deps and run:

```bash
npm install
npm run dev
```

Optional: build WASM
```bash
npm run build:wasm
```

Deploy on Vercel. Ensure AI routes run on edge.

## Firebase Schema (Collections)
- `users/{userId}`: UserProfile
- `designs/{designId}`: DesignDocument
- `battles/{battleId}`: Battle

See `lib/types.ts` for TypeScript interfaces.