import { useCallback, useEffect, useState } from 'react'

/**
 * Positions a glowing cursor follower. Disabled for coarse pointers and reduced motion.
 */
export function useCustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [visible, setVisible] = useState(false)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const mqFine = window.matchMedia('(pointer: fine)')
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const updateEnabled = () => {
      setEnabled(mqFine.matches && !mqMotion.matches)
    }

    updateEnabled()
    mqFine.addEventListener('change', updateEnabled)
    mqMotion.addEventListener('change', updateEnabled)

    return () => {
      mqFine.removeEventListener('change', updateEnabled)
      mqMotion.removeEventListener('change', updateEnabled)
    }
  }, [])

  const onMouseMove = useCallback(
    (e) => {
      if (!enabled) return
      setPosition({ x: e.clientX, y: e.clientY })
      setVisible(true)
    },
    [enabled],
  )

  const onMouseLeave = useCallback(() => {
    setVisible(false)
  }, [])

  useEffect(() => {
    if (!enabled) return
    window.addEventListener('mousemove', onMouseMove)
    document.body.addEventListener('mouseleave', onMouseLeave)
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      document.body.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [enabled, onMouseMove, onMouseLeave])

  return { position, visible, enabled }
}
