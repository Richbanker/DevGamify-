import { useEffect } from 'react'

type Map = { [combo: string]: (e: KeyboardEvent) => void }

export function useHotkeys(map: Map) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.isComposing || e.keyCode === 229 || e.defaultPrevented) return
      const parts = [
        e.ctrlKey || e.metaKey ? 'mod' : '',
        e.shiftKey ? 'shift' : '',
        e.altKey ? 'alt' : '',
        e.key.toLowerCase(),
      ].filter(Boolean)
      const combo = parts.join('+')
      const fn = map[combo]
      if (fn) {
        // The modal owns keyboard input while it is open.
        if (e.repeat || document.querySelector('[role="dialog"][aria-modal="true"]')) {
          e.preventDefault()
          return
        }
        e.preventDefault()
        fn(e)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [map])
}
