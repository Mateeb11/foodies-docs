'use client'

import { useEffect, useId, useState } from 'react'
import { useTheme } from 'next-themes'

// Renders a ```mermaid code block (converted by remarkMdxMermaid) as an SVG diagram.
export function Mermaid({ chart }: { chart: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  const { resolvedTheme } = useTheme()
  const [svg, setSvg] = useState('')
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const { default: mermaid } = await import('mermaid')
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          fontFamily: 'inherit',
          theme: resolvedTheme === 'dark' ? 'dark' : 'default',
        })
        const { svg } = await mermaid.render(`mmd-${id}-${resolvedTheme}`, chart)
        if (!cancelled) setSvg(svg)
      } catch {
        if (!cancelled) setFailed(true)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [chart, id, resolvedTheme])

  if (failed) {
    return (
      <pre className="my-6 overflow-x-auto rounded-lg border border-border p-4 text-xs">{chart}</pre>
    )
  }
  return (
    <div
      className="mermaid-diagram my-6 flex justify-center overflow-x-auto rounded-lg border border-border bg-background p-4 [&_svg]:max-w-full [&_svg]:h-auto"
      aria-label="Diagram"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}
