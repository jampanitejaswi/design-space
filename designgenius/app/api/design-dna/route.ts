import { type DNAVectorPoint } from '@/lib/types'

export const runtime = 'edge'

function euclidean(a: number[], b: number[]) {
  let sum = 0
  for (let i = 0; i < a.length; i++) sum += (a[i] - b[i]) ** 2
  return Math.sqrt(sum)
}

function add(a: number[], b: number[]) {
  return a.map((v, i) => v + b[i])
}

function div(a: number[], d: number) { return a.map(v => v / d) }

export async function POST(req: Request) {
  try {
    const { points, k = 3 } = await req.json() as { points: DNAVectorPoint[], k?: number }
    if (!Array.isArray(points) || points.length < k) return new Response('Insufficient points', { status: 400 })

    const vectors = points.map(p => [...p.colorHistogram, ...p.furnitureEmbedding])
    let centroids = vectors.slice(0, k)
    let changed = true
    let iter = 0
    const MAX_ITER = 30

    while (changed && iter++ < MAX_ITER) {
      const clusters: number[][][] = Array.from({ length: k }, () => [])
      for (const v of vectors) {
        let best = 0, bestDist = Infinity
        for (let i = 0; i < k; i++) {
          const d = euclidean(v, centroids[i])
          if (d < bestDist) { best = i; bestDist = d }
        }
        clusters[best].push(v)
      }
      changed = false
      for (let i = 0; i < k; i++) {
        const cluster = clusters[i]
        if (cluster.length === 0) continue
        let sum = new Array(vectors[0].length).fill(0)
        for (const v of cluster) sum = add(sum, v)
        const next = div(sum, cluster.length)
        if (euclidean(next, centroids[i]) > 1e-6) { centroids[i] = next; changed = true }
      }
    }

    const centroid = centroids[0]
    const colorBins = centroid.slice(0, points[0].colorHistogram.length)
    const furniture = centroid.slice(points[0].colorHistogram.length)

    return Response.json({ centroidColorHistogram: colorBins, centroidFurnitureEmbedding: furniture, clusterK: k })
  } catch (e: any) {
    return new Response(e.message || 'Error', { status: 500 })
  }
}