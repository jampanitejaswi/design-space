"use client"
import * as d3 from 'd3'
import { useEffect, useRef } from 'react'

export interface DNARadialProps {
  bins: number[] // normalized [0,1]
  size?: number
}

export default function DNARadialChart({ bins, size = 220 }: DNARadialProps) {
  const ref = useRef<SVGSVGElement | null>(null)
  useEffect(() => {
    if (!ref.current) return
    const radius = size / 2 - 10
    const svg = d3.select(ref.current)
    svg.selectAll('*').remove()
    const g = svg
      .attr('width', size)
      .attr('height', size)
      .append('g')
      .attr('transform', `translate(${size / 2},${size / 2})`)

    const angle = d3.scaleLinear().domain([0, bins.length]).range([0, Math.PI * 2])
    const r = d3.scaleLinear().domain([0, 1]).range([0, radius])

    const line = d3.lineRadial<number>()
      .angle((_, i) => angle(i))
      .radius((d) => r(d))
      .curve(d3.curveCardinalClosed)

    g.append('path')
      .datum(bins)
      .attr('d', line as any)
      .attr('fill', '#6366f133')
      .attr('stroke', '#6366f1')
      .attr('stroke-width', 2)
  }, [bins, size])

  return <svg ref={ref} />
}