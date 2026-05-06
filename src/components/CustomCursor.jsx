import { useEffect } from 'react'
import { useCustomCursor } from '../hooks/useCustomCursor'

export function CustomCursor() {
  const { position, visible, enabled } = useCustomCursor()

  useEffect(() => {
    if (!enabled) return
    document.body.classList.add('cursor-none')
    return () => document.body.classList.remove('cursor-none')
  }, [enabled])

  if (!enabled) return null

  const ringStyle = {
    borderColor: 'color-mix(in srgb, var(--color-text-accent) 55%, transparent)',
    backgroundColor: 'color-mix(in srgb, var(--color-text) 8%, transparent)',
    boxShadow: '0 0 24px color-mix(in srgb, var(--color-text-accent) 35%, transparent)',
  }

  const dotStyle = {
    backgroundColor: 'var(--color-text-accent)',
    boxShadow: '0 0 12px color-mix(in srgb, var(--color-text) 40%, transparent)',
  }

  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed z-[9999] mix-blend-screen transition-opacity duration-150 ease-out"
        style={{
          opacity: visible ? 1 : 0,
          left: position.x,
          top: position.y,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div className="h-9 w-9 rounded-full border backdrop-blur-sm" style={ringStyle} />
      </div>
      <div
        aria-hidden
        className="pointer-events-none fixed z-[10000] transition-opacity duration-150"
        style={{
          opacity: visible ? 1 : 0,
          left: position.x,
          top: position.y,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div className="h-2 w-2 rounded-full" style={dotStyle} />
      </div>
    </>
  )
}
